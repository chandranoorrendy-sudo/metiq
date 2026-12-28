// Gambar dunia: jala tanah per petak, benda berulang (instancing), laut, langit, udara tiap wilayah, dan tengara yang hidup kembali.
import * as T from 'three';
import { mergeGeometries, mergeVertices } from 'three/examples/jsm/utils/BufferGeometryUtils.js';
import { solid, foliage, terrain } from './look.js';
import { flowMap, waterMaterial } from './water.js';
import { PROTO, buildProto, M4, paint, rockGeo, noise, fishGeo, clamModel, doorModel, gateModel } from './props.js';
import { makeWorld, groundAt, height, weights, HALF, STEP, N, WATER, SPOT, mix, smooth } from './world.js';

const { sin, cos, PI, min, max, hypot, abs } = Math, at = (g, m) => g.clone().applyMatrix4(m), lin = (v) => ((v /= 255) <= 0.04045 ? v / 12.92 : ((v + 0.055) / 1.055) ** 2.4) * 255;

/* ---------- Tanah ---------- */
// warna setiap titik kisi, dipakai jala 3D dan peta
export function paintLand() {
  const W = makeWorld(); if (W.paint) return W.paint; const n = N * N, S = new Uint8Array(n * 3), G = new Uint8Array(n * 3), R = new Uint8Array(n * 3), M = new Uint8Array(n * 4), No = new Float32Array(n * 3), ao = new Float32Array(n).fill(1);
  for (const [x, z, r] of W.blocks) { const q = r + 1.1; for (let j = max(0, Math.ceil((z - q + HALF) / STEP)); j <= min(N - 1, (z + q + HALF) / STEP); j++) for (let i = max(0, Math.ceil((x - q + HALF) / STEP)); i <= min(N - 1, (x + q + HALF) / STEP); i++) { const d = hypot(i * STEP - HALF - x, j * STEP - HALF - z); if (d < q) ao[j * N + i] *= mix(0.55, 1, smooth(r * 0.7, q, d)); } }
  const H = W.H; for (let j = 0; j < N; j++) for (let i = 0; i < N; i++) {
    const k = j * N + i, h = H[k], gx = (H[j * N + min(N - 1, i + 1)] - H[j * N + max(0, i - 1)]) / (2 * STEP), gz = (H[min(N - 1, j + 1) * N + i] - H[max(0, j - 1) * N + i]) / (2 * STEP), L = 1 / hypot(gx, 1, gz); No[k * 3] = -gx * L; No[k * 3 + 1] = L; No[k * 3 + 2] = -gz * L;
    const [s, g, r, mg, mr, ms] = groundAt(i * STEP - HALF, j * STEP - HALF, h, L); for (let c = 0; c < 3; c++) { S[k * 3 + c] = lin(s[c]); G[k * 3 + c] = lin(g[c]); R[k * 3 + c] = lin(r[c]); } M[k * 4] = mg * 255; M[k * 4 + 1] = min(1, mr) * 255; M[k * 4 + 2] = ms * 255; M[k * 4 + 3] = max(0.45, ao[k]) * 255;
  }
  return (W.paint = { S, G, R, M, No });
}
function tiles(mat) {
  const W = makeWorld(), P = paintLand(), out = [], C = 40, ix = []; for (let j = 0; j < C; j++) for (let i = 0; i < C; i++) { const a = j * (C + 1) + i; ix.push(a, a + C + 1, a + 1, a + 1, a + C + 1, a + C + 2); }
  const index = new T.BufferAttribute(new Uint16Array(ix), 1);
  for (let tj = 0; tj < 8; tj++) for (let ti = 0; ti < 8; ti++) {
    const n = (C + 1) ** 2, p = new Float32Array(n * 3), no = new Float32Array(n * 3), a = { aS: new Uint8Array(n * 3), aG: new Uint8Array(n * 3), aR: new Uint8Array(n * 3) }, m = new Uint8Array(n * 4); let top = -99;
    for (let j = 0; j <= C; j++) for (let i = 0; i <= C; i++) { const k = j * (C + 1) + i, q = (tj * C + j) * N + ti * C + i, h = W.H[q]; top = max(top, h); p[k * 3] = (ti * C + i) * STEP - HALF; p[k * 3 + 1] = h; p[k * 3 + 2] = (tj * C + j) * STEP - HALF; for (let c = 0; c < 3; c++) { no[k * 3 + c] = P.No[q * 3 + c]; a.aS[k * 3 + c] = P.S[q * 3 + c]; a.aG[k * 3 + c] = P.G[q * 3 + c]; a.aR[k * 3 + c] = P.R[q * 3 + c]; } for (let c = 0; c < 4; c++) m[k * 4 + c] = P.M[q * 4 + c]; }
    if (top < -4 && tj < 4) continue; const g = new T.BufferGeometry(); g.setAttribute('position', new T.BufferAttribute(p, 3)); g.setAttribute('normal', new T.BufferAttribute(no, 3)); for (const k in a) g.setAttribute(k, new T.BufferAttribute(a[k], 3, true)); g.setAttribute('aM', new T.BufferAttribute(m, 4, true)); g.setIndex(index); const o = new T.Mesh(g, mat); o.receiveShadow = true; out.push(o);
  } return out;
}

/* ---------- Udara ---------- */
const DAY = { top: '#1c6fdc', low: '#9adcf2', haze: '#c9eefb', deep: '#0787b8', shallow: '#19d6d6', sun: '#fff0cf', sky: '#dff2ff', soil: '#9db96a', k: [2.5, 1.45, 0.75, 0.42, 50, 170] }; // k: matahari, langit, isian, berkas, kabut dekat, kabut jauh
const AIR = { isle: DAY, desert: { ...DAY, top: '#2f7fd6', low: '#ffe0ae', haze: '#ffeccb', sun: '#ffe0aa', sky: '#fff0d8', soil: '#d3a064', k: [2.7, 1.35, 0.8, 0.5, 45, 160] }, mount: { ...DAY, top: '#2a6fd0', low: '#cfe6f7', haze: '#e2f0fb', sun: '#fff4e0', sky: '#dbe9ff', soil: '#8fae90', k: [2.4, 1.45, 0.75, 0.4, 45, 160] }, sea: { top: '#0a4a86', low: '#0f6fa6', haze: '#1179ad', deep: '#0b5d94', shallow: '#4fe0e6', sun: '#e2fbff', sky: '#a6e6ff', soil: '#4f9fae', k: [1.5, 1.05, 0.75, 0.62, 8, 50] } };
const COLS = ['top', 'low', 'haze', 'deep', 'shallow', 'sun', 'sky', 'soil']; for (const r in AIR) { AIR[r] = { ...AIR[r] }; COLS.forEach((c) => { AIR[r][c] = new T.Color(AIR[r][c]); }); }

export function createLand(time, { level, mirror, dust, glow }) {
  const W = makeWorld(), G = new T.Group(), low = level > 1, air = { dir: { value: new T.Vector3(-13, 14, 1).normalize() }, k: AIR.isle.k.slice() }; COLS.forEach((c) => { air[c] = { value: AIR.isle[c].clone() }; });
  const hero = { value: new T.Vector4() }; tiles(terrain(time, WATER, air.haze)).forEach((m) => G.add(m));

  /* ---------- Benda berulang: hanya yang tampak kamera, dekat dulu supaya hanya yang dekat berbayang ---------- */
  const mats = [solid(time, '#6fb43c'), foliage(time, low ? 256 : 512)], kinds = {}, m4 = new T.Matrix4(), q4 = new T.Quaternion(), e3 = new T.Euler(), sc = new T.Vector3(), ps = new T.Vector3(), tint = new T.Color();
  for (const it of W.items) (kinds[it.n] || (kinds[it.n] = { list: [], d: PROTO[it.n].d, name: it.n })).list.push(it);
  const thin = new Set(['short', 'alpine', 'dry', 'tuft', 'seagrass']);
  function build(k) {
    k.mesh = buildProto(k.name).map((g, cut) => { if (!g) return null; const m = new T.InstancedMesh(g, mats[cut], k.list.length); m.frustumCulled = false; m.receiveShadow = true; m.castShadow = !thin.has(k.name) || k.name === 'tuft'; m.count = 0; m.userData = { near: 0, all: 0 }; k.list.forEach((it, i) => m.setColorAt(i, tint.setScalar(it.t)));
      m.onBeforeShadow = () => { m.count = m.userData.near; }; m.onAfterShadow = () => { m.count = m.userData.all; }; if (thin.has(k.name) || PROTO[k.name].d < 32) m.layers.set(1); G.add(m); return m; }).filter(Boolean); k.at = 1;
  }
  const far = [1, 0.85, 0.65, 0.5], last = new T.Vector3(1e9, 0, 0); let lv = level;
  function refresh(p, wide, D, all) {
    const cx = p.x, cz = p.z + D; let built = 0; last.copy(p);
    for (const n in kinds) {
      const k = kinds[n], lim = PROTO[n].d > 100 ? 260 : PROTO[n].d * far[lv], pick = [];
      for (const it of k.list) { const dz = cz - it.z, dx = abs(it.x - cx); if (dz < -4 || dx > dz * wide + 9) continue; const d = hypot(it.x - p.x, it.z - p.z); if (d < lim) pick.push([d, it]); }
      if (!pick.length) { if (k.at) k.mesh.forEach((m) => { m.count = m.userData.all = m.userData.near = 0; }); continue; }
      if (!k.at) { if (!all && built && pick.every((x) => x[0] > 30)) { last.x = 1e9; continue; } build(k); built++; } // potongan baru dibangun satu per langkah
      if (thin.has(n) === false) pick.sort((a, b) => a[0] - b[0]); let near = 0;
      pick.forEach(([d, it], i) => { const s = it.s, f = smooth(lim, lim * 0.82, d), v = Array.isArray(s); sc.set(v ? s[0] : s, v ? s[1] : s, v ? s[2] : s).multiplyScalar(max(0.01, f)); m4.compose(ps.set(it.x, it.y, it.z), q4.setFromEuler(e3.set(0, it.ry, 0)), sc); k.mesh.forEach((m) => { m.setMatrixAt(i, m4); m.setColorAt(i, tint.setScalar(it.t)); }); if (d < 21) near = i + 1; });
      k.mesh.forEach((m) => { m.count = m.userData.all = pick.length; m.userData.near = near; m.instanceMatrix.needsUpdate = m.instanceColor.needsUpdate = true; m.instanceMatrix.clearUpdateRanges(); m.instanceMatrix.addUpdateRange(0, pick.length * 16); });
    }
  }

  /* ---------- Laut dan langit ---------- */
  const wg = (() => { const p = [], ix = [], R = 40, S = 72; for (let j = 0; j <= R; j++) for (let i = 0; i <= S; i++) { const t = j / R, a = i / S * PI * 2, r = t < 0.7 ? 36 * t / 0.7 : 36 + 150 * ((t - 0.7) / 0.3) ** 2; p.push(cos(a) * r, 0, sin(a) * r); if (j < R && i < S) { const k = j * (S + 1) + i, n = k + S + 1; ix.push(k, k + 1, n, n, k + 1, n + 1); } } const g = new T.BufferGeometry(); g.setAttribute('position', new T.Float32BufferAttribute(p, 3)); g.setIndex(ix); return g; })();
  const flow = flowMap(height, WATER, HALF, W.blocks, 0.5, low ? 320 : 512), water = new T.Mesh(wg, waterMaterial({ time, flow, reach: HALF, air, mirror, hero })); water.renderOrder = 1; water.layers.set(1); water.frustumCulled = false; water.userData.free = flow; water.position.y = WATER; G.add(water);
  const sky = new T.Group(), dome = new T.Mesh(new T.SphereGeometry(230, 24, 14), new T.ShaderMaterial({ side: T.BackSide, depthWrite: false, uniforms: { a: air.low, b: air.top }, vertexShader: 'varying float y;void main(){y=normalize(position).y;gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.);}', fragmentShader: 'varying float y;uniform vec3 a,b;void main(){gl_FragColor=vec4(mix(a,b,smoothstep(-.02,.55,y)),1.);\n#include <colorspace_fragment>\n}' })); dome.renderOrder = -1; sky.add(dome); G.add(sky);
  const puff = [], ball = paint(new T.IcosahedronGeometry(1, 2), '#ffffff'); [[-60, 25, -120, 8], [10, 33, -140, 10], [70, 24, -115, 8], [-115, 28, -70, 9], [115, 30, -60, 9]].forEach(([x, y, z, s]) => [[0, 0, 1], [1.1, -0.15, 0.72], [-1.15, -0.2, 0.68], [0.45, 0.5, 0.7], [2, -0.35, 0.42], [-2, -0.38, 0.4]].forEach(([dx, dy, k]) => puff.push(at(ball, M4(x + dx * s, y + dy * s, z, [s * k, s * k * 0.75, s * k * 0.7])))));
  const clouds = new T.Mesh(mergeGeometries(puff), new T.MeshBasicMaterial({ vertexColors: true, transparent: true, opacity: 0.93, fog: false, toneMapped: false })); clouds.layers.set(1); sky.add(clouds);
  const dome2 = new T.IcosahedronGeometry(1, 9), dp = dome2.attributes.position; for (let i = 0; i < dp.count; i++) { const x = dp.getX(i), y = dp.getY(i), z = dp.getZ(i), q = 0.82 + 0.24 * noise(x * 3 + 9, z * 3 + y * 3 + 9) + 0.12 * noise(x * 9 + 30, z * 9 + y * 7 + 30); dp.setXYZ(i, x * q, y * q, z * q); } dome2.deleteAttribute('uv'); dome2.deleteAttribute('normal'); const crown = mergeVertices(dome2, 1e-3); crown.computeVertexNormals(); const kr = rockGeo(2), A = new T.Color(), B = new T.Color(), cap = paint(crown, (c, x, y, z, ny) => c.lerpColors(A.set('#3a9465'), B.set('#8fd07c'), smooth(-0.4, 0.9, ny)), null, [4, 0, 0]), karst = [];
  [[-66, -58, 7], [-88, -30, 8], [-74, 4, 5], [-96, 22, 7], [44, -82, 6], [70, -98, 8], [96, -60, 8], [98, 2, 6], [-40, -104, 8], [16, -110, 7], [92, 30, 6]].forEach(([x, z, s], i) => karst.push(at(kr, M4(x, 0, z, [s * 0.95, s * 0.8, s * 0.8], i)), at(cap, M4(x, s * 0.62, z, [s, s * 0.62, s * 0.85], i)))); const isles = new T.Mesh(mergeGeometries(karst), mats[0]); G.add(isles);

  /* ---------- Ikan dan ubur-ubur ---------- */
  const NF = low ? 40 : 72, fg = mergeVertices(fishGeo('#ffffff')), fish = new T.InstancedMesh(fg, new T.MeshLambertMaterial({ vertexColors: true }), NF), FC = ['#ff8a2a', '#ffd02e', '#3f8cff', '#ff6fa0', '#7be0d0', '#ffb14a'], school = [[-8, 36, 5], [10, 48, 6], [-20, 40, 4], [26, 42, 5], [4, 60, 6], [-34, 58, 5]]; for (let i = 0; i < NF; i++) fish.setColorAt(i, tint.set(FC[i % 6])); fish.frustumCulled = false; G.add(fish);
  const jg = (() => { const g = new T.LatheGeometry([[0, 0.55], [0.3, 0.5], [0.5, 0.28], [0.56, 0], [0.46, 0.06], [0.3, 0.16], [0, 0.2]].map((p) => new T.Vector2(...p)), 22), o = [paint(g, '#ffffff')]; for (let i = 0; i < 7; i++) { const a = i * 0.9; o.push(paint(new T.TubeGeometry(new T.CatmullRomCurve3([0, 1, 2, 3].map((k) => new T.Vector3(cos(a) * (0.36 - k * 0.04) + 0.07 * sin(k * 2 + i), -k * 0.36, sin(a) * (0.36 - k * 0.04)))), 9, 0.028, 5), '#ffffff')); } o.forEach((x) => ['sway', 'fx', 'uv'].forEach((k) => x.deleteAttribute(k))); return mergeGeometries(o); })();
  const NJ = 12, jelly = new T.InstancedMesh(jg, new T.MeshPhongMaterial({ vertexColors: true, transparent: true, opacity: 0.72, shininess: 80, side: T.DoubleSide, emissive: '#6a4a9a', emissiveIntensity: 0.9, depthWrite: false }), NJ), jat = [...Array(NJ)].map((_, i) => [-38 + (i * 29.7) % 76, 30 + (i * 17.3) % 40, i]); jat.forEach((j, i) => jelly.setColorAt(i, tint.set(['#ffb8ec', '#b9c4ff', '#aef2ff'][i % 3]))); jelly.frustumCulled = false; G.add(jelly);

  /* ---------- Tengara: padam sampai misi tokohnya selesai ---------- */
  const on = { lumo: 0, tito: 0, nahla: 0, meti: 0 }, want = { ...on }, add = (o, x, y, z) => { o.position.set(x, y, z); G.add(o); return o; }, Y = (p) => height(p[0], p[1]);
  const [lx, lz] = SPOT.mark.lumo, ly = Y(SPOT.mark.lumo) + 7.5, beamG = new T.ConeGeometry(2.6, 22, 24, 1, true).translate(0, -11, 0).rotateZ(PI / 2), beamM = new T.ShaderMaterial({ transparent: true, depthWrite: false, side: T.DoubleSide, blending: T.AdditiveBlending, uniforms: { k: { value: 0 } }, vertexShader: 'varying float d;void main(){d=abs(position.x)/22.;gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.);}', fragmentShader: 'varying float d;uniform float k;void main(){gl_FragColor=vec4(vec3(1.,.86,.45)*k*.5*pow(max(1.-d,0.),1.4),1.);}' }), beams = add(new T.Group(), lx, ly, lz); beams.add(new T.Mesh(beamG, beamM)); { const b = new T.Mesh(beamG, beamM); b.rotation.y = PI; beams.add(b); } beams.traverse((o) => o.layers.set(1)); const lampG = add(glow(1), lx, ly, lz);
  const [tx, tz] = SPOT.mark.tito, ty = Y(SPOT.mark.tito), jet = add(new T.Mesh(new T.LatheGeometry([[0.34, 0], [0.24, 0.8], [0.2, 1.8], [0.3, 2.5], [0.62, 2.85], [0.9, 2.6], [1.1, 2]].map((p) => new T.Vector2(...p)), 26), new T.MeshPhongMaterial({ color: '#8fe9ff', transparent: true, opacity: 0.72, shininess: 140, specular: '#ffffff', side: T.DoubleSide, depthWrite: false, emissive: '#1a7fa0', emissiveIntensity: 0.5 })), tx, ty + 1.1, tz);
  const [nx, nz] = SPOT.mark.nahla, bud = add(new T.Group(), nx, Y(SPOT.mark.nahla), nz), petals = [], soft = (c, e) => new T.MeshPhongMaterial({ color: c, emissive: e || '#000000', shininess: 30, side: T.DoubleSide }), pg = (() => { const g = new T.SphereGeometry(1, 18, 14), p = g.attributes.position; for (let i = 0; i < p.count; i++) { const y = (p.getY(i) + 1) / 2, w = sin(PI * min(1, y * 0.92 + 0.08)) ** 0.7; p.setXYZ(i, p.getX(i) * 0.42 * (0.4 + w * 0.6), y * 1.75, p.getZ(i) * 0.12 - 0.25 * sin(PI * y)); } g.computeVertexNormals(); return g; })();
  bud.add(new T.Mesh(new T.CylinderGeometry(0.13, 0.2, 2.3, 12).translate(0, 1.05, 0), soft('#3f9a4a'))); for (let k = 0; k < 2; k++) for (let i = 0; i < 7; i++) { const h = new T.Group(), m = new T.Mesh(pg, soft(k ? '#ff9ad0' : '#c65be8', k ? '#4a1030' : '#2c0a40')); h.position.y = 2.15; h.rotation.y = i * PI * 2 / 7 + k * 0.45; m.userData.k = k; h.add(m); petals.push(m); bud.add(h); } for (let i = 0; i < 4; i++) { const h = new T.Group(), m = new T.Mesh(pg, soft('#5cba55')); m.rotation.x = 1.25; m.scale.set(1.1, 0.95, 1); h.rotation.y = i * PI / 2 + 0.4; h.position.y = 0.25; h.add(m); bud.add(h); } const heart = new T.Mesh(new T.SphereGeometry(0.42, 20, 14), soft('#ffd23f', '#a86a00')); heart.position.y = 2.35; bud.add(heart); bud.traverse((o) => { if (o.isMesh) o.castShadow = true; }); const budG = glow(1); budG.position.y = 2.6; bud.add(budG);
  const [mx, mz] = SPOT.mark.meti, my = Y([mx, mz - 3]), door = doorModel(), clam = clamModel(true), pearlG = glow(1), lamp = new T.PointLight('#a070ff', 0, 11, 1.6), doorZ = mz + 0.05; add(door.g, mx, my - 0.1, doorZ); add(clam.g, mx, my, mz - 3.2); clam.g.add(pearlG); add(lamp, mx, my + 1.9, mz - 2.6);
  const gates = {}; ['lumo', 'tito', 'nahla', 'meti'].forEach((w) => { const g = gateModel(); add(g.g, SPOT.gate[w][0], Y(SPOT.gate[w]) - 0.05, SPOT.gate[w][1]); gates[w] = g; });
  let foam = 0, gemTo = null;
  const alive = (t, dt, p) => {
    for (const w in on) on[w] += (want[w] - on[w]) * min(1, dt * 1.7);
    beams.visible = lampG.visible = on.lumo > 0.02; beamM.uniforms.k.value = on.lumo; beams.rotation.y = t * 0.7; lampG.scale.setScalar(on.lumo * (5 + sin(t * 3) * 0.3));
    jet.visible = on.tito > 0.02; jet.scale.set(1 + sin(t * 7) * 0.04, max(0.01, on.tito) * (1 + sin(t * 5) * 0.05), 1 + cos(t * 6) * 0.04); if (on.tito > 0.4 && hypot(p.x - tx, p.z - tz) < 26 && (foam += dt) > 0.1) { foam = 0; dust.burst(7, [tx, ty + 3.8, tz], { color: '#e9fdff', up: 1.6, out: 2.1, size: 0.24, life: 1.1, spread: 0.4, grav: -5 }); }
    petals.forEach((m) => { m.rotation.x = mix(0.02, m.userData.k ? 0.75 : 1.2, on.nahla) + sin(t * 1.3) * 0.02; }); heart.scale.setScalar(max(0.01, on.nahla)); budG.scale.setScalar(on.nahla * 6 + 0.01);
    door.g.position.y = my - 0.1 - on.meti * 3.7; lamp.intensity = 15 * on.meti; clam.lid.rotation.x = mix(-0.1, -1.15, on.meti); pearlG.visible = on.meti > 0.05; if (gemTo) { ps.copy(gemTo).sub(clam.g.position); clam.gem.position.lerp(ps, min(1, dt * 3)); clam.gem.scale.setScalar(min(1.7, clam.gem.scale.x + dt)); } pearlG.position.copy(clam.gem.position); pearlG.scale.setScalar(on.meti * 3.6 + 0.01);
    if (p.z > 8) { for (let i = 0; i < NF; i++) { const [sx, sz, r] = school[i % 6], a = t * (0.28 + (i % 6) * 0.03) * (i % 2 ? 1 : 1) + i * 0.33, rr = r + sin(i * 2.3) * 1.3, x = sx + cos(a) * rr, z = sz + sin(a) * rr, y = max(-6.2 + (i % 5) * 0.55 + sin(t * 0.8 + i) * 0.35, height(x, z) + 1); m4.compose(ps.set(x, y, z), q4.setFromEuler(e3.set(0, -a + sin(t * 8 + i) * 0.15, 0)), sc.setScalar(0.85 + (i % 4) * 0.2)); fish.setMatrixAt(i, m4); } fish.instanceMatrix.needsUpdate = true;
      jat.forEach(([x, z, i], k) => { const b = sin(t * 1.8 + i), s = 0.8 + (i % 3) * 0.3; m4.compose(ps.set(x + sin(t * 0.2 + i) * 2, -4.4 + sin(t * 0.35 + i * 2) * 1.2, z + cos(t * 0.17 + i) * 2), q4.setFromEuler(e3.set(sin(t * 0.4 + i) * 0.15, i, 0)), sc.set(s * (1 + b * 0.09), s * (1 - b * 0.1), s * (1 + b * 0.09))); jelly.setMatrixAt(k, m4); }); jelly.instanceMatrix.needsUpdate = true; } fish.visible = jelly.visible = p.z > 8;
  };
  const light = (g, n) => g.locks.forEach((q, i) => { const m = q.material || q; m.color.set(n > i ? '#ffd23f' : '#39406f'); m.emissive.set(n > i ? '#ff9a1a' : '#000000'); m.emissiveIntensity = 1.4; });
  const mixA = (r, w) => { const a = AIR[r]; COLS.forEach((c) => air[c].value.lerp(a[c], w)); a.k.forEach((v, i) => { air.k[i] = mix(air.k[i], v, w); }); };
  return { group: G, air, hero, clouds, door: [mx, doorZ, 1.7], gates, lamp, setLevel(n) { lv = n; last.x = 1e9; },
    lit(w, n) { light(gates[w], n); if (w === 'meti') light(door, n); }, wake(w, now) { want[w] = 1; if (now) on[w] = 1; }, gem(p) { gemTo = p; },
    // udara: campuran wilayah tempat tokoh berada; d = seberapa jauh kamera di bawah air
    breathe(x, z, d) { const [D, M] = weights(x, z); COLS.forEach((c) => air[c].value.copy(AIR.isle[c])); AIR.isle.k.forEach((v, i) => { air.k[i] = v; }); if (D) mixA('desert', D); if (M) mixA('mount', M); if (d) mixA('sea', d); clouds.visible = isles.visible = d < 0.9; },
    update(t, dt, p, cam, wide, D) { if (hypot(p.x - last.x, p.z - last.z) > 1.6) refresh(p, wide, D); alive(t, dt, p); water.position.set(cam.x, WATER, cam.z - 14); sky.position.set(cam.x, 0, cam.z); }, refresh, resize() { last.x = 1e9; },
  };
}
