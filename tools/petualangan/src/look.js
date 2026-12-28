// Permukaan: tekstur prosedural, atlas bertopeng alfa, dan bahan (pasir, batu, kayu, karang, daun) dengan cahaya tembus.
import * as T from 'three';
const { sin, cos, PI, sqrt, min, max, abs, floor } = Math, TAU = PI * 2;
const mix = (a, b, t) => a + (b - a) * t, ease = (t) => t * t * (3 - 2 * t);
const hash = (x, y) => { const s = sin(x * 127.1 + y * 311.7) * 43758.5453; return s - floor(s); };
const mod = (a, n) => ((a % n) + n) % n;
// derau yang bersambung di tepi: kisi diulang setiap n
const tile = (x, y, n, k = 0) => { const i = floor(x), j = floor(y), u = ease(x - i), v = ease(y - j), h = (a, b) => hash(mod(a, n) + k, mod(b, n) + k * 3); return mix(mix(h(i, j), h(i + 1, j), u), mix(h(i, j + 1), h(i + 1, j + 1), u), v); };
const fbm = (u, v, n, k, oct = 4) => { let s = 0, a = 0.5, f = n; for (let o = 0; o < oct; o++) { s += a * tile(u * f, v * f, f, k + o * 7); a *= 0.5; f *= 2; } return s / (1 - 0.5 ** oct); };
const cells = (u, v, n, k) => { const x = u * n, y = v * n, i = floor(x), j = floor(y); let d = 9; for (let a = -1; a < 2; a++) for (let b = -1; b < 2; b++) { const p = mod(i + a, n) + k, q = mod(j + b, n) + k, dx = i + a + hash(p, q) - x, dy = j + b + hash(q + 31, p) - y; d = min(d, dx * dx + dy * dy); } return min(1, sqrt(d)); };
const data = (px, rgba) => { const t = new T.DataTexture(rgba, px, px); t.wrapS = t.wrapT = T.RepeatWrapping; t.minFilter = T.LinearMipmapLinearFilter; t.magFilter = T.LinearFilter; t.generateMipmaps = true; t.anisotropy = 4; t.needsUpdate = true; return t; };

let detail, waves; // dihitung sekali, dipakai semua tempat
// R riak pasir, G gumpal tanah dan rumput, B retakan batu, A jarak sel (karang, kaustik)
export function detailTexture() {
  if (detail) return detail; const N = 256, d = new Uint8Array(N * N * 4);
  for (let j = 0; j < N; j++) for (let i = 0; i < N; i++) {
    const u = i / N, v = j / N, f = fbm(u, v, 4, 1), w = fbm(u, v, 2, 40, 2), k = (j * N + i) * 4, ridge = 1 - abs(fbm(u, v, 5, 80) * 2 - 1);
    const r = 0.5 + 0.5 * sin(TAU * (9 * v + 2.4 * w)); d[k] = 255 * min(1, 0.72 * r ** 1.4 + 0.28 * f); d[k + 1] = 255 * (0.45 * f + 0.55 * (1 - cells(u, v, 9, 3))); d[k + 2] = 255 * (0.65 * ridge ** 3 + 0.35 * f); d[k + 3] = 255 * cells(u, v, 7, 12);
  }
  return (detail = data(N, d));
}
// RG kemiringan ombak, B tinggi
export function waveTexture() {
  if (waves) return waves; const N = 256, h = new Float32Array(N * N), d = new Uint8Array(N * N * 4), W = [[1, 2, 0.3], [-2, 3, 1.9], [3, 1, 4], [4, -5, 2.2], [-6, 4, 5.1], [7, 7, 0.8], [-3, 9, 3.3]];
  for (let j = 0; j < N; j++) for (let i = 0; i < N; i++) { const u = i / N, v = j / N; let s = 0; W.forEach(([a, b, p]) => { s += (1 - abs(sin(PI * (a * u + b * v) + p + 1.5 * tile(u * 4, v * 4, 4, a)))) / sqrt(abs(a) + abs(b)); }); h[j * N + i] = s * 0.35 + 0.35 * fbm(u, v, 8, 21); }
  for (let j = 0; j < N; j++) for (let i = 0; i < N; i++) { const q = (a, b) => h[mod(b, N) * N + mod(a, N)], k = (j * N + i) * 4; d[k] = max(0, min(255, 128 + 900 * (q(i - 1, j) - q(i + 1, j)))); d[k + 1] = max(0, min(255, 128 + 900 * (q(i, j - 1) - q(i, j + 1)))); d[k + 2] = 255 * min(1, q(i, j)); d[k + 3] = 255; }
  return (waves = data(N, d));
}

/* ---------- Atlas daun: terang-gelap di warna, bentuk di alfa ---------- */
export const CELL = { palm: 0, leaf: 1, grass: 2, sea: 3, fan: 4, vine: 5, cluster: 6, fern: 7 };
const atlases = {};
export function leafAtlas(S) {
  if (atlases[S]) return atlases[S]; let sd = 11; const R = (a = 0, b = 1) => { sd = (sd * 16807) % 2147483647; return a + (b - a) * (sd / 2147483647); };
  const c = document.createElement('canvas'); c.width = S * 4; c.height = S * 2; const g = c.getContext('2d', { willReadFrequently: true }); g.lineCap = g.lineJoin = 'round'; const grey = (v) => { const q = Math.round(255 * v); return `rgb(${q},${q},${q})`; };
  const cell = (n, f) => { g.save(); g.beginPath(); g.rect((n % 4) * S, floor(n / 4) * S, S, S); g.clip(); g.translate((n % 4) * S, floor(n / 4) * S); g.scale(S, S); f(); g.restore(); };
  // bilah meruncing dari (x,y) menuju arah a sepanjang l, melengkung sebesar b
  const blade = (x, y, a, l, w, b, v) => { const mx = x + cos(a + b * 0.5) * l * 0.55, my = y + sin(a + b * 0.5) * l * 0.55, ex = x + cos(a + b) * l, ey = y + sin(a + b) * l, nx = -sin(a) * w, ny = cos(a) * w; g.fillStyle = grey(v); g.beginPath(); g.moveTo(x + nx * 0.6, y + ny * 0.6); g.quadraticCurveTo(mx + nx, my + ny, ex, ey); g.quadraticCurveTo(mx - nx, my - ny, x - nx * 0.6, y - ny * 0.6); g.fill(); g.strokeStyle = grey(min(1, v + 0.14)); g.lineWidth = w * 0.22; g.beginPath(); g.moveTo(x, y); g.quadraticCurveTo(mx, my, ex, ey); g.stroke(); };
  cell(0, () => { for (let i = 0; i < 27; i++) { const t = 0.05 + i / 27 * 0.9, l = 0.5 * sin(PI * min(1, 0.2 + t * 0.78)) ** 0.7; [-1, 1].forEach((s) => blade(t * 0.93, 0.5, s * mix(1.15, 0.45, t), l * R(0.9, 1.04), 0.019, s * -0.18, R(0.72, 0.94))); } g.strokeStyle = grey(1); g.lineWidth = 0.022; g.beginPath(); g.moveTo(0, 0.5); g.lineTo(0.97, 0.5); g.stroke(); });
  cell(1, () => { g.fillStyle = grey(0.82); g.beginPath(); g.moveTo(0, 0.5); for (let s = 1; s >= -1; s -= 2) for (let i = 0; i <= 30; i++) { const t = s > 0 ? i / 30 : 1 - i / 30, w = 0.44 * sin(PI * min(1, 0.06 + t * 0.94)) ** 0.62 * (1 - 0.1 * (i % 3 === 0 ? 1 : 0)); g.lineTo(t * 0.98, 0.5 + s * w * (t > 0.99 ? 0 : 1)); } g.closePath(); g.fill(); g.strokeStyle = grey(0.98); g.lineWidth = 0.02; g.beginPath(); g.moveTo(0, 0.5); g.lineTo(0.95, 0.5); g.stroke(); g.lineWidth = 0.008; g.strokeStyle = grey(0.66); for (let i = 1; i < 10; i++) [-1, 1].forEach((s) => { const x = i * 0.085; g.beginPath(); g.moveTo(x, 0.5); g.quadraticCurveTo(x + 0.08, 0.5 + s * 0.16, x + 0.17, 0.5 + s * 0.34); g.stroke(); }); });
  cell(2, () => { for (let i = 0; i < 26; i++) { const x = R(0.24, 0.76); blade(x, 1.01, -PI / 2 + (x - 0.5) * 1.5 + R(-0.18, 0.18), R(0.42, 0.93), R(0.016, 0.027), (x - 0.5) * 1.3, R(0.8, 1)); } });
  cell(3, () => { for (let i = 0; i < 11; i++) { const x = 0.12 + i * 0.076, l = R(0.6, 0.98), k = R(-0.09, 0.09), v = R(0.62, 0.98); g.strokeStyle = grey(v); for (let q = 0; q < 16; q++) { const f = (t) => [x + sin(t * 4.5 + i) * 0.035 * t + k * t * t, 1.01 - l * t], a = f(q / 16), b = f((q + 1.1) / 16); g.lineWidth = 0.05 * (1 - (q / 16) ** 3 * 0.8); g.beginPath(); g.moveTo(...a); g.lineTo(...b); g.stroke(); } } });
  // kipas laut: cabang fraktal, setiap cabang terbelah dua sampai sembilan tingkat
  const fan = (x, y, a, l, w, d) => { const ex = x + cos(a) * l, ey = y + sin(a) * l; g.strokeStyle = grey(mix(1, 0.62, d / 9)); g.lineWidth = w; g.beginPath(); g.moveTo(x, y); g.lineTo(ex, ey); g.stroke(); if (d) { const s = R(0.2, 0.42); fan(ex, ey, a - s, l * R(0.8, 0.93), w * 0.74, d - 1); fan(ex, ey, a + R(0.2, 0.42), l * R(0.8, 0.93), w * 0.74, d - 1); } };
  cell(4, () => { fan(0.5, 1, -PI / 2, 0.155, 0.055, 9); });
  cell(5, () => { g.strokeStyle = grey(0.6); g.lineWidth = 0.018; g.beginPath(); g.moveTo(0.5, 0); g.bezierCurveTo(0.62, 0.3, 0.38, 0.6, 0.5, 0.97); g.stroke(); for (let i = 0; i < 17; i++) { const t = 0.02 + i / 17.5, x = 0.5 + 0.055 * sin(t * TAU), s = i % 2 ? 1 : -1; [s, -s].forEach((q, n) => blade(x, t, PI / 2 - q * R(0.8, 1.2), R(0.15, 0.24) * (1 - t * 0.45) * (n ? 0.7 : 1), 0.045 * (1 - t * 0.4), q * 0.5, R(0.7, 1))); } });
  cell(6, () => { for (let i = 0; i < 46; i++) { const a = R(0, TAU), r = sqrt(R()) * 0.3; blade(0.5 + cos(a) * r, 0.5 + sin(a) * r, a + R(-0.6, 0.6), R(0.13, 0.2), 0.05, R(-0.4, 0.4), R(0.6, 1)); } });
  const fern = (x, y, a, l, d) => { const n = d ? 13 : 1; if (!d) return blade(x, y, a, l, l * 0.2, 0.2, R(0.72, 0.98)); g.strokeStyle = grey(0.95); g.lineWidth = 0.007 * d; g.beginPath(); g.moveTo(x, y); let cx = x, cy = y, ca = a; for (let i = 0; i < n; i++) { cx += cos(ca) * l / n; cy += sin(ca) * l / n; ca += 0.018; g.lineTo(cx, cy); } g.stroke(); cx = x; cy = y; ca = a; for (let i = 0; i < n; i++) { cx += cos(ca) * l / n; cy += sin(ca) * l / n; ca += 0.018; const q = l * 0.4 * sin(PI * min(1, 0.22 + i / n * 0.76)); [-1, 1].forEach((s) => fern(cx, cy, ca + s * 1.05, q, d - 1)); } };
  cell(7, () => fern(0, 0.5, -0.1, 0.98, 2));
  const im = g.getImageData(0, 0, S * 4, S * 2), p = im.data; for (let i = 0; i < p.length; i += 4) if (p[i + 3] < 8) { p[i] = p[i + 1] = p[i + 2] = 205; } // tanpa tepi gelap
  const t = new T.DataTexture(new Uint8Array(p.buffer.slice(0)), S * 4, S * 2); t.minFilter = T.LinearMipmapLinearFilter; t.magFilter = T.LinearFilter; t.generateMipmaps = true; t.anisotropy = 4; t.needsUpdate = true; return (atlases[S] = t);
}

/* ---------- Tambahan pada cahaya Three.js ---------- */
// Cahaya tembus (subsurface): tepi gelap melembut dan benda tipis menyala saat matahari di belakangnya.
const SSS = `
#ifdef USE_SSS
float sssK = SSS_K;
vec3 sssLight(vec3 L, vec3 N, vec3 V, vec3 c, vec3 alb) {
  float nl = dot(N, L); vec3 w = sssK * vec3(.6, .42, .36), wrap = clamp((nl + w) / (1. + w), 0., 1.) - max(nl, 0.);
  float back = max(-nl, 0.) * .4 + pow(max(dot(-V, normalize(L + N * .25)), 0.), 5.) * .8;
  vec3 deep = alb * alb / max(max(alb.r, max(alb.g, alb.b)), .06);
  return c * RECIPROCAL_PI * (max(wrap, 0.) * mix(alb, deep, .5) + back * sssK * deep * 1.5);
}
#endif
`, C = T.ShaderChunk, ADD = `reflectedLight.directDiffuse += irradiance * BRDF_Lambert( material.diffuseColor );
	#ifdef USE_SSS
	reflectedLight.directDiffuse += sssLight(directLight.direction, geometryNormal, geometryViewDir, directLight.color, material.diffuseColor);
	#endif`;
if (!C.metiq) {
  C.tonemapping_pars_fragment = C.tonemapping_pars_fragment.replace('vec3 CustomToneMapping( vec3 color ) { return color; }', 'vec3 CustomToneMapping( vec3 c ) { float m = max(c.r, max(c.g, c.b)), k = m < .72 ? m : .72 + .28 * (1. - exp(-(m - .72) / .42)); return c * k / max(m, .0001); }'); // bahu terang yang sama dengan post.js
  C.metiq = '1'; ['lights_lambert_pars_fragment', 'lights_phong_pars_fragment'].forEach((k) => { C[k] = SSS + C[k].replace('reflectedLight.directDiffuse += irradiance * BRDF_Lambert( material.diffuseColor );', ADD); });
  // Bayangan lunak: tajam di dekat benda, melebar bila penghalangnya jauh (diperkirakan dengan membandingkan pada jarak lebih dekat ke matahari)
  const a = C.shadowmap_pars_fragment.indexOf('shadow = (\n'), b = C.shadowmap_pars_fragment.indexOf(') * 0.2;', a); if (a > 0 && b > a) C.shadowmap_pars_fragment = C.shadowmap_pars_fragment.slice(0, a) + `float farK = 0.; for (int i = 0; i < 4; i++) farK += 1. - texture(shadowMap, vec3(shadowCoord.xy + vogelDiskSample(i, 4, phi) * radius * 3., shadowCoord.z - .045));
				radius *= mix(.8, 3.2, farK * .25); shadow = 0.; for (int i = 0; i < 9; i++) shadow += texture(shadowMap, vec3(shadowCoord.xy + vogelDiskSample(i, 9, phi) * radius, shadowCoord.z)); shadow /= 9.;` + C.shadowmap_pars_fragment.slice(b + ') * 0.2;'.length);
}
export const sss = (m, k = 0.8) => { m.defines = { ...m.defines, USE_SSS: '', SSS_K: k.toFixed(2) }; return m; };

/* ---------- Bahan ---------- */
// benda di antara kamera dan tokoh dipudarkan supaya tokoh selalu terlihat
export const heroAt = { value: new T.Vector3() };
const HIDE = 'float ign(vec2 p){return fract(52.9829189*fract(dot(p,vec2(.06711056,.00583715))));}\nvoid veil(vec3 w,vec3 h){vec3 a=h-cameraPosition;float s=dot(w-cameraPosition,a)/dot(a,a);if(ign(floor(gl_FragCoord.xy))>smoothstep(2.2,5.,length(w-cameraPosition)))discard;if(s<.88){float d=length(w-cameraPosition-a*s);if(ign(floor(gl_FragCoord.xy))>smoothstep(.75,1.9,d/(.5+.6*s)))discard;}}\n';
const VERT = 'attribute float sway;attribute vec4 fx;varying vec4 vFx;varying vec3 vWP,vWN;uniform float uT;\n';
const swayed = (s) => s.replace('#include <begin_vertex>', '#include <begin_vertex>\nvFx=fx;\n#ifdef USE_INSTANCING\nvWP=(instanceMatrix*vec4(position,1.)).xyz;vWN=mat3(instanceMatrix)*normal;\n#else\nvWP=(modelMatrix*vec4(position,1.)).xyz;vWN=mat3(modelMatrix)*normal;\n#endif\ntransformed+=vec3(sin(uT*1.6+vWP.x*.6+vWP.z*.4),.7*sin(uT*2.1+vWP.x),cos(uT*1.3+vWP.z*.7))*sway;');
// jala cahaya di bawah permukaan air
const CAUS = 'float caus(vec3 p,float up){float d=smoothstep(-.15,-.5,p.y);if(d<=0.)return 0.;vec2 q=p.xz+p.y*.3;float a=min(texture2D(uD,q*.13+uT*vec2(.021,.013)).a,texture2D(uD,q.yx*.16-uT*vec2(.017,.02)).a);return d*smoothstep(.3,.66,a)*max(up,0.);}\n';
const BUMP = 'vec3 bumped(vec3 n,float h,float k){vec3 sx=dFdx(-vViewPosition),sy=dFdy(-vViewPosition),r1=cross(sy,n),r2=cross(n,sx);float d=dot(sx,r1);vec3 g=sign(d)*(dFdx(h)*r1+dFdy(h)*r2)*k;return normalize(abs(d)*n-g);}\n';
const OCC = '#include <aomap_fragment>\nreflectedLight.indirectDiffuse*=vFx.w;reflectedLight.directDiffuse*=mix(1.,vFx.w,.4);';
// fx = (jenis, tembus cahaya, menyala, oklusi). Jenis: 0 polos, 1 batu, 2 kayu, 3 karang, 4 rimbun
export function solid(time, moss) {
  const m = sss(new T.MeshLambertMaterial({ vertexColors: true, side: T.DoubleSide }), 0);
  m.onBeforeCompile = (s) => {
    s.uniforms.uT = time; s.uniforms.uD = { value: detailTexture() }; s.uniforms.uM = { value: new T.Color(moss) }; s.uniforms.uHr = heroAt; s.vertexShader = VERT + swayed(s.vertexShader);
    s.fragmentShader = s.fragmentShader.replace('void main() {', `uniform sampler2D uD;uniform vec3 uM;uniform vec3 uHr;varying vec4 vFx;varying vec3 vWP,vWN;
${HIDE}${BUMP}${CAUS}vec4 tri(float k,vec3 b){return texture2D(uD,vWP.zy*k)*b.x+texture2D(uD,vWP.xz*k)*b.y+texture2D(uD,vWP.xy*k)*b.z;}
void main() {
veil(vWP,uHr);`).replace('#include <normal_fragment_maps>', `#include <normal_fragment_maps>
sssK=vFx.y;float kd=floor(vFx.x+.5);vec3 bw=pow(abs(normalize(vWN)),vec3(4.));bw/=bw.x+bw.y+bw.z;
if(kd==1.){vec4 a=tri(.3,bw),b=tri(1.1,bw);float h=a.b*.7+b.b*.3;diffuseColor.rgb*=.5+.95*h;diffuseColor.rgb=mix(diffuseColor.rgb,mix(uM*(.55+.7*b.g),vec3(.86,.93,1.),smoothstep(8.5,11.,vWP.y)),smoothstep(.55,.85,normalize(vWN).y+(a.g-.5)*.9)*smoothstep(.1,.5,vWP.y)*.85);diffuseColor.rgb*=mix(.62,1.,abs(smoothstep(-.6,.2,vWP.y+(a.g-.5)*.2)-.5)*2.);normal=bumped(normal,h,.16);}
else if(kd==2.){float g=texture2D(uD,vec2(vWP.x+vWP.z,vWP.y*7.)*.16).b,f=texture2D(uD,vec2((vWP.x+vWP.z)*.5,vWP.y*3.)*.9).r;diffuseColor.rgb*=.62+.5*g+.22*f;normal=bumped(normal,g*.7+f*.3,.05);}
else if(kd==3.){float p=tri(1.5,bw).a,h=smoothstep(.5,.1,p);diffuseColor.rgb*=.8+.42*h;normal=bumped(normal,h,.022);}
else if(kd==4.){vec4 a=tri(.12,bw);float h=1.-a.a;diffuseColor.rgb*=.55+.75*h;normal=bumped(normal,h,.9);diffuseColor.rgb=mix(diffuseColor.rgb,vec3(.86,.93,1.),smoothstep(.25,.6,normalize(vWN).y+(a.g-.5)*.6)*smoothstep(7.5,10.,vWP.y));}
else if(kd==5.){vec4 a=tri(.3,bw),b=tri(1.1,bw);float h=.5+.5*sin(vWP.y*5.+a.g*4.);diffuseColor.rgb*=.66+.3*h+.3*b.b;normal=bumped(normal,h*.6+b.b*.4,.1);}
diffuseColor.rgb*=1.+caus(vWP,normalize(vWN).y)*1.3;
totalEmissiveRadiance+=diffuseColor.rgb*vFx.z*(.9+.18*sin(uT*1.4+vWP.x));`).replace('uniform sampler2D uD;', 'uniform float uT;uniform sampler2D uD;').replace('#include <aomap_fragment>', OCC);
  }; m.customProgramCacheKey = () => 'padat'; return m;
}
export function foliage(time, px) {
  const m = sss(new T.MeshLambertMaterial({ vertexColors: true, side: T.DoubleSide, map: leafAtlas(px), alphaTest: 0.45, alphaToCoverage: true }), 0.9);
  m.onBeforeCompile = (s) => {
    s.uniforms.uT = time; s.uniforms.uHr = heroAt; s.vertexShader = VERT + swayed(s.vertexShader);
    s.fragmentShader = s.fragmentShader.replace('void main() {', 'uniform vec3 uHr;varying vec4 vFx;varying vec3 vWP,vWN;\n' + HIDE + 'void main() {\nveil(vWP,uHr);').replace('#include <map_fragment>', `#include <map_fragment>
vec2 tx=vMapUv*vec2(${px * 4}.,${px * 2}.);float lod=.5*log2(max(max(dot(dFdx(tx),dFdx(tx)),dot(dFdy(tx),dFdy(tx))),1.));diffuseColor.a*=1.+lod*.3;`) // daun jauh tidak menipis
      .replace('#include <normal_fragment_maps>', '#include <normal_fragment_maps>\nsssK=vFx.y;totalEmissiveRadiance+=diffuseColor.rgb*vFx.z;').replace('#include <aomap_fragment>', OCC);
  }; m.customProgramCacheKey = () => 'daun' + px; m.userData.keep = true; return m;
}
// Tanah satu dunia: warna pasir, rumput, dan batu di setiap titik jala; tepinya dipecah tekstur supaya tajam dan alami.
// aM = (rumput, batu, salju, oklusi)
export function terrain(time, water, haze) {
  const m = new T.MeshLambertMaterial();
  m.onBeforeCompile = (s) => {
    Object.assign(s.uniforms, { uT: time, uD: { value: detailTexture() }, uH: haze });
    s.vertexShader = 'attribute vec3 aS,aG,aR;attribute vec4 aM;varying vec3 vWP,vWN,cS,cG,cR;varying vec4 vM;\n' + s.vertexShader.replace('#include <begin_vertex>', '#include <begin_vertex>\nvWP=position;vWN=normal;cS=aS;cG=aG;cR=aR;vM=aM;');
    s.fragmentShader = s.fragmentShader.replace('void main() {', `varying vec3 vWP,vWN,cS,cG,cR;varying vec4 vM;uniform sampler2D uD;uniform float uT;uniform vec3 uH;\n${BUMP}${CAUS}void main() {`).replace('#include <normal_fragment_maps>', `#include <normal_fragment_maps>
vec3 up=normalize(vWN),bw=pow(abs(up),vec3(4.));bw/=bw.x+bw.y+bw.z;vec4 d1=texture2D(uD,vWP.xz*.2),d2=texture2D(uD,vWP.xz*.83),rk=texture2D(uD,vWP.zy*.24)*bw.x+texture2D(uD,vWP.xz*.24)*bw.y+texture2D(uD,vWP.xy*.24)*bw.z;
float br=(d1.g-.45)*.5+(d2.g-.45)*.3,g=smoothstep(.42,.58,vM.x+br*step(.01,vM.x)),r=smoothstep(.4,.62,vM.y+br*.7*step(.01,vM.y)),sn=smoothstep(.4,.6,vM.z+br*.8*step(.01,vM.z)-(1.-up.y)*.9*vM.z);
vec3 c=cS*(.92+.13*d2.r+.08*d1.r);c=mix(c,cG*(.62+.38*d2.g+.32*d1.g),g);c=mix(c,cR*(.5+.95*rk.b),r);c=mix(c,vec3(.84,.92,1.)*(.93+.1*d1.r),sn);
float hh=mix(mix(mix(d1.r*.05,d1.g*.1+d2.g*.03,g),rk.b*.22,r),d1.g*.05,sn);normal=bumped(normal,hh,1.);
float wt=smoothstep(.2,-.06,vWP.y)*smoothstep(-3.,-.6,vWP.y)*(1.-g);c*=1.-.22*wt;{float cu=smoothstep(-.3,-1.2,vWP.y);c*=1.-.1*cu+caus(vWP,up.y)*.95;}diffuseColor.rgb*=c;`)
      .replace('#include <aomap_fragment>', '#include <aomap_fragment>\nreflectedLight.indirectDiffuse*=vM.w;reflectedLight.directDiffuse*=mix(1.,vM.w,.5);')
      .replace('#include <opaque_fragment>', `float fr=pow(1.-max(dot(normalize(vViewPosition),normal),0.),3.);outgoingLight+=uH*wt*step(${(water - 0.05).toFixed(2)},vWP.y)*fr*.4;\n#include <opaque_fragment>`);
  }; m.customProgramCacheKey = () => 'dunia'; return m;
}
