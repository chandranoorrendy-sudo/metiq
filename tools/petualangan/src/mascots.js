// Empat maskot 3D, meniru gambar di assets/generated/mascot-friends.png. Setiap pembuat mengembalikan { root, update(t, dt, s) }
// dengan s = { phase, walk 0..1, cheer 0..1, wave 0..1, lift, swim 0..1 }. Tito dan Nahla berenang memakai helm; Meti dan Lumo tetap berjalan.
import * as T from 'three';
import { mix, smooth, helmetModel } from './props.js';
import { sss } from './look.js';

const { sin, cos, PI, sqrt, min, max, abs } = Math;
const TEAL = new T.Color('#12a39e'), LIGHT = new T.Color('#2fc4b6'), DARK = '#0f7f82', PALE = new T.Color('#c4ecd9');

// siluet putar (jari-jari, tinggi) dari bawah ke atas, dan permukaan depannya: z = surf(x, y, angkat)
function lathe(pts) {
  const P = new T.SplineCurve(pts.map((p) => new T.Vector2(...p))).getPoints(56);
  const r = (y) => { for (let i = 1; i < P.length; i++) if (P[i].y >= y) { const a = P[i - 1], b = P[i]; return mix(a.x, b.x, (y - a.y) / (b.y - a.y || 1)); } return 0; };
  return { P, surf: (x, y, lift) => { const q = r(y) + lift; return sqrt(max(0.0001, q * q - x * x)); } };
}
const ball = (R, cy, cz = 0) => (x, y, lift) => cz + sqrt(max(0.0001, (R + lift) ** 2 - x * x - (y - cy) ** 2));

// bidang wajah yang mengikuti lengkung kepala; outline(sudut) => [x, y] relatif terhadap pusat
function patch(surf, cx, cy, outline, lift, color, bulge = 0) {
  const p = [], ix = [], S = 32, Rn = 7;
  for (let j = 0; j <= Rn; j++) for (let i = 0; i <= S; i++) {
    const [ox, oy] = outline(i / S * PI * 2), t = j / Rn, x = cx + ox * t, y = cy + oy * t;
    p.push(x, y, surf(x, y, lift + bulge * (1 - t * t)));
    if (j < Rn && i < S) { const k = j * (S + 1) + i, n = k + S + 1; ix.push(k, n, k + 1, n, n + 1, k + 1); }
  }
  const g = new T.BufferGeometry(); g.setAttribute('position', new T.Float32BufferAttribute(p, 3)); g.setIndex(ix); g.computeVertexNormals();
  return new T.Mesh(g, new T.MeshBasicMaterial({ color, side: T.DoubleSide }));
}
const oval = (rx, ry) => (a) => [cos(a) * rx, sin(a) * ry];
function stroke(surf, pts, r, lift, color) {
  const c = new T.CatmullRomCurve3(pts.map(([x, y]) => new T.Vector3(x, y, surf(x, y, lift))));
  const m = new T.MeshBasicMaterial({ color }), g = new T.Group(); g.add(new T.Mesh(new T.TubeGeometry(c, 16, r, 6), m));
  [0, 1].forEach((t) => { const s = new T.Mesh(new T.SphereGeometry(r, 8, 6), m); s.position.copy(c.getPoint(t)); g.add(s); }); return g;
}
const smile = (w, dn) => (a) => { const s = sin(a), x = cos(a) * w; return [x, (s > 0 ? 0 : s * dn) + (x / w) ** 2 * dn * 0.25]; };

// wajah bersama: mata besar, alis, pipi, dan (kecuali Lumo) mulut terbuka
function face(body, surf, o) {
  const open = new T.Group(), shut = new T.Group(), { EX, EY, k } = o;
  [-1, 1].forEach((s) => {
    const ix = s * (EX - 0.035 * k), P = (x, y, rx, ry, l, c, b) => patch(surf, x, y, oval(rx * k, ry * k), l, c, b);
    open.add(P(s * EX, EY + 0.015 * k, 0.222, 0.265, 0.006, o.lid, 0.02), P(s * EX, EY, 0.2, 0.24, 0.012, '#ffffff', 0.03), P(ix, EY - 0.015 * k, 0.132, 0.17, 0.03, '#5a2f18', 0.022),
      P(ix, EY - 0.01 * k, 0.085, 0.115, 0.04, '#160b07', 0.022), P(ix + 0.04 * k, EY + 0.065 * k, 0.038, 0.045, 0.066, '#ffffff'), P(ix - 0.045 * k, EY - 0.075 * k, 0.018, 0.02, 0.062, '#ffffff'));
    shut.add(stroke(surf, [[s * EX - 0.17 * k, EY - 0.02], [s * EX, EY + 0.09 * k], [s * EX + 0.17 * k, EY - 0.02]], 0.024, 0.012, o.lid));
    const by = EY + 0.4 * k; body.add(stroke(surf, [[s * 0.19 * k, by], [s * 0.31 * k, by + 0.045 * k], [s * 0.44 * k, by - 0.02 * k]], 0.026, 0.012, o.lid));
    if (o.lash) [0, 1].forEach((i) => { const a = 0.35 + i * 0.4, x = s * EX + s * cos(a) * 0.21 * k, y = EY + sin(a) * 0.25 * k; body.add(stroke(surf, [[x, y], [x + s * 0.05, y + 0.02], [x + s * 0.085, y + 0.06]], 0.014, 0.02, o.lid)); });
    body.add(patch(surf, s * o.cheek[0], o.cheek[1], oval(0.1 * k, 0.065 * k), 0.005, '#ff9d9a'));
  }); shut.visible = false; body.add(open, shut);
  if (o.mouth) { const [my, w] = o.mouth; body.add(patch(surf, 0, my, smile(w, w * 0.8), 0.008, '#5b1220'), patch(surf, 0, my - w * 0.54, oval(w * 0.5, w * 0.21), 0.014, '#ff7f87'), stroke(surf, [[-w * 1.08, my + w * 0.24], [-w * 0.56, my + w * 0.04], [0, my - 0.002], [w * 0.56, my + w * 0.04], [w * 1.08, my + w * 0.24]], 0.016, 0.008, o.lid)); }
  let blink = 2; return (dt, cheer) => { blink -= dt; const c = blink < 0.12 || cheer > 0.6; if (blink < 0) blink = 2 + Math.random() * 3; open.visible = !c; shut.visible = c; };
}

// kilau lembut di tepi supaya terasa seperti boneka
const soft = (m, rim = 'vec3(.10,.42,.38)') => { sss(m, 0.85); m.onBeforeCompile = (s) => { s.fragmentShader = s.fragmentShader.replace('#include <opaque_fragment>', `float rm=pow(1.-saturate(dot(normalize(vViewPosition),normal)),2.5);outgoingLight+=${rim}*rm*.45;\n#include <opaque_fragment>`); }; m.customProgramCacheKey = () => rim; return m; };

const ARMS = 8, SEG = 14, RAD = 9, SUCK = 6;
function makeMeti() {
  const { P: PROFILE, surf } = lathe([[0, 0.2], [0.27, 0.21], [0.4, 0.32], [0.4, 0.52], [0.41, 0.68], [0.6, 0.86], [0.8, 1.12], [0.87, 1.42], [0.8, 1.74], [0.6, 1.99], [0.32, 2.13], [0, 2.17]]);
  const root = new T.Group(), body = new T.Group(); root.add(body);
  const skin = soft(new T.MeshPhongMaterial({ vertexColors: true, shininess: 28, specular: '#2b6a66' }));

  const g = new T.LatheGeometry(PROFILE, 40), p = g.attributes.position, col = [], c = new T.Color();
  for (let i = 0; i < p.count; i++) {
    const x = p.getX(i), y = p.getY(i), z = p.getZ(i);
    c.lerpColors(TEAL, LIGHT, smooth(0.9, 2.1, y) * 0.55);
    c.lerp(PALE, z > 0 ? smooth(1.15, 0.75, sqrt((x / 0.24) ** 2 + ((y - 0.45) / 0.3) ** 2)) : 0); col.push(c.r, c.g, c.b);
  }
  g.setAttribute('color', new T.Float32BufferAttribute(col, 3)); const torso = new T.Mesh(g, skin); torso.castShadow = true; body.add(torso);

  // jambul tiga daun
  const tuftM = soft(new T.MeshPhongMaterial({ color: DARK, shininess: 20, specular: '#1c5552' })), tuft = new T.Group(); tuft.position.set(0, 2.1, 0);
  [[0.05, 0.1, 0.95], [0.75, 0, 0.8], [-0.85, 0, 0.72]].forEach(([rz, rx, s]) => {
    const l = new T.SphereGeometry(0.16, 14, 12), q = l.attributes.position;
    for (let i = 0; i < q.count; i++) { const t = (q.getY(i) + 0.16) / 0.32, w = mix(0.35, 1.05, smooth(0, 0.7, t)); q.setXYZ(i, q.getX(i) * w, q.getY(i) * 1.45 + 0.21, q.getZ(i) * w * 0.8); }
    l.computeVertexNormals(); const m = new T.Mesh(l, tuftM); m.rotation.set(rx, 0, -rz); m.scale.setScalar(s); m.castShadow = true; tuft.add(m);
  }); body.add(tuft);

  // totol di sisi kepala
  [[-0.52, 1.86, 0.075], [-0.38, 1.96, 0.055], [-0.66, 1.72, 0.07], [-0.55, 1.68, 0.045], [-0.74, 1.54, 0.055], [-0.24, 2.03, 0.04]].forEach(([x, y, r]) => { const d = patch(surf, x, y, oval(r * 0.8, r), 0.004, '#159494'); body.add(d); });

  const blink = face(body, surf, { EX: 0.33, EY: 1.43, k: 1, lid: '#0b4a4d', cheek: [0.56, 1.17], mouth: [1.15, 0.25] });

  /* lengan: satu geometri yang dihitung ulang setiap bingkai */
  const V = (SEG + 1) * (RAD + 1), pos = new Float32Array(ARMS * V * 3), nor = new Float32Array(pos.length), ac = new Float32Array(pos.length), ix = [];
  for (let a = 0; a < ARMS; a++) for (let i = 0; i <= SEG; i++) for (let j = 0; j <= RAD; j++) {
    const k = a * V + i * (RAD + 1) + j, under = smooth(0.55, 0.9, -cos(j / RAD * PI * 2)); c.copy(TEAL).lerp(LIGHT, i / SEG * 0.35).lerp(PALE, under * smooth(0.12, 0.35, i / SEG)); ac.set([c.r, c.g, c.b], k * 3);
    if (i < SEG && j < RAD) { const n = k + RAD + 1; ix.push(k, k + 1, n, n, k + 1, n + 1); }
  }
  const ag = new T.BufferGeometry(); ag.setAttribute('position', new T.BufferAttribute(pos, 3).setUsage(T.DynamicDrawUsage)); ag.setAttribute('normal', new T.BufferAttribute(nor, 3).setUsage(T.DynamicDrawUsage)); ag.setAttribute('color', new T.BufferAttribute(ac, 3)); ag.setIndex(ix);
  const armSkin = skin;
  const arms = new T.Mesh(ag, armSkin); arms.castShadow = true; arms.frustumCulled = false; root.add(arms);
  const cups = new T.InstancedMesh(new T.SphereGeometry(1, 7, 5), new T.MeshLambertMaterial({ color: '#e6f8ec' }), ARMS * SUCK); cups.frustumCulled = false; root.add(cups);

  const dir = new T.Vector3(), up = new T.Vector3(), side = new T.Vector3(), P = new T.Vector3(), n = new T.Vector3(), m4 = new T.Matrix4(), LEN = 1.42;
  // walk 0..1, cheer 0..1, wave 0..1, ph = fase langkah, lift = tinggi lompat badan
  function pose(t, ph, walk, cheer, wave, lift) {
    for (let a = 0; a < ARMS; a++) {
      const base = (a + 0.5) / ARMS * PI * 2, fr = a === 0 || a === 3; // 0 dan 3: lengan kiri dan kanan, tidak menutupi wajah
      const lead = a % 2 ? 0 : PI, step = sin(ph + lead + a * 0.35) * walk;
      const isWave = a === 0 ? wave : 0, raise = max(cheer * (fr ? 1 : 0), isWave);
      P.set(cos(base) * 0.25, 0.43 + lift, sin(base) * 0.25);
      let yaw = base + step * 0.16 + sin(t * 1.3 + a) * 0.05;
      for (let i = 0; i <= SEG; i++) {
        const s = i / SEG;
        let pitch = s < 0.5 ? mix(-0.75, -0.12, smooth(0, 0.5, s)) : mix(-0.12, 2.35, smooth(0.5, 1, s));
        pitch += sin(t * 1.7 + a * 1.3 - s * 3) * 0.13 * s + max(0, step) * 0.42 * (1 - s) + (cheer * 0.3 * lift);
        if (raise) pitch = mix(pitch, 0.45 + sin(t * 9 + a - s * 2.5) * 0.4 * s + s * 0.75, raise);
        const y2 = yaw + sin(t * 1.1 + a * 2 - s * 2.4) * 0.2 * s + step * 0.22 * s;
        dir.set(cos(y2) * cos(pitch), sin(pitch), sin(y2) * cos(pitch)); side.set(-sin(y2), 0, cos(y2)); up.crossVectors(side, dir); if (up.dot(n.set(-cos(y2) * sin(pitch), cos(pitch), -sin(y2) * sin(pitch))) < 0) up.negate();
        const r = i === SEG ? 0.012 : mix(0.19, 0.095, smooth(0, 0.95, s)) * (i === SEG - 1 ? 0.72 : 1);
        if (i) P.addScaledVector(dir, LEN / SEG * (i === SEG ? 0.55 : 1));
        if (P.y < r) P.y = r; // tetap di atas tanah
        for (let j = 0; j <= RAD; j++) {
          const q = j / RAD * PI * 2, k = (a * V + i * (RAD + 1) + j) * 3; n.copy(up).multiplyScalar(cos(q)).addScaledVector(side, sin(q));
          pos[k] = P.x + n.x * r; pos[k + 1] = P.y + n.y * r; pos[k + 2] = P.z + n.z * r; nor[k] = n.x; nor[k + 1] = n.y; nor[k + 2] = n.z;
        }
        const u = i - (SEG - SUCK - 1); if (u >= 0 && u < SUCK) { const z = mix(0.05, 0.028, u / SUCK); m4.makeScale(z, z, z).setPosition(P.x - up.x * r * 0.96, P.y - up.y * r * 0.96, P.z - up.z * r * 0.96); cups.setMatrixAt(a * SUCK + u, m4); }
      }
    }
    ag.attributes.position.needsUpdate = ag.attributes.normal.needsUpdate = cups.instanceMatrix.needsUpdate = true;
  }

  let spring = 0, sv = 0;
  return { root, update(t, dt, s) {
    pose(t, s.phase, s.walk, s.cheer, s.wave, s.lift);
    const bob = Math.abs(sin(s.phase)) * 0.09 * s.walk + sin(t * 2) * 0.015, sq = 1 + sin(t * 2) * 0.012 + bob * 0.25;
    body.position.y = bob + s.lift; body.scale.set(1 / sqrt(sq), sq, 1 / sqrt(sq)); body.rotation.set(mix(-0.13, 0.13, s.walk), 0, sin(s.phase) * 0.05 * s.walk + s.wave * sin(t * 4) * 0.05);
    sv += (-spring * 90 - sv * 7 + (bob - 0.04) * 60 * s.walk) * dt; spring += sv * dt; tuft.rotation.set(-spring * 0.9 - s.walk * 0.2, 0, sin(t * 1.8) * 0.05);
    blink(dt, s.cheer);
  } };
}

/* ---------- Bagian tubuh teman-teman Meti ---------- */
const skinOf = (color, rim, more) => soft(new T.MeshPhongMaterial({ color, shininess: 26, specular: '#444444', ...more }), rim);
const blob = (m, x, y, z, sx, sy = sx, sz = sx) => { const o = new T.Mesh(new T.SphereGeometry(1, 26, 20), m); o.position.set(x, y, z); o.scale.set(sx, sy, sz); return o; };
// anggota badan: tabung melengkung dengan poros di pangkalnya, ujung bulat
function limb(m, at, pts, r, tip, tipM) {
  const g = new T.Group(), c = new T.CatmullRomCurve3([[0, 0, 0], ...pts].map((p) => new T.Vector3(...p))), e = pts[pts.length - 1]; g.position.set(...at);
  g.add(new T.Mesh(new T.TubeGeometry(c, 14, r, 9), m), blob(m, 0, 0, 0, r)); if (tip) g.add(blob(tipM || m, e[0], e[1], e[2], ...tip)); return g;
}
const striped = (g, axis, f) => { const p = g.attributes.position, c = new T.Color(), a = []; for (let i = 0; i < p.count; i++) { c.set(f(p['get' + axis](i))); a.push(c.r, c.g, c.b); } g.setAttribute('color', new T.Float32BufferAttribute(a, 3)); return g; };
const finish = (root) => { root.traverse((o) => { if (o.isMesh && o.material.type !== 'MeshBasicMaterial' && !o.material.transparent) o.castShadow = true; }); return root; };

function makeTito() {
  const root = new T.Group(), body = new T.Group(); root.add(body); const rim = 'vec3(.55,.2,.12)', red = skinOf('#d9483b', rim), dark = skinOf('#a8322c', rim), R = 0.66, HY = 1.62;
  body.add(blob(red, 0, HY, 0, R, R, R), blob(red, 0, 0.92, 0, 0.29, 0.36, 0.27), blob(skinOf('#ee7a62', rim), 0, 0.9, 0.06, 0.2, 0.27, 0.225));
  const tail = new T.Mesh(striped(new T.SphereGeometry(1, 28, 40).rotateX(PI / 2), 'Z', (z) => (Math.floor((z + 1) * 3.4) % 2 ? '#8e2624' : '#d9483b')), skinOf('#ffffff', rim, { vertexColors: true })); tail.scale.set(0.42, 0.4, 0.56); tail.position.set(0, 0.86, -0.68); body.add(tail);
  const ant = [-1, 1].map((s) => limb(dark, [s * 0.2, HY + 0.58, 0.05], [[s * 0.06, 0.3, 0.02], [s * 0.24, 0.5, 0.08], [s * 0.42, 0.46, 0.14]], 0.045, [0.1], red)); body.add(...ant);
  const blink = face(body, ball(R, HY), { EX: 0.27, EY: 1.68, k: 0.86, lid: '#6d1b1b', cheek: [0.45, 1.42], mouth: [1.42, 0.2] });
  const arms = [-1, 1].map((s) => limb(red, [s * 0.22, 1.06, 0.06], [[s * 0.22, -0.1, 0.05], [s * 0.4, -0.2, 0.18]], 0.075, [0.11])); body.add(...arms);
  const legs = []; [[0.16, 0.24], [0, 0], [-0.16, -0.26]].forEach(([z, dz], i) => [-1, 1].forEach((s) => { const l = limb(dark, [s * 0.18, 0.74, z], [[s * 0.28, 0.06, dz * 0.4], [s * 0.42, -0.28, dz * 0.8], [s * 0.46, -0.62, dz]], 0.065, [0.12, 0.085, 0.16], red); l.userData = { s, k: (i + (s > 0 ? 1 : 0)) % 2 }; legs.push(l); root.add(l); }));
  finish(root); return { root, body, ant, update(t, dt, s) {
    const bob = abs(sin(s.phase)) * 0.07 * s.walk + sin(t * 2.1) * 0.012; body.position.y = bob + s.lift; body.rotation.set(mix(-0.1, 0.1, s.walk), 0, sin(s.phase) * 0.05 * s.walk);
    legs.forEach((l) => { const p = s.phase + l.userData.k * PI, w = s.walk; l.position.y = 0.74 + s.lift; l.rotation.set(-cos(p) * 0.4 * w, 0, l.userData.s * (max(0, sin(p)) * 0.4 * w + s.lift * 0.5)); });
    arms.forEach((a, i) => { const q = i ? 1 : -1, up = max(s.cheer, i ? s.wave : 0); a.rotation.set(sin(s.phase + (i ? 0 : PI)) * 0.6 * s.walk, 0, q * mix(sin(t * 2) * 0.05, 1.5 + sin(t * 10) * 0.3, up)); });
    ant.forEach((a, i) => { a.rotation.set(-s.walk * 0.25 - bob, 0, sin(t * 2.4 + i * 2) * 0.09); }); tail.rotation.set(sin(s.phase * 2) * 0.06 * s.walk, sin(t * 1.6) * 0.07, 0); blink(dt, s.cheer);
  } };
}

function makeNahla() {
  const root = new T.Group(), body = new T.Group(); root.add(body); const rim = 'vec3(.6,.4,.1)', gold = skinOf('#f5b52c', rim), dark = skinOf('#3b2a3d', 'vec3(.3,.2,.35)'), R = 0.62, HY = 1.7;
  body.add(blob(gold, 0, HY, 0, R));
  const tum = new T.Mesh(striped(new T.SphereGeometry(1, 28, 44), 'Y', (y) => (y > 0.62 || (y > 0.02 && y < 0.34) || (y < -0.24 && y > -0.52) ? '#f5b52c' : '#3b2a3d')), skinOf('#ffffff', rim, { vertexColors: true })); tum.scale.set(0.42, 0.52, 0.42); tum.position.set(0, 0.86, -0.04); tum.rotation.x = 0.12; body.add(tum);
  const st = new T.Mesh(new T.ConeGeometry(0.08, 0.2, 10), dark); st.position.set(0, 0.3, -0.12); st.rotation.x = PI + 0.2; body.add(st);
  const ant = [-1, 1].map((s) => limb(dark, [s * 0.18, HY + 0.56, 0.05], [[s * 0.05, 0.22, 0.02], [s * 0.2, 0.42, 0.1]], 0.035, [0.1], gold)); body.add(...ant);
  const wm = new T.MeshPhongMaterial({ color: '#e9f8ff', transparent: true, opacity: 0.72, side: T.DoubleSide, shininess: 90, depthWrite: false });
  const wings = []; [-1, 1].forEach((s) => [[0.62, 0.36, 0.55], [0.42, 0.25, -0.25]].forEach(([l, w, a]) => { const g = new T.Group(), m = new T.Mesh(new T.CircleGeometry(1, 26), wm); m.scale.set(l * 0.62, w, 1); m.position.x = s * l * 0.6; const tilt = new T.Group(); tilt.rotation.z = s * a; tilt.add(m); g.add(tilt); g.position.set(s * 0.12, 1.2, -0.38); g.userData.s = s; wings.push(g); body.add(g); }));
  const blink = face(body, ball(R, HY), { EX: 0.26, EY: 1.75, k: 0.84, lid: '#4a2b1c', cheek: [0.42, 1.51], mouth: [1.5, 0.19], lash: true });
  const arms = [-1, 1].map((s) => limb(gold, [s * 0.32, 1.12, 0.08], [[s * 0.18, -0.08, 0.06], [s * 0.34, -0.12, 0.2]], 0.065, [0.095])); body.add(...arms);
  const legs = [-1, 1].map((s) => limb(dark, [s * 0.16, 0.46, 0.06], [[s * 0.05, -0.14, 0.03], [s * 0.07, -0.26, 0.07]], 0.055, [0.085, 0.065, 0.12])); body.add(...legs);
  finish(root); return { root, body, ant, update(t, dt, s) {
    body.position.y = 0.24 + sin(t * 2.6) * 0.06 + s.lift; body.rotation.set(mix(-0.08, 0.24, s.walk), 0, sin(t * 1.7) * 0.03); // Nahla terbang rendah
    wings.forEach((w, i) => { w.rotation.y = w.userData.s * (0.35 + sin(t * 42 + i) * 0.55); });
    arms.forEach((a, i) => { const q = i ? 1 : -1, up = max(s.cheer, i ? s.wave : 0); a.rotation.z = q * mix(sin(t * 2.2 + i) * 0.1, 1.35 + sin(t * 10) * 0.3, up); });
    legs.forEach((l, i) => { l.rotation.x = s.walk * 0.6 + sin(t * 3 + i) * 0.1; }); ant.forEach((a, i) => { a.rotation.set(-s.walk * 0.3, 0, sin(t * 2.8 + i * 2) * 0.1); }); blink(dt, s.cheer);
  } };
}

function makeLumo() {
  const root = new T.Group(), body = new T.Group(); root.add(body); const rim = 'vec3(.15,.32,.62)', blue = skinOf('#2f66cf', rim), pale = skinOf('#d3ebf2', 'vec3(.2,.3,.4)');
  const { P, surf } = lathe([[0, 0.12], [0.12, 0.14], [0.2, 0.32], [0.36, 0.66], [0.5, 1], [0.59, 1.34], [0.62, 1.66], [0.52, 1.98], [0.29, 2.18], [0, 2.24]]);
  const g = new T.LatheGeometry(P, 40), p = g.attributes.position, col = [], c = new T.Color(), B = new T.Color('#2f66cf'), L = new T.Color('#5a92ea'), W = new T.Color('#d8eef4');
  const bend = (y) => -0.42 * max(0, (1.05 - y) / 1.05) ** 2;
  for (let i = 0; i < p.count; i++) { const x = p.getX(i), y = p.getY(i), z = p.getZ(i), r = sqrt(x * x + z * z) || 1; c.lerpColors(B, L, smooth(1.2, 2.2, y) * 0.5); c.lerp(W, z > 0 ? smooth(0.62, 0.42, abs(x) / r * (y > 1.1 ? 1 + (y - 1.1) * 2.2 : 1)) * smooth(1.5, 1.38, y) : 0); col.push(c.r, c.g, c.b); p.setZ(i, z + bend(y)); }
  g.setAttribute('color', new T.Float32BufferAttribute(col, 3)); g.computeVertexNormals(); body.add(new T.Mesh(g, skinOf('#ffffff', rim, { vertexColors: true })));
  body.add(blob(blue, 0, 1.42, 0.62, 0.25, 0.115, 0.32)); const jaw = new T.Group(); jaw.position.set(0, 1.34, 0.48); jaw.add(blob(pale, 0, -0.05, 0.13, 0.205, 0.07, 0.26), blob(new T.MeshBasicMaterial({ color: '#5b1220' }), 0, 0.012, 0.12, 0.185, 0.03, 0.24), blob(new T.MeshBasicMaterial({ color: '#ff7f87' }), 0, 0.03, 0.17, 0.1, 0.025, 0.14)); jaw.rotation.x = 0.3; body.add(jaw);
  const fin = new T.Mesh(new T.ConeGeometry(0.3, 0.62, 16), blue); fin.scale.x = 0.3; fin.position.set(0, 1.32, -0.68); fin.rotation.x = -1.15; body.add(fin);
  const blink = face(body, surf, { EX: 0.33, EY: 1.72, k: 0.84, lid: '#17357c', cheek: [0.47, 1.47] });
  const arms = [-1, 1].map((s) => { const a = new T.Group(), m = blob(blue, s * 0.24, -0.16, 0.02, 0.32, 0.075, 0.15); m.rotation.z = -s * 0.6; a.position.set(s * 0.44, 1.02, 0.08); a.add(m); a.userData.s = s; return a; }); body.add(...arms);
  const fl = new T.Group(); fl.position.set(0, 0.14, bend(0.14)); [-1, 1].forEach((s) => { const m = blob(blue, s * 0.24, 0, -0.08, 0.32, 0.055, 0.17); m.rotation.y = s * 0.45; fl.add(m); }); body.add(fl);
  finish(root); return { root, update(t, dt, s) {
    const hop = abs(sin(s.phase * 0.75)), y = hop * 0.24 * s.walk; body.position.y = y + s.lift; const q = 1 - (1 - hop) * 0.1 * s.walk + sin(t * 2) * 0.01; body.scale.set(1 / sqrt(q), q, 1 / sqrt(q)); // Lumo melompat kecil di atas ekornya
    body.rotation.set(mix(-0.1, 0.14, s.walk), 0, sin(t * 1.6) * 0.03); fl.rotation.x = -y * 2.2 + sin(t * 2.4) * 0.05 - s.lift * 0.8; jaw.rotation.x = 0.26 + sin(t * 2) * 0.03 + s.cheer * 0.12;
    arms.forEach((a, i) => { const up = max(s.cheer, i ? s.wave : 0); a.rotation.z = a.userData.s * mix(sin(t * 2 + i) * 0.08 + s.walk * hop * 0.7, 1.25 + sin(t * 10) * 0.35, up); }); blink(dt, s.cheer);
  } };
}

// Perenang: badan condong ke depan dengan poros di dada, kaki mengayuh, helm kaca dan tabung udara muncul di dalam air
function swimmer(m, R, HY) {
  const root = new T.Group(), hub = new T.Group(), helm = helmetModel(R, HY); hub.position.y = 1.05; m.root.position.y = -1.05; hub.add(m.root); root.add(hub); m.body.add(helm); helm.visible = false; let lean = 0;
  return { root, update(t, dt, s) {
    const w = s.swim || 0, walk = mix(s.walk, max(s.walk, 0.4), w), swimPose = { ...s, walk, phase: s.phase * mix(1, 0.8, w) + (w ? t * 2.4 * w : 0) }; m.update(t, dt, swimPose);
    lean += (w * mix(0.12, 0.85, s.walk) * (1 - s.cheer) - lean) * min(1, dt * 5); hub.rotation.set(lean, 0, w * sin(t * 1.3) * 0.06); hub.position.y = 1.05 + w * sin(t * 1.8) * 0.12;
    helm.visible = w > 0.02; helm.scale.setScalar(max(0.01, smooth(0, 0.35, w))); m.ant.forEach((a) => a.scale.setScalar(mix(1, 0.42, smooth(0, 0.35, w))));
  } };
}
export const makeMascot = (id) => (id === 'tito' ? swimmer(makeTito(), 0.66, 1.62) : id === 'nahla' ? swimmer(makeNahla(), 0.62, 1.7) : id === 'lumo' ? makeLumo() : makeMeti());
