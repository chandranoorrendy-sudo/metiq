// Partikel di GPU: gerak dihitung di shader dari posisi awal, kecepatan, dan waktu lahir. Partikel sekitar berulang; percikan memakai kolam melingkar.
import * as T from 'three';
const VS = `attribute vec3 vel,tint;attribute vec4 dat;attribute float grav;uniform float uT,uS;uniform vec3 uC;varying vec4 vC;varying float vK;
void main(){float life=dat.y,age=uT-dat.x,kind=dat.w;bool loop=kind>=10.;if(loop){age=mod(age,life);kind-=10.;}float t=age/life;vec3 p=position+vel*age;if(loop){p.xz=uC.xz+mod(p.xz-uC.xz+14.,28.)-14.;p.y+=uC.y;}p.y+=.5*grav*age*age;
  if(kind==1.){p.x+=.5*sin(age*.9+position.z*3.);p.z+=.5*cos(age*.7+position.x*3.);p.y+=.25*sin(age*1.3+position.x*5.);}
  if(kind==2.){p.x+=.05*sin(age*6.+position.z*9.);}
  vec4 m=modelViewMatrix*vec4(p,1.);gl_Position=projectionMatrix*m;float a=t<0.||t>1.?0.:smoothstep(0.,.15,t)*(1.-smoothstep(.6,1.,t));if(kind==1.)a*=.35+.65*pow(.5+.5*sin(uT*2.3+position.x*17.),2.);
  gl_PointSize=a>0.?dat.z*(kind==3.?.6+t:1.)*uS/-m.z:0.;vC=vec4(tint,a);vK=kind;}`;
// jenis: 0 debu cahaya, 1 kunang-kunang, 2 gelembung, 3 cipratan atau debu pasir
const FS = `varying vec4 vC;varying float vK;void main(){vec2 q=gl_PointCoord*2.-1.;float r=length(q),a,add=1.;vec3 c=vC.rgb;if(r>1.)discard;
  if(vK==2.){a=smoothstep(.7,.92,r)*(1.-smoothstep(.92,1.,r))*.7+.1+smoothstep(.3,.0,length(q-vec2(-.35,-.35)));add=.4;}
  else if(vK==3.){a=(1.-smoothstep(.2,1.,r))*.7;add=0.;}
  else if(vK==1.){a=exp(-r*r*9.)*1.4+exp(-r*r*60.)*3.;}
  else a=(1.-smoothstep(0.,1.,r))*.6;
  a*=vC.a;gl_FragColor=vec4(c*a,min(a,1.)*(1.-add));
  #include <colorspace_fragment>
}`;
export function createParticles(scene, time) {
  const mat = new T.ShaderMaterial({ uniforms: { uT: time, uS: { value: 400 }, uC: { value: new T.Vector3() } }, vertexShader: VS, fragmentShader: FS, transparent: true, depthWrite: false, blending: T.CustomBlending, blendSrc: T.OneFactor, blendDst: T.OneMinusSrcAlphaFactor, blendSrcAlpha: T.ZeroFactor, blendDstAlpha: T.OneFactor });
  const make = (n) => { const g = new T.BufferGeometry(), a = {}; [['position', 3], ['vel', 3], ['tint', 3], ['dat', 4], ['grav', 1]].forEach(([k, s]) => { a[k] = new T.BufferAttribute(new Float32Array(n * s), s); a[k].setUsage(T.DynamicDrawUsage); g.setAttribute(k, a[k]); }); for (let i = 0; i < n; i++) a.dat.setXYZW(i, -99, 1, 0, 0); const m = new T.Points(g, mat); m.frustumCulled = false; m.renderOrder = 4; m.layers.set(1); scene.add(m); return { a, m, n }; };
  const C = new T.Color(), put = (s, i, p, v, color, birth, life, size, kind, grav = 0) => { const { a } = s; C.set(color); a.position.setXYZ(i, ...p); a.vel.setXYZ(i, ...v); a.tint.setXYZ(i, C.r, C.g, C.b); a.dat.setXYZW(i, birth, life, size, kind); a.grav.setX(i, grav); };
  const pool = make(220), near = make(340); let next = 0, dirty = false; const R = (a, b) => a + Math.random() * (b - a);
  return { center: mat.uniforms.uC.value, size(v) { mat.uniforms.uS.value = v; },
    // sekitar: daftar { n, at() => [x,y,z], v() => [x,y,z], color, life, size, kind }
    ambient(list, share = 1) { let i = 0; list.forEach((e) => { for (let k = 0; k < e.n * share && i < near.n; k++, i++) { const life = R(e.life * 0.7, e.life * 1.3); put(near, i, e.at(), e.v(), [].concat(e.color)[k % [].concat(e.color).length], -R(0, life), life, R(e.size * 0.6, e.size * 1.3), 10 + e.kind, e.grav || 0); } }); for (; i < near.n; i++) near.a.dat.setXYZW(i, -99, 1, 0, 0); Object.values(near.a).forEach((x) => { x.needsUpdate = true; }); },
    burst(n, p, { spread = 0.15, up = 1, out = 0.6, color = '#ffffff', life = 0.6, size = 0.16, kind = 3, grav = -3 }) { for (let k = 0; k < n; k++) { const a = Math.random() * 6.283, o = Math.random() * out; put(pool, next, [p[0] + Math.cos(a) * spread, p[1], p[2] + Math.sin(a) * spread], [Math.cos(a) * o, R(0.4, 1) * up, Math.sin(a) * o], color, time.value + R(0, 0.06), R(life * 0.6, life * 1.2), R(size * 0.6, size * 1.3), kind, grav); next = (next + 1) % pool.n; } dirty = true; },
    update() { if (dirty) { Object.values(pool.a).forEach((x) => { x.needsUpdate = true; }); dirty = false; } } };
}
