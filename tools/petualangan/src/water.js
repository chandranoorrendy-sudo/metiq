// Laut: peta arus dari bentuk pantai, ombak dua fase, pantulan bidang, dan buih.
import * as T from 'three';
import { waveTexture } from './look.js';
const { max, min, hypot, atan2 } = Math, half = T.DataUtils.toHalfFloat;

// RG arah arus, B kedalaman, A jarak dari batu. Arus menyusuri pantai, memutar di sekitar batu, dan berdenyut ke arah pasir (di shader).
export function flowMap(height, level, reach, blocks, wob, N = 192) {
  const d = new Uint16Array(N * N * 4), dep = (x, z) => level - height(x, z), out = blocks.filter(([x, z]) => dep(x, z) > -0.25 && dep(x, z) < 1.6);
  for (let j = 0; j < N; j++) for (let i = 0; i < N; i++) {
    const x = ((i + 0.5) / N * 2 - 1) * reach, z = ((j + 0.5) / N * 2 - 1) * reach, e = 0.45, h = dep(x, z), gx = dep(x + e, z) - dep(x - e, z), gz = dep(x, z + e) - dep(x, z - e), L = hypot(gx, gz) || 1, near = 1 / (1 + max(0, h) * 1.3);
    let fx = -gz / L * 0.75 * near + 0.38 * Math.sin(z * 0.3 + wob), fz = gx / L * 0.75 * near + 0.38 * Math.cos(x * 0.27 + wob), rock = 1;
    for (const [bx, bz, r] of out) { if (Math.abs(bx - x) > 5 || Math.abs(bz - z) > 5) continue; const dx = x - bx, dz = z - bz, q = hypot(dx, dz), k = Math.exp(-(((q - r) / 0.9) ** 2)); fx += -dz / (q || 1) * k * 0.7; fz += dx / (q || 1) * k * 0.7; rock = min(rock, max(0, (q - r * 0.8) / 0.8)); }
    const m = max(1, hypot(fx, fz)), k = (j * N + i) * 4; d[k] = half(fx / m); d[k + 1] = half(fz / m); d[k + 2] = half(max(-1, min(4, h))); d[k + 3] = half(rock);
  }
  const t = new T.DataTexture(d, N, N, T.RGBAFormat, T.HalfFloatType); t.minFilter = t.magFilter = T.LinearFilter; t.needsUpdate = true; return t;
}

export function waterMaterial({ time, flow, reach, air, mirror, hero }) {
  const m = new T.ShaderMaterial({ transparent: true, depthWrite: false, side: T.DoubleSide, uniforms: { uHero: hero, uT: time, uF: { value: flow }, uW: { value: waveTexture() }, uR: mirror.texture, uRM: mirror.matrix, uOn: mirror.on, reach: { value: reach }, sky: air.haze, top: air.top, sh: air.shallow, dp: air.deep, sunC: air.sun, sunD: air.dir },
    vertexShader: `varying vec3 w;varying vec4 rp;uniform float uT;uniform mat4 uRM;void main(){w=(modelMatrix*vec4(position,1.)).xyz;vec3 p=w,fl=w;float far=smoothstep(60.,20.,length(position.xz));
      p.y+=far*(.035*sin(p.x*.7+uT*1.3)*cos(p.z*.6+uT)+.02*sin(p.x*1.6-p.z*1.1+uT*1.9));w.y=p.y;rp=uRM*vec4(fl,1.);gl_Position=projectionMatrix*viewMatrix*vec4(p,1.);}`,
    fragmentShader: `varying vec3 w;varying vec4 rp;uniform float uT,uOn,reach;uniform sampler2D uF,uW,uR;uniform vec3 sky,top,sh,dp,sunC,sunD;uniform vec4 uHero;
      vec3 wav(vec2 p,vec2 f,float ph){return texture2D(uW,p-f*ph).xyz;}
      void main(){
        vec2 fu=w.xz/reach*.5+.5;float inside=step(abs(w.x),reach)*step(abs(w.z),reach);vec4 F=mix(vec4(.35,.2,4.,1.),texture2D(uF,fu),inside);float d=F.z,dist=length(w.xz-cameraPosition.xz);
        vec2 f=F.xy*.16;float a=fract(uT*.22),b=fract(uT*.22+.5),k=abs(1.-2.*a); // dua fase agar arus tidak terulur
        vec3 q=mix(wav(w.xz*.13,f,a),wav(w.xz*.13+.37,f,b),k),r=mix(wav(w.xz*.37+.2,f*1.7,a),wav(w.xz*.37+.61,f*1.7,b),k);
        float hgt=q.z*.6+r.z*.4;vec2 s=((q.xy-.502)*1.1+(r.xy-.502)*.8)*mix(1.,.16,smoothstep(9.,45.,dist));vec3 n=normalize(vec3(s.x*.8,1.,s.y*.8)),v=normalize(cameraPosition-w);
        if(!gl_FrontFacing){ // dilihat dari bawah: jendela terang dan riak berkilau
          float up=abs(v.y),win=smoothstep(.45,.75,up+hgt*.12-.06),li=pow(hgt,3.)*1.5;gl_FragColor=vec4(mix(mix(dp,sh,.5),sh+vec3(.25),win)*(.7+li)+sunC*li*win*.5,1.);gl_FragColor.rgb=mix(gl_FragColor.rgb,sky,smoothstep(12.,46.,dist));
        #include <colorspace_fragment>
          return; }
        float c1=max(dot(n,v),0.),fr=.03+.55*pow(1.-c1,3.6);
        vec3 body=mix(sh,dp,smoothstep(.05,3.,d+hgt*.35));body+=sh*.35*pow(hgt,3.)*smoothstep(4.,.5,d); // cahaya menembus puncak ombak
        vec3 rd=reflect(-v,n);vec3 env=mix(sky,top,smoothstep(.0,.65,rd.y));
        if(uOn>.5){vec2 ru=rp.xy/rp.w+s*.09;env=mix(env,texture2D(uR,clamp(ru,.002,.998)).rgb,.92);}
        vec3 c=mix(body,env,fr);
        float sp=pow(max(dot(rd,sunD),0.),220.)*smoothstep(-.1,.4,d+.3);c+=sunC*sp*5.;
        float swash=.075+.075*sin(uT*.9+hgt*5.+w.x*.35)+.02,lace=smoothstep(.42,.75,hgt);
        float foam=(1.-smoothstep(swash,swash+.06,d))*(.55+.45*lace),ring=smoothstep(.06,.0,abs(d-swash-.24-.05*sin(uT*.7)))*lace*.7,rock=(1.-smoothstep(.0,.55,F.w+(hgt-.5)*.7))*.75*step(-.02,d);
        float fo=clamp(max(max(foam,ring),rock),0.,1.);c=mix(c,vec3(1.02),fo);
        float al=mix(.3,.95,smoothstep(.0,1.7,d));al=max(al,fr*.8);al*=1.-uHero.w*.8*smoothstep(9.,3.,length(w.xz-uHero.xz-vec2(0.,2.)));
        c=mix(c,sky,smoothstep(60.,190.,dist)*.7);gl_FragColor=vec4(c,max(al,fo));
        #include <colorspace_fragment>
      }` }); return m;
}

// Kamera cermin di bawah permukaan air, dengan bidang dekat dimiringkan supaya dasar laut tidak ikut terpantul
export function createMirror(level) {
  const cam = new T.PerspectiveCamera(), rt = new T.WebGLRenderTarget(16, 16, { type: T.HalfFloatType, samples: 0 }), matrix = { value: new T.Matrix4() }, texture = { value: rt.texture }, on = { value: 0 }, plane = new T.Plane(), q = new T.Vector4(), cp = new T.Vector4(), dir = new T.Vector3(), up = new T.Vector3(), eye = new T.Vector3(); let n = 0;
  return { matrix, texture, on, size(w, h) { rt.setSize(max(16, Math.round(w)), max(16, Math.round(h))); }, dispose() { rt.dispose(); },
    render(gl, scene, main, every) {
      if (n++ % every) return; main.updateMatrixWorld(); eye.setFromMatrixPosition(main.matrixWorld); main.getWorldDirection(dir); up.set(0, 1, 0).applyQuaternion(main.quaternion);
      cam.position.set(eye.x, 2 * level - eye.y, eye.z); cam.up.set(up.x, -up.y, up.z); cam.lookAt(eye.x + dir.x, 2 * level - eye.y - dir.y, eye.z + dir.z); cam.near = main.near; cam.far = main.far; cam.projectionMatrix.copy(main.projectionMatrix); cam.updateMatrixWorld();
      matrix.value.set(0.5, 0, 0, 0.5, 0, 0.5, 0, 0.5, 0, 0, 0.5, 0.5, 0, 0, 0, 1).multiply(cam.projectionMatrix).multiply(cam.matrixWorldInverse);
      plane.setFromNormalAndCoplanarPoint(dir.set(0, 1, 0), up.set(0, level - 0.02, 0)).applyMatrix4(cam.matrixWorldInverse); cp.set(plane.normal.x, plane.normal.y, plane.normal.z, plane.constant); const e = cam.projectionMatrix.elements;
      q.set((Math.sign(cp.x) + e[8]) / e[0], (Math.sign(cp.y) + e[9]) / e[5], -1, (1 + e[10]) / e[14]); cp.multiplyScalar(2 / cp.dot(q)); e[2] = cp.x; e[6] = cp.y; e[10] = cp.z + 1; e[14] = cp.w; cam.projectionMatrixInverse.copy(cam.projectionMatrix).invert();
      const old = gl.getRenderTarget(); gl.setRenderTarget(rt); gl.clear(); gl.render(scene, cam); gl.setRenderTarget(old);
    } };
}
