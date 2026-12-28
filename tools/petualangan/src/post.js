// Efek layar: oklusi sekitar, cahaya volumetrik lewat peta bayangan, bloom, lalu peta nada. Semua dalam warna HDR.
import * as T from 'three';
import { detailTexture } from './look.js';
const VS = 'varying vec2 u;void main(){u=uv;gl_Position=vec4(position.xy,0.,1.);}', RT = (o) => new T.WebGLRenderTarget(8, 8, { type: T.HalfFloatType, depthBuffer: false, ...o });
export function createPost(gl, scene, cam, sun, { samples, steps, ao }) {
  const main = RT({ samples, depthBuffer: true, depthTexture: new T.DepthTexture(8, 8) }), fx = RT(), DOWN = 5, chain = [...Array(DOWN)].map(() => RT()), up = [...Array(DOWN - 1)].map(() => RT());
  const flat = new T.OrthographicCamera(-1, 1, 1, -1, 0, 1), quad = new T.Mesh(new T.PlaneGeometry(2, 2)); quad.frustumCulled = false; const stage = new T.Scene(); stage.add(quad);
  const mat = (uniforms, fragmentShader, defines) => new T.ShaderMaterial({ uniforms, vertexShader: VS, fragmentShader, defines: defines || {}, depthTest: false, depthWrite: false }), U = (v) => ({ value: v }), px = () => U(new T.Vector2());
  const air = { beam: U(0), beamC: U(new T.Color()), glow: U(0.5) };
  const fxM = mat({ uZ: U(main.depthTexture), iP: U(new T.Matrix4()), P: U(new T.Matrix4()), cW: U(new T.Matrix4()), sM: U(new T.Matrix4()), sh: U(null), uD: U(detailTexture()), sunD: U(new T.Vector3()), uT: U(0), px: px(), ...air }, `
    varying vec2 u;uniform sampler2D uZ,uD;uniform highp sampler2DShadow sh;uniform mat4 iP,P,cW,sM;uniform vec3 sunD,beamC;uniform vec2 px;uniform float uT,beam;
    vec3 vp(vec2 q){vec4 p=iP*vec4(q*2.-1.,texture2D(uZ,q).r*2.-1.,1.);return p.xyz/p.w;}
    float ign(vec2 p){return fract(52.9829189*fract(dot(p,vec2(.06711056,.00583715))));}
    void main(){ vec3 p=vp(u);float occ=0.,j=ign(floor(gl_FragCoord.xy)),D=-p.z;
      #ifdef AO
      if(D<45.){ vec3 l=p-vp(u-vec2(px.x,0.)),r=vp(u+vec2(px.x,0.))-p,b=p-vp(u-vec2(0.,px.y)),t=vp(u+vec2(0.,px.y))-p;vec3 n=normalize(cross(abs(l.z)<abs(r.z)?l:r,abs(b.z)<abs(t.z)?b:t));
        float R=.62,rs=R*P[1][1]*.5/D; for(int i=0;i<10;i++){float a=(float(i)+j)*2.3999632,q=sqrt((float(i)+.5)/10.);vec3 v=vp(u+vec2(cos(a)*px.y/px.x*0.+cos(a)*P[0][0]/P[1][1],sin(a))*q*rs)-p;float d2=dot(v,v);occ+=max(dot(v,n)-.03-.002*D,0.)/(d2+.06)*max(0.,1.-d2/(R*R*2.5));}
        occ=clamp(occ*.17,0.,.8)*smoothstep(45.,25.,D); }
      #endif
      vec3 o=cW[3].xyz,q=(cW*vec4(p,1.)).xyz,dir=q-o;float len=min(length(dir),42.);dir=normalize(dir);float st=len/float(STEPS),lit=0.;
      for(int i=0;i<STEPS;i++){vec3 w=o+dir*st*(float(i)+j);vec4 c=sM*vec4(w,1.);c.xyz/=c.w;if(c.x<0.||c.x>1.||c.y<0.||c.y>1.||c.z>1.)continue;
        float gap=smoothstep(.5,.63,texture2D(uD,c.xy*1.15+vec2(uT*.004,0.)).g*.62+texture2D(uD,c.yx*.5-vec2(uT*.003,0.)).b*.5); // celah awan membentuk berkas
        lit+=texture(sh,vec3(c.xy,c.z-.002))*(.01+1.9*gap)*exp(-max(w.y,0.)*.12)*smoothstep(7.,16.,st*(float(i)+j))*1.35;}
      float g=dot(dir,sunD),ph=.35+.9*pow(max(.5+.5*g,0.),3.);gl_FragColor=vec4(beamC*lit*st*beam*ph*.05,occ); }`, { STEPS: steps, ...(ao ? { AO: '' } : {}) });
  const first = mat({ t: U(null), px: px() }, `varying vec2 u;uniform sampler2D t;uniform vec2 px;vec3 s(vec2 o){vec3 c=min(texture2D(t,u+o*px).rgb,vec3(12.));float m=max(c.r,max(c.g,c.b));return c*max(0.,m-1.02)/max(m,.001)/(1.+m*.15);}void main(){gl_FragColor=vec4((s(vec2(-1,-1))+s(vec2(1,-1))+s(vec2(-1,1))+s(vec2(1,1)))*.25,1.);}`);
  const down = mat({ t: U(null), px: px() }, 'varying vec2 u;uniform sampler2D t;uniform vec2 px;void main(){vec4 c=texture2D(t,u)*4.;c+=texture2D(t,u+px*vec2(-1,-1))+texture2D(t,u+px*vec2(1,-1))+texture2D(t,u+px*vec2(-1,1))+texture2D(t,u+px);gl_FragColor=c*.125;}');
  const rise = mat({ t: U(null), b: U(null), px: px() }, 'varying vec2 u;uniform sampler2D t,b;uniform vec2 px;void main(){vec3 c=vec3(0.);for(int x=-1;x<2;x++)for(int y=-1;y<2;y++)c+=texture2D(b,u+px*vec2(x,y)).rgb*(x==0?2.:1.)*(y==0?2.:1.);gl_FragColor=vec4(texture2D(t,u).rgb+c/16.*1.1,1.);}');
  const end = mat({ t: U(main.texture), f: U(fx.texture), b: U(up[0].texture), px: px(), ...air }, `varying vec2 u;uniform sampler2D t,f,b;uniform vec2 px;uniform float glow;
    void main(){vec3 c=texture2D(t,u).rgb;vec4 e=vec4(0.);for(int x=-1;x<2;x++)for(int y=-1;y<2;y++)e+=texture2D(f,u+px*1.5*vec2(x,y));e/=9.; // ratakan pola titik
      c*=mix(vec3(1.),vec3(.42,.46,.62),e.a);c+=e.rgb+texture2D(b,u).rgb*glow;
      float m=max(c.r,max(c.g,c.b)),k=m<.72?m:.72+.28*(1.-exp(-(m-.72)/.42));c*=k/max(m,.0001);c=mix(c,vec3(k),smoothstep(1.2,5.,m)*.55);
      c=max(mix(vec3(dot(c,vec3(.2126,.7152,.0722))),c,1.14),0.);c+=(fract(52.9829189*fract(dot(gl_FragCoord.xy,vec2(.06711056,.00583715))))-.5)/255.;gl_FragColor=vec4(c,1.);
      #include <colorspace_fragment>
    }`);
  const run = (m, to) => { quad.material = m; gl.setRenderTarget(to); gl.render(stage, flat); };
  return { air, main,
    size(w, h) { main.setSize(w, h); const W = Math.max(8, w >> 1), H = Math.max(8, h >> 1); fx.setSize(W, H); chain.forEach((c, i) => c.setSize(Math.max(4, w >> (i + 1)), Math.max(4, h >> (i + 1)))); up.forEach((c, i) => c.setSize(chain[i].width, chain[i].height)); fxM.uniforms.px.value.set(1 / W, 1 / H); end.uniforms.px.value.set(1 / W, 1 / H); first.uniforms.px.value.set(1 / w, 1 / h); },
    render(time) {
      gl.setRenderTarget(main); gl.clear(); gl.render(scene, cam);
      const f = fxM.uniforms, s = sun.shadow; f.iP.value.copy(cam.projectionMatrixInverse); f.P.value.copy(cam.projectionMatrix); f.cW.value.copy(cam.matrixWorld); f.sM.value.copy(s.matrix); f.sh.value = s.map ? s.map.depthTexture || s.map.texture : null; f.sunD.value.copy(sun.position).sub(sun.target.position).normalize(); f.uT.value = time; if (f.sh.value) run(fxM, fx);
      first.uniforms.t.value = main.texture; run(first, chain[0]); for (let i = 1; i < DOWN; i++) { down.uniforms.t.value = chain[i - 1].texture; down.uniforms.px.value.set(1 / chain[i - 1].width, 1 / chain[i - 1].height); run(down, chain[i]); }
      for (let i = DOWN - 2; i >= 0; i--) { const b = i === DOWN - 2 ? chain[DOWN - 1] : up[i + 1]; rise.uniforms.t.value = chain[i].texture; rise.uniforms.b.value = b.texture; rise.uniforms.px.value.set(1 / b.width, 1 / b.height); run(rise, up[i]); }
      run(end, null);
    },
    dispose() { [main, fx, ...chain, ...up].forEach((x) => x.dispose()); main.depthTexture.dispose(); [fxM, first, down, rise, end].forEach((m) => m.dispose()); quad.geometry.dispose(); } };
}
