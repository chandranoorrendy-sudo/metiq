// Potongan benda dunia: tanaman, karang, batu, bangunan, dan benda misi. Setiap potongan dibangun sekali di titik nol,
// lalu dipasang berkali-kali oleh world.js (instancing). Semua dibuat dari kode, tanpa berkas model.
import * as T from 'three';
import { mergeGeometries, mergeVertices } from 'three/examples/jsm/utils/BufferGeometryUtils.js';
import { CELL, sss } from './look.js';

const { sin, cos, PI, sqrt, atan2, min, max, abs } = Math;
export const mix = (a, b, t) => a + (b - a) * t;
export const smooth = (a, b, x) => { const t = min(1, max(0, (x - a) / (b - a))); return t * t * (3 - 2 * t); };
let seed = 7; const rnd = (a = 0, b = 1) => { seed = (seed * 16807) % 2147483647; return a + (b - a) * (seed / 2147483647); };
const hash = (x, y) => { const s = sin(x * 127.1 + y * 311.7) * 43758.5453; return s - Math.floor(s); };
export function noise(x, y) {
  const i = Math.floor(x), j = Math.floor(y), u = smooth(0, 1, x - i), v = smooth(0, 1, y - j);
  return mix(mix(hash(i, j), hash(i + 1, j), u), mix(hash(i, j + 1), hash(i + 1, j + 1), u), v);
}

const height = () => 0; // potongan dibangun di tanah datar

/* ---------- Kumpulan benda diam: satu geometri berwarna, satu gambar ---------- */
const M4 = (x, y, z, s = 1, ry = 0, rx = 0, rz = 0) => new T.Matrix4().compose(new T.Vector3(x, y, z), new T.Quaternion().setFromEuler(new T.Euler(rx, ry, rz, 'YXZ')), Array.isArray(s) ? new T.Vector3(...s) : new T.Vector3(s, s, s));
// warna: (x,y,z,nx,ny,nz) => Color; sway: bobot goyang angin
// fx: [jenis permukaan, tembus cahaya, menyala], lihat look.js
function paint(g, color, sway, fx = [0, 0.1, 0]) {
  g = g.index ? g.toNonIndexed() : g; g.deleteAttribute('uv');
  const p = g.attributes.position, n = g.attributes.normal, c = new Float32Array(p.count * 3), w = new Float32Array(p.count), col = new T.Color();
  for (let i = 0; i < p.count; i++) {
    if (typeof color === 'function') color(col, p.getX(i), p.getY(i), p.getZ(i), n.getY(i)); else col.set(color);
    c.set([col.r, col.g, col.b], i * 3); w[i] = sway ? sway(p.getX(i), p.getY(i), p.getZ(i)) : 0;
  }
  g.setAttribute('color', new T.BufferAttribute(c, 3)); g.setAttribute('sway', new T.BufferAttribute(w, 1)); const f = new Float32Array(p.count * 4); for (let i = 0; i < p.count; i++) f.set([fx[0], fx[1], fx[2], 1], i * 4); g.setAttribute('fx', new T.BufferAttribute(f, 4)); return g;
}
const ROCK = [1, 0, 0], WOOD = [2, 0, 0], CORAL = [3, 0.6, 0];
// daun bertopeng alfa: uv diarahkan ke satu petak atlas, lalu digambar bersama daun lain
function leafy(g, cell, color, sway, sss = 0.9, glow = 0) {
  g = g.index ? g.toNonIndexed() : g; const uv = g.attributes.uv.clone(); for (let i = 0; i < uv.count; i++) uv.setXY(i, (cell % 4 + 0.01 + 0.98 * uv.getX(i)) / 4, (Math.floor(cell / 4) + 0.01 + 0.98 * uv.getY(i)) / 2);
  g = paint(g, color, sway, [0, sss, glow]); g.setAttribute('uv', uv); g.userData.cut = true; return g;
}
// kartu tegak dengan pangkal di tanah; normalnya ke atas supaya menyatu dengan rumput
function card(w, h, bend = 0.12, n = 3) { const p = [], u = [], nn = [], ix = []; for (let i = 0; i <= n; i++) for (const s of [-1, 1]) { const t = i / n; p.push(s * w / 2, h * t, bend * h * t * t); u.push(s / 2 + 0.5, 1 - t); nn.push(s * 0.3, 0.85, 0.4); if (i < n && s < 0) { const k = i * 2; ix.push(k, k + 1, k + 2, k + 2, k + 1, k + 3); } } const g = new T.BufferGeometry(); g.setAttribute('position', new T.Float32BufferAttribute(p, 3)); g.setAttribute('normal', new T.Float32BufferAttribute(nn, 3)); g.setAttribute('uv', new T.Float32BufferAttribute(u, 2)); g.setIndex(ix); return g; }
const at = (g, m) => g.clone().applyMatrix4(m);
const A = new T.Color(), B = new T.Color();
const ramp = (a, b, y0, y1, axis = 'y') => (c, x, y, z) => c.lerpColors(A.set(a), B.set(b), smooth(y0, y1, axis === 'y' ? y : sqrt(x * x + z * z)));

// batu: pergeseran bertingkat (bentuk besar, punggungan, lapisan, butir) lalu normal dihaluskan
const rockCache = [];
function rockGeo(k) {
  if (rockCache[k]) return rockCache[k]; let g = new T.IcosahedronGeometry(1, 6); g.deleteAttribute('uv'); g.deleteAttribute('normal'); g = mergeVertices(g, 1e-3); const p = g.attributes.position;
  for (let i = 0; i < p.count; i++) {
    const x = p.getX(i), y = p.getY(i), z = p.getZ(i), n = noise(x * 1.6 + k * 5 + 20, z * 1.6 + y * 1.9 + 20), m = noise(x * 3.4 - y * 1.3 + 40 + k, z * 3.4 + y * 2.1 + 40), f = noise(x * 8 + y * 3 + 60, z * 8 - y * 5 + 60), ridge = 1 - abs(m * 2 - 1), bed = abs(((y * 3.2 + n * 1.5) % 1 + 1) % 1 - 0.5) * 2;
    const q = 0.72 + 0.38 * n + 0.13 * ridge * ridge + 0.05 * f - 0.05 * smooth(0.75, 1, bed); p.setXYZ(i, x * q, max(-0.3, y * q * 0.82), z * q);
  }
  g.computeVertexNormals(); return (rockCache[k] = paint(g, (c, x, y, z, ny) => c.lerpColors(A.set('#48707f'), B.set('#a9c9c8'), smooth(-0.5, 0.95, ny + 0.5 * (noise(x * 4, z * 4 + y * 3) - 0.5))), null, ROCK));
}

// tabung meruncing mengikuti titik-titik
function limb(pts, r0, r1, rad = 7, k = 2) {
  const curve = new T.CatmullRomCurve3(pts.map((p) => new T.Vector3(...p))), n = pts.length * k, g = new T.TubeGeometry(curve, n, 1, rad), p = g.attributes.position, v = new T.Vector3(), q = new T.Vector3();
  for (let i = 0; i <= n; i++) { curve.getPointAt(i / n, q); const r = mix(r0, r1, i / n); for (let j = 0; j <= rad; j++) { const k = i * (rad + 1) + j; v.fromBufferAttribute(p, k).sub(q).multiplyScalar(r).add(q); p.setXYZ(k, v.x, v.y, v.z); } }
  return g;
}

function leafGeo(len, wide, droop, fold = 0.35, n = 8, full = false) { // full: lebar tetap, bentuknya dari topeng alfa
  const p = [], ix = [], uv = [];
  for (let i = 0; i <= n; i++) {
    const t = i / n, w = full ? wide : wide * sin(PI * min(1, 0.12 + t * 0.88)) ** 0.75 * (i === n ? 0 : 1), x = len * t * (1 - 0.18 * droop * t), y = 0.55 * len * t * (1 - t) - droop * len * 0.42 * t * t;
    p.push(x, y - w * fold, -w, x, y, 0, x, y - w * fold, w); uv.push(t, 0, t, 0.5, t, 1);
    if (i < n) { const k = i * 3; ix.push(k, k + 1, k + 3, k + 3, k + 1, k + 4, k + 1, k + 2, k + 4, k + 4, k + 2, k + 5); }
  }
  const g = new T.BufferGeometry(); g.setAttribute('position', new T.Float32BufferAttribute(p, 3)); g.setAttribute('uv', new T.Float32BufferAttribute(uv, 2)); g.setIndex(ix); g.computeVertexNormals(); return g;
}

function palm(out, x, z, H, lean, turn) {
  const y = height(x, z) - 0.1, top = [cos(turn) * lean, H, sin(turn) * lean];
  const trunk = limb([[0, 0, 0], [top[0] * 0.15, H * 0.35, top[2] * 0.15], [top[0] * 0.5, H * 0.7, top[2] * 0.5], top], 0.36, 0.19, 9);
  out.push(at(paint(trunk, (c, px, py) => { const b = (py * 2.1) % 1; c.lerpColors(A.set('#9a5b2b'), B.set('#cf8b4a'), smooth(0, 0.75, b)); }, null, WOOD), M4(x, y, z)));
  const leaf = leafy(leafGeo(3, 0.86, 1.08, 0.34, 10, true), CELL.palm, (c, px, py, pz) => c.lerpColors(A.set('#3aa03a'), B.set('#b9e648'), smooth(0.2, 2.8, px)), (px) => px * 0.05);
  for (let i = 0; i < 13; i++) out.push(at(leaf, M4(x + top[0], y + H, z + top[2], [1, 0.82, 0.92][i % 3], i / 13 * PI * 2 + turn, 0, [0.02, 0.4, 0.75][i % 3])));
  const nut = paint(new T.SphereGeometry(0.17, 10, 8), '#7a4a24');
  for (let i = 0; i < 3; i++) out.push(at(nut, M4(x + top[0] + cos(i * 2.1) * 0.23, y + H - 0.2, z + top[2] + sin(i * 2.1) * 0.23)));
}

function plant(out, x, z, s, n, a, b, up = 0.7) {
  const leaf = leafy(leafGeo(1.1, 0.26, 0.6, 0.3, 6, true), x > 0 || a[1] === 'd' ? CELL.leaf : CELL.fern, ramp(a, b, 0, 0.95, 'r'), (px) => px * 0.05);
  for (let i = 0; i < n; i++) out.push(at(leaf, M4(x, height(x, z) - 0.03, z, s * (i % 2 ? 0.8 : 1), i / n * PI * 2 + x, 0, up + (i % 2 ? 0.4 : 0))));
}

// karang bercabang fraktal: setiap ranting terbelah dalam ruang; luas penampang anak sama dengan induknya
const V3 = (x, y, z) => new T.Vector3(x, y, z);
function branches(parts, p, dir, len, r, depth, o) { // o: { split, spread, shrink, lift, seg, tip }
  const side = V3(rnd(-1, 1), rnd(-1, 1), rnd(-1, 1)).cross(dir).normalize(), e = p.clone().addScaledVector(dir, len), m = p.clone().lerp(e, 0.5).addScaledVector(side, len * 0.09); parts.push([limb([p.toArray(), m.toArray(), e.toArray()], r, r * 0.8, max(4, depth + 3), 1), depth]);
  if (!depth) { const cap = new T.SphereGeometry(r * 0.98, 6, 4); cap.translate(...e); parts.push([cap, 0]); if (o.tip) o.tip(e, dir); return; }
  const n = rnd() < o.split ? 3 : 2, turn = rnd(0, PI); for (let i = 0; i < n; i++) { const d = dir.clone().applyAxisAngle(side, rnd(0.7, 1.2) * o.spread).applyAxisAngle(dir, turn + i / n * PI * 2); d.y += o.lift; branches(parts, e, d.normalize(), len * o.shrink * rnd(0.88, 1.1), r * 0.8 * n ** -0.42, depth - 1, o); }
}
function branchCoral(out, x, z, s, a, b, turn, glow = 0) {
  const parts = [], o = { split: 0.25, spread: 0.55, shrink: 0.8, lift: 0.16 }; [[0, 1], [0.95, 0.75], [-0.95, 0.75], [0.1, 0.6]].forEach(([k, l], i) => branches(parts, V3(k * 0.05, -0.1, 0), V3(sin(k), cos(k), i === 3 ? 0.9 : rnd(-0.3, 0.3)).normalize(), 0.5 * l + 0.07, 0.13, 3, o));
  parts.forEach(([g]) => out.push(at(paint(g, ramp(a, b, 0.1, 1.5), null, [3, 0.7, glow]), M4(x, height(x, z), z, s, turn))));
}
// kipas laut: percabangan fraktal digambar pada topeng alfa
function seaFan(out, x, z, s, a, b, turn, glow = 0) { [[0, 1], [0.7, 0.72]].forEach(([t, k]) => out.push(at(leafy(card(1.7, 1.6, 0.1, 4), CELL.fan, ramp(a, b, 0, 1.5), (px, py) => py * 0.03, 0.9, glow), M4(x + t * 0.35, height(x, z) - 0.08, z - t * 0.3, s * k, turn + t)))); }
// bakau: akar tunjang, batang fraktal, dan gugus daun di ujung ranting
function mangrove(out, x, z, s) {
  const parts = [], leaf = leafy(leafGeo(1.15, 0.56, 0.35, 0.1, 2, true).translate(-0.55, 0, 0), CELL.cluster, (c, px, py, pz) => c.lerpColors(A.set('#3c9440'), B.set('#a6dc56'), 0.5 + 0.5 * sin(px * 3 + pz * 5)), () => 0.035), m = M4(x, height(x, z), z, s);
  for (let i = 0; i < 9; i++) { const a = i * 0.7 + x, q = rnd(0.7, 1.15); parts.push([limb([[cos(a) * q, -0.25, sin(a) * q], [cos(a) * q * 0.75, 0.45, sin(a) * q * 0.75], [0, rnd(0.8, 1.2), 0]], 0.045, 0.085, 6), 2]); }
  branches(parts, V3(0, 0.75, 0), V3(0.12, 1, 0.05).normalize(), 0.85, 0.2, 4, { split: 0.35, spread: 0.72, shrink: 0.76, lift: 0.1, tip: (e, d) => { for (let i = 0; i < 2; i++) out.push(at(leaf, m.clone().multiply(M4(e.x + d.x * 0.15, e.y + 0.12 * i, e.z + d.z * 0.15, rnd(0.8, 1.15), rnd(0, 6.28), rnd(-0.5, 0.5), rnd(-0.4, 0.4))))); } });
  parts.forEach(([g]) => out.push(at(paint(g, ramp('#6b4a35', '#a5805c', 0, 2.6), null, WOOD), m)));
}
function tubeCoral(out, x, z, s, a, b) {
  const pf = [[0.15, 0], [0.2, 0.3], [0.27, 0.62], [0.29, 0.7], [0.25, 0.74], [0.19, 0.68], [0.15, 0.4], [0, 0.35]].map((p) => new T.Vector2(...p));
  const g = paint(new T.LatheGeometry(pf, 12), (c, px, py) => c.lerpColors(A.set(a), B.set(b), sqrt(px * px) < 0.2 && py < 0.67 && py > 0.33 ? 0 : smooth(0, 0.75, py)), null, CORAL);
  [[0, 0, 1.25, 0.05], [0.42, 0.12, 0.95, -0.25], [-0.36, 0.2, 0.8, 0.3], [0.1, 0.42, 0.65, 0.1]].forEach(([dx, dz, k, t]) => out.push(at(g, M4(x + dx * s, height(x, z) - 0.05, z + dz * s, s * k, 0, 0.12, t))));
}
function tableCoral(out, x, z, s, a, b) {
  const g = new T.SphereGeometry(1, 22, 8), p = g.attributes.position;
  for (let i = 0; i < p.count; i++) { const t = atan2(p.getZ(i), p.getX(i)), w = 1 + 0.1 * sin(t * 5 + x) + 0.05 * sin(t * 9); p.setXYZ(i, p.getX(i) * w, p.getY(i) * 0.13, p.getZ(i) * w); }
  g.computeVertexNormals(); const q = paint(g, ramp(a, b, 0.4, 1.05, 'r'), null, CORAL);
  [[0, 0.28, 0, 1], [0.55, 0.5, -0.2, 0.62]].forEach(([dx, dy, dz, k]) => out.push(at(q, M4(x + dx * s, height(x, z) + dy * s, z + dz * s, s * k, x, 0.08, 0.06))));
  out.push(at(paint(new T.CylinderGeometry(0.2, 0.34, 0.6, 9), a), M4(x, height(x, z) + 0.05, z, s)));
}
function brainCoral(out, x, z, s, a, b) {
  const g = new T.SphereGeometry(1, 20, 11), p = g.attributes.position;
  for (let i = 0; i < p.count; i++) { const v = [p.getX(i), p.getY(i), p.getZ(i)], k = 1 + 0.045 * sin(v[0] * 9 + 2 * sin(v[2] * 5)) * sin(v[2] * 8 + v[1] * 6); p.setXYZ(i, v[0] * k, max(-0.2, v[1] * k * 0.72), v[2] * k); }
  g.computeVertexNormals(); out.push(at(paint(g, ramp(a, b, 0, 0.75), null, CORAL), M4(x, height(x, z), z, s)));
}

// Bagian yang dipakai beberapa tempat
const flower = (o, x, z, c) => { const y = height(x, z); for (let i = 0; i < 5; i++) o.push(at(paint(new T.SphereGeometry(0.09, 7, 5), c), M4(x + cos(i * 1.257) * 0.1, y + 0.24, z + sin(i * 1.257) * 0.1, [1, 0.6, 1]))); o.push(at(paint(new T.SphereGeometry(0.07, 7, 5), '#ffd23f'), M4(x, y + 0.27, z)), at(paint(new T.CylinderGeometry(0.02, 0.02, 0.25, 5), '#4a9b34'), M4(x, y + 0.11, z))); };
const grass = (o, x, z, s, a, b, n = 2) => { const g = leafy(card(1.15, 0.9), CELL.grass, ramp(a, b, -0.35, 0.6), (px, py) => py * 0.07), y = height(x, z) - 0.04, t = rnd(0, 6.28); for (let i = 0; i < n; i++) o.push(at(g, M4(x, y, z, s, t + i / n * PI))); };
const starfish = (o, x, z, c, s = 0.3) => { const g = new T.SphereGeometry(1, 20, 8), p = g.attributes.position; for (let i = 0; i < p.count; i++) { const t = atan2(p.getZ(i), p.getX(i)), w = 0.62 + 0.42 * cos(t * 5); p.setXYZ(i, p.getX(i) * w, p.getY(i) * 0.24, p.getZ(i) * w); } g.computeVertexNormals(); o.push(at(paint(g, ramp(c, '#ffe0c2', 0, 0.35), null, CORAL), M4(x, height(x, z) + 0.04, z, s, x))); };
const wood = (a, b, k) => (c, x, y, z) => c.lerpColors(A.set(a), B.set(b), 0.5 + 0.5 * sin((x * 0.3 + y) * k + 3 * noise(x * 2, z * 2)));
function barrel(o, x, z, s, lie) { const pf = [[0, 0], [0.3, 0], [0.36, 0.2], [0.4, 0.45], [0.36, 0.7], [0.3, 0.9], [0.26, 0.9], [0, 0.84]].map((p) => new T.Vector2(...p)); o.push(at(paint(new T.LatheGeometry(pf, 14), (c, px, py) => (c.set(abs(py - 0.22) < 0.05 || abs(py - 0.68) < 0.05 ? '#5b5f66' : '#a4683a')), null, WOOD), lie ? M4(x, height(x, z) + 0.36 * s, z, s, lie, 0, PI / 2) : M4(x, height(x, z) - 0.03, z, s))); }
function crate(o, x, z, s, ry) { const y = height(x, z) + s * 0.45, bx = (w, h, d, c, dx, dy, dz) => o.push(at(paint(new T.BoxGeometry(w, h, d), c, null, WOOD), M4(x, y, z, s, ry).multiply(M4(dx, dy, dz)))); bx(0.86, 0.86, 0.86, '#b77b45', 0, 0, 0); [-1, 1].forEach((i) => { bx(0.94, 0.12, 0.94, '#8c5a30', 0, i * 0.4, 0); bx(0.12, 0.8, 0.94, '#8c5a30', i * 0.41, 0, 0); }); }
function crystal(o, x, y, z, s, a, b, n = 5) { const g = paint(new T.CylinderGeometry(0.1, 0.22, 1, 6).translate(0, 0.5, 0).toNonIndexed(), ramp(a, b, 0, 1), null, [0, 1, 1.1]), t = paint(new T.ConeGeometry(0.1, 0.24, 6).translate(0, 1.12, 0).toNonIndexed(), b, null, [0, 1, 1.3]); for (let i = 0; i < n; i++) { const m = M4(x, y, z, s * (i ? rnd(0.45, 0.8) : 1), i * 1.3 + x, i ? rnd(0.35, 0.75) : 0); o.push(at(g, m), at(t, m)); } }

function ship(o, x, z) {
  const y = height(x, z), base = M4(x, y + 0.55, z, 1, 0.16, 0, 0.17), put = (g, m) => o.push(at(g, base.clone().multiply(m)));
  const hull = new T.SphereGeometry(1, 40, 20, 0, PI * 2, PI / 2, PI / 2), p = hull.attributes.position; // setengah telur terbuka di atas, haluan naik
  for (let i = 0; i < p.count; i++) { const px = p.getX(i), k = abs(px); p.setXYZ(i, px * 3.7, p.getY(i) * 1.25 + 1.15 + 0.75 * k ** 3 * (px > 0 ? 1 : 0.7), p.getZ(i) * 1.5 * (1 - 0.25 * k ** 4)); } hull.computeVertexNormals();
  put(paint(hull, (c, px, py) => { const q = py * 4.6 - abs(px / 3.7) ** 3 * 3, f = q - Math.floor(q); c.lerpColors(A.set('#5d3a22'), B.set('#a86c3e'), smooth(0, 0.22, f) * (0.75 + 0.25 * hash(Math.floor(q), Math.floor(px * 0.7)))); }, null, WOOD), M4(0, 0, 0));
  const deck = new T.CircleGeometry(1, 30).rotateX(-PI / 2); put(paint(deck, (c, px, py, pz) => c.set(Math.floor(pz * 7 + 90) % 2 ? '#8b5a34' : '#7a4c2a'), null, WOOD), M4(0, 0.72, 0, [3.2, 1, 1.32]));
  put(paint(new T.BoxGeometry(1.5, 0.85, 1.9, 6, 3, 1), wood('#6d4427', '#9c6338', 22), null, WOOD), M4(-2.4, 1.5, 0)); put(paint(new T.BoxGeometry(1.75, 0.14, 2.15), '#5d3a22'), M4(-2.4, 1.98, 0)); [-0.5, 0.5].forEach((d) => put(paint(new T.CylinderGeometry(0.2, 0.2, 0.06, 14).rotateX(PI / 2), '#ffc060', null, [0, 0, 2.6]), M4(-2.4 + d * 0.8, 1.5, 0.97)));
  put(paint(limb([[0, 0, 0], [0.05, 1.5, 0], [0.15, 3.1, 0]], 0.16, 0.11, 8), wood('#6d4427', '#9c6338', 12), null, WOOD), M4(0.5, 0.7, 0)); put(paint(limb([[-1.5, 0, 0], [0, 0.05, 0], [1.4, 0, 0]], 0.07, 0.06, 7), '#7a4c2a'), M4(0.62, 3.25, 0.05, 1, 0, 0, -0.12));
  const sail = new T.PlaneGeometry(2.5, 1.7, 16, 10), q = sail.attributes.position; for (let i = 0; i < q.count; i++) { const u = (q.getX(i) + 1.25) / 2.5, v = (0.85 - q.getY(i)) / 1.7; q.setXYZ(i, q.getX(i), v > 0.9 ? q.getY(i) + 0.5 * noise(u * 7, 3) : q.getY(i), 0.38 * sin(v * PI) * (0.6 + 0.4 * sin(u * PI))); } sail.computeVertexNormals();
  put(paint(sail, (c, px) => c.set(Math.floor((px + 1.25) * 2) % 2 ? '#fff4df' : '#ff8d6b'), (px, py) => max(0, 0.85 - py) * 0.035, [0, 0.9, 0]), M4(0.62, 2.35, 0.06, 1, 0, 0, -0.12));
  put(paint(limb([[0, 0, 0], [0.9, 0.35, 0], [1.7, 0.8, 0]], 0.12, 0.05, 7), '#7a4c2a'), M4(3.1, 1.75, 0));
}


/* ---------- Potongan baru: gurun, gunung, desa, dan laut dalam ---------- */
const SANDSTONE = [5, 0, 0], LEAFY = [4, 0.35, 0];
const stone = (k, a, b) => { const g = rockGeo(k).clone(), c = g.attributes.color, f = g.attributes.fx, n = g.attributes.normal, p = g.attributes.position, q = new T.Color(); for (let i = 0; i < c.count; i++) { q.lerpColors(A.set(a), B.set(b), smooth(-0.6, 0.9, n.getY(i) + 0.6 * sin(p.getY(i) * 9))); c.setXYZ(i, q.r, q.g, q.b); f.setX(i, 5); } return g; };
function mesa(o, r, H, k) { // bukit batu berlapis
  const g = new T.CylinderGeometry(1, 1, 1, 30, 16).translate(0, 0.5, 0), p = g.attributes.position; for (let i = 0; i < p.count; i++) { const x = p.getX(i), y = p.getY(i), z = p.getZ(i), a = atan2(z, x), band = noise(y * 7 + k, 3) * 0.22, w = r * (1.16 - 0.3 * y + band) * (0.86 + 0.34 * noise(cos(a) * 1.6 + 7 + k, sin(a) * 1.6 + 7)); p.setXYZ(i, x * w, y * H + (y > 0.99 ? 0.25 * noise(x * 3, z * 3) : 0) - 0.3, z * w); } g.computeVertexNormals();
  o.push(paint(g, (c, x, y, z, ny) => c.lerpColors(A.set('#b5512f'), B.set('#eba266'), smooth(0.25, 0.75, noise(y * 1.9 + k, 1)) * 0.8 + 0.2 * ny), null, SANDSTONE));
}
function pine(o, H, snow) {
  o.push(paint(limb([[0, -0.1, 0], [0.02, H * 0.4, 0], [0, H * 0.8, 0]], 0.17, 0.06, 7), ramp('#6b4630', '#8b6243', 0, H), null, WOOD));
  for (let i = 0; i < 5; i++) { const q = i / 5, r = mix(1.25, 0.42, q) * H / 4.4, h = H * 0.34, g = new T.ConeGeometry(1, 1, 18, 4, true).translate(0, 0.5, 0), p = g.attributes.position; for (let j = 0; j < p.count; j++) { const x = p.getX(j), y = p.getY(j), z = p.getZ(j), a = atan2(z, x), e = 1 + 0.16 * cos(a * 9 + i) * (1 - y); p.setXYZ(j, x * r * e, y * h - 0.18 * (1 - y) ** 2 * abs(cos(a * 4.5 + i)), z * r * e); } g.computeVertexNormals(); o.push(at(paint(g, (c, x, y) => c.lerpColors(A.set(snow ? '#2f7a63' : '#1f6b3f'), B.set(snow ? '#f4fbff' : '#6fbb55'), smooth(snow ? 0.05 : 0, h * (snow ? 0.5 : 0.95), y)), (x, y) => (H * 0.2 + y) * 0.006, LEAFY), M4(0, H * (0.17 + q * 0.62), 0, 1, i * 1.3))); }
}
function tree(o, s, a, b) { // pohon rindang: batang fraktal dan gugus daun
  const parts = [], leaf = leafy(leafGeo(1.5, 0.75, 0.3, 0.1, 2, true).translate(-0.72, 0, 0), CELL.cluster, (c, x, y, z) => c.lerpColors(A.set(a), B.set(b), 0.5 + 0.5 * sin(x * 3 + z * 5)), () => 0.03), m = M4(0, 0, 0, s);
  parts.push([limb([[0, -0.2, 0], [0.05, 0.7, 0], [0, 1.4, 0]], 0.34, 0.22, 8), 5]); branches(parts, V3(0, 1.35, 0), V3(0.08, 1, 0.05).normalize(), 0.95, 0.21, 3, { split: 0.5, spread: 0.75, shrink: 0.8, lift: 0.1, tip: (e, d) => { for (let i = 0; i < 4; i++) o.push(at(leaf, m.clone().multiply(M4(e.x + d.x * 0.2, e.y + 0.18 * i, e.z + d.z * 0.2, rnd(0.85, 1.25), rnd(0, 6.28), rnd(-0.5, 0.5), rnd(-0.4, 0.4))))); } });
  parts.forEach(([g]) => o.push(at(paint(g, ramp('#6b4a35', '#a5805c', 0, 2.6), null, WOOD), m)));
}
function cactus(o, H, arms) {
  const rib = (g) => { const p = g.attributes.position, n = g.attributes.normal; return paint(g, (c, x, y, z) => c.lerpColors(A.set('#2f7d3c'), B.set('#8ccc58'), 0.5 + 0.5 * sin(atan2(z, x) * 9)), null, [0, 0.35, 0]) && paint(g, (c, x, y, z, ny) => c.lerpColors(A.set('#2f7d3c'), B.set('#86c656'), 0.35 + 0.5 * hash(Math.floor((x + z) * 14), 1) * 0.6 + 0.2 * ny), null, [0, 0.35, 0]); };
  const tube = (pts, r) => { o.push(rib(limb(pts, r, r * 0.92, 14, 4))); const e = pts[pts.length - 1]; o.push(at(rib(new T.SphereGeometry(r * 0.92, 14, 9)), M4(...e))); };
  tube([[0, -0.2, 0], [0, H * 0.5, 0], [0, H, 0]], 0.36); arms.forEach(([s, y, h]) => tube([[0, y, 0], [s * 0.62, y + 0.06, 0.05], [s * 0.86, y + 0.4, 0.05], [s * 0.88, y + h, 0.05]], 0.23));
  for (let i = 0; i < 6; i++) o.push(at(paint(new T.SphereGeometry(0.12, 7, 5), '#ff5f8f', null, [0, 0.8, 0]), M4(cos(i * 1.05) * 0.14, H + 0.36, sin(i * 1.05) * 0.14, [1, 0.7, 1])));
}
function tent(o) {
  const g = new T.ConeGeometry(2.1, 2.9, 10, 8, true, 0.42, PI * 2 - 0.84).translate(0, 1.45, 0), p = g.attributes.position; for (let i = 0; i < p.count; i++) { const y = p.getY(i) / 2.9, k = 1 - 0.18 * sin(PI * y); p.setX(i, p.getX(i) * k); p.setZ(i, p.getZ(i) * k); } g.computeVertexNormals();
  o.push(paint(g, (c, x, y) => c.set(y > 0.95 && y < 1.3 ? '#d9483b' : y > 1.3 && y < 1.42 ? '#ffe3a8' : '#f7e6c4'), null, [0, 0.8, 0])); o.push(paint(limb([[0, 0, 0], [0, 1.6, 0], [0, 3.4, 0]], 0.07, 0.06, 7), '#8a5a34', null, WOOD), at(paint(new T.ConeGeometry(0.2, 0.7, 3), '#d9483b', () => 0.03), M4(0.34, 3.2, 0, 1, 0, 0, -PI / 2)));
  o.push(at(paint(new T.CircleGeometry(1, 24).rotateX(-PI / 2), (c, x, y, z) => c.set(Math.floor(sqrt(x * x + z * z) * 5) % 2 ? '#c8463c' : '#ffd9a0')), M4(0, 0.06, 1.9, [1.1, 1, 0.75])));
}
function hut(o) { // pondok pantai beratap rumbia
  o.push(at(paint(new T.BoxGeometry(2.6, 1.7, 2.1, 6, 4, 1), wood('#a9713f', '#d9a468', 20), null, WOOD), M4(0, 1.05, 0)), at(paint(new T.BoxGeometry(3, 0.2, 2.7), '#8c5a30', null, WOOD), M4(0, 0.12, 0.1)), at(paint(new T.BoxGeometry(0.72, 1.2, 0.06), '#2fb3a5'), M4(0, 0.82, 1.06)), at(paint(new T.SphereGeometry(0.05, 8, 6), '#ffd23f'), M4(0.24, 0.8, 1.11)));
  [-0.88, 0.88].forEach((x) => o.push(at(paint(new T.CircleGeometry(0.25, 18), '#ffd98a', null, [0, 0, 1.6]), M4(x, 1.12, 1.06)), at(paint(new T.TorusGeometry(0.26, 0.05, 8, 20), '#ffffff'), M4(x, 1.12, 1.06))));
  for (let i = 0; i < 3; i++) { const g = new T.ConeGeometry(2.5 - i * 0.62, 0.95, 4, 5, true).rotateY(PI / 4); g.computeVertexNormals(); o.push(at(paint(g, (c, x, y, z) => c.lerpColors(A.set('#b98a3e'), B.set('#f2d27c'), hash(Math.floor(x * 9 + z * 9), i)), null, WOOD), M4(0, 2.2 + i * 0.48, 0, [1, 1, 0.86]))); }
}
function lighthouse(o) {
  const pf = [[0, 0], [1.9, 0], [1.9, 0.5], [1.5, 0.6], ...[0, 1, 2, 3, 4].flatMap((i) => [0.001, 1.119].map((k) => { const y = 1 + i * 1.12 + k; return [1.35 - (y - 1) * 0.0714, y]; })), [1.4, 6.7], [1.4, 6.9], [0, 6.9]].map((p) => new T.Vector2(...p)); o.push(paint(new T.LatheGeometry(pf, 28), (c, x, y) => c.set(y < 0.62 ? '#8fa6ad' : y < 6.61 && Math.floor((y - 1) / 1.12) % 2 === 0 ? '#e5493d' : '#fffaf0')));
  o.push(at(paint(new T.CylinderGeometry(0.62, 0.62, 1.2, 18, 1, true), '#d8f4ff', null, [0, 0.9, 0.15]), M4(0, 7.5, 0)), at(paint(new T.ConeGeometry(1.1, 1, 20), '#c8392f'), M4(0, 8.6, 0)), at(paint(new T.SphereGeometry(0.14, 10, 8), '#ffd23f'), M4(0, 9.2, 0)), at(paint(new T.BoxGeometry(0.8, 1.35, 0.1), '#2f6f8f'), M4(0, 1.15, 1.4, 1, 0, -0.07)));
  for (let i = 0; i < 12; i++) o.push(at(paint(new T.CylinderGeometry(0.035, 0.035, 0.6, 5), '#ffffff'), M4(cos(i * PI / 6) * 1.3, 7.2, sin(i * PI / 6) * 1.3))); o.push(at(paint(new T.TorusGeometry(1.3, 0.04, 6, 32).rotateX(PI / 2), '#ffffff'), M4(0, 7.5, 0))); [2.4, 4.4].forEach((y) => o.push(at(paint(new T.CircleGeometry(0.2, 14), '#ffd98a', null, [0, 0, 1]), M4(0, y, 1.38 - y * 0.055))));
}
function cave(o) { // gua mutiara di dasar laut, mulutnya menghadap kamera
  const rocks = [0, 1, 2, 3].map(rockGeo), R = (x, y, z, s, k, ry = 0) => o.push(at(rocks[k], M4(x, y, z + 6, s, ry)));
  R(-2.7, 0.3, -4.7, [1.25, 2.6, 1.1], 0); R(2.7, 0.3, -4.7, [1.25, 2.6, 1.1], 1, 2); R(-1.5, 2.85, -4.9, [1.35, 0.95, 1], 2, 1); R(1.5, 2.9, -4.9, [1.4, 0.9, 1], 3); R(0, 3.2, -5, [1.3, 0.85, 1], 0, 3); R(-4, 0.2, -6.4, [1.3, 2.7, 1.3], 1); R(4, 0.2, -6.4, [1.3, 2.6, 1.3], 2); R(-3.8, 0.2, -8.3, [1.4, 3.1, 1.3], 3); R(3.8, 0.2, -8.3, [1.4, 3, 1.3], 0); R(-1.9, 0.3, -9.9, [1.5, 3.4, 1.1], 2); R(1.9, 0.3, -9.9, [1.5, 3.5, 1.1], 1); R(0, 0.4, -10.3, [1.5, 3.9, 1], 3);
  [[-1.5, 0.3, -8.9, 1.2, '#6d4be0', '#c9b0ff'], [1.7, 0.3, -8.8, 1.35, '#2f8fe0', '#aee9ff'], [-2.4, 0.1, -7, 0.75, '#2f8fe0', '#aee9ff'], [2.5, 0.1, -6.9, 0.8, '#d04bb8', '#ffb8ec'], [-3.9, 0, -3.2, 0.9, '#6d4be0', '#c9b0ff'], [4, 0, -3.2, 0.85, '#2f8fe0', '#aee9ff']].forEach(([x, y, z, ...c]) => crystal(o, x, y, z + 6, ...c));
  for (let i = 0; i < 17; i++) { const x = -3.4 + i * 0.42, h = abs(x) > 1.7 ? rnd(1.3, 2.3) : rnd(0.55, 1); o.push(at(leafy(card(0.95, h, 0.05, 5).translate(0, -h, 0), CELL.vine, ramp('#2f8f6a', '#a9e07a', -h, 0), (px, py) => -py * 0.05), M4(x, 3.65 - 0.05 * x * x + rnd(-0.1, 0.1), 2.38 - 0.04 * x * x - (i % 2) * 0.16, 1, rnd(-0.4, 0.4)))); }
}
function kelp(o, h, n) { const a = '#1c7f52', b = '#b7dc4e'; for (let i = 0; i < n; i++) { const t = i / n * PI * 2, H = h * rnd(0.7, 1.05), c = rnd(0.3, 0.6), g = limb([[0, 0, 0], [0.12, H * 0.35, 0], [-0.05, H * 0.7, 0], [c, H, 0]], 0.09, 0.03, 5); g.scale(1.7, 1, 0.5); o.push(at(paint(g, ramp(a, b, 0, h), (px, py) => py * 0.045, [0, 0.8, 0]), M4(cos(t) * 0.25, 0, sin(t) * 0.25, 1, t))); for (let k = 1; k < 7; k++) { const q = k / 7; o.push(at(leafy(leafGeo(0.62, 0.15, 0.4, 0.2, 3, true), CELL.leaf, ramp(a, b, -0.2, 0.7, 'r'), (px) => 0.045 * q * H + px * 0.05), M4(cos(t) * (0.25 + c * q * q), H * q, sin(t) * (0.25 - c * q * q), 1, k * 2.4 + t, 0, 0.5))); } } }
function sign(o) { o.push(paint(limb([[0, -0.1, 0], [0.02, 0.8, 0], [0, 1.7, 0]], 0.09, 0.08, 7), wood('#7a4c2a', '#a8743f', 14), null, WOOD)); [[1.35, 0.25, '#f2b84b'], [0.95, -0.3, '#4fb6d8']].forEach(([y, r, c], i) => { const s = new T.Shape(); [[-0.6, -0.17], [0.45, -0.17], [0.72, 0], [0.45, 0.17], [-0.6, 0.17]].forEach(([x, q], j) => (j ? s.lineTo(x, q) : s.moveTo(x, q))); o.push(at(paint(new T.ExtrudeGeometry(s, { depth: 0.08, bevelEnabled: false }), c, null, WOOD), M4(0, y, 0.06, i ? [-1, 1, 1] : 1, r))); }); }
function lantern(o) { o.push(paint(limb([[0, -0.1, 0], [0, 1.2, 0], [0.1, 2, 0], [0.5, 2.1, 0]], 0.08, 0.05, 7), '#7a4c2a', null, WOOD), at(paint(new T.SphereGeometry(0.17, 12, 9), '#ffc060', null, [0, 0, 2.2]), M4(0.5, 1.78, 0, [1, 1.25, 1])), at(paint(new T.ConeGeometry(0.2, 0.14, 10), '#4a3b34'), M4(0.5, 2.03, 0))); }

// d: jarak tampil; r: jari-jari halangan (0 = bisa dilewati)
export const PROTO = {
  palmA: { d: 80, r: 0.6, make: (o) => palm(o, 0, 0, 4.4, 1.2, 0.3) }, palmB: { d: 80, r: 0.55, make: (o) => palm(o, 0, 0, 3.3, 0.9, 2.5) },
  treeA: { d: 80, r: 0.7, make: (o) => tree(o, 1.25, '#3c9440', '#a6dc56') }, treeB: { d: 80, r: 0.7, make: (o) => tree(o, 1, '#d8574a', '#ffc06a') }, mangrove: { d: 70, r: 0.9, make: (o) => mangrove(o, 0, 0, 1) },
  pineA: { d: 90, r: 0.55, make: (o) => pine(o, 4.6) }, pineB: { d: 90, r: 0.5, make: (o) => pine(o, 3.4) }, pineS: { d: 90, r: 0.5, make: (o) => pine(o, 3.8, true) },
  rock0: { d: 75, r: 0.95, make: (o) => o.push(rockGeo(0)) }, rock1: { d: 75, r: 0.95, make: (o) => o.push(rockGeo(1)) }, rock2: { d: 75, r: 0.95, make: (o) => o.push(rockGeo(2)) }, rock3: { d: 75, r: 0.95, make: (o) => o.push(rockGeo(3)) },
  red0: { d: 80, r: 0.95, make: (o) => o.push(stone(0, '#a34a2c', '#e79a62')) }, red1: { d: 80, r: 0.95, make: (o) => o.push(stone(2, '#a34a2c', '#e79a62')) }, mesaA: { d: 200, r: 2.5, make: (o) => mesa(o, 2.3, 5.2, 1) }, mesaB: { d: 200, r: 1.9, make: (o) => mesa(o, 1.7, 3.6, 5) },
  arch: { d: 200, r: 0, make: (o) => { const q = []; mesa(q, 1.3, 4.6, 2); mesa(q, 1.5, 4.9, 8); o.push(at(q[0], M4(-3, 0, 0)), at(q[1], M4(3, 0, 0))); const s = stone(1, '#b5512f', '#eba266'); [[-1.9, 4.5, 1.9], [0, 5, 1.9], [1.9, 4.7, 2]].forEach(([x, y, w], i) => o.push(at(s, M4(x, y, 0, [w, 0.9, 1.3], i * PI)))); } },
  cactusA: { d: 70, r: 0.55, make: (o) => cactus(o, 2.9, [[1, 1, 1.1], [-1, 1.4, 0.9]]) }, cactusB: { d: 70, r: 0.5, make: (o) => cactus(o, 1.7, [[1, 0.7, 0.6]]) },
  dry: { d: 34, r: 0, make: (o) => grass(o, 0, 0, 1, '#b98b3e', '#f3d987', 3) }, tuft: { d: 34, r: 0, make: (o) => grass(o, 0, 0, 1, '#58ab36', '#c9ec5e', 3) }, short: { d: 26, r: 0, make: (o) => grass(o, 0, 0, 1, '#5fae38', '#a9da55', 2) }, alpine: { d: 28, r: 0, make: (o) => grass(o, 0, 0, 1, '#4f9a5a', '#bfe08a', 2) },
  fern: { d: 45, r: 0, make: (o) => plant(o, 0, 0, 1.1, 9, '#3f9f2e', '#c3ea4c') }, red: { d: 45, r: 0, make: (o) => plant(o, 0, 0, 1, 8, '#d8344a', '#ff9a76', 0.8) }, agave: { d: 45, r: 0, make: (o) => plant(o, 0, 0, 0.8, 11, '#3f8f78', '#a9e0b0', 0.95) },
  flowA: { d: 30, r: 0, make: (o) => flower(o, 0, 0, '#ffffff') }, flowB: { d: 30, r: 0, make: (o) => flower(o, 0, 0, '#ff9ec4') }, flowC: { d: 30, r: 0, make: (o) => flower(o, 0, 0, '#c9a6ff') },
  seagrass: { d: 34, r: 0, make: (o) => { const l = leafy(card(1, 1.15, 0.1, 5), CELL.sea, ramp('#178a5a', '#8fe07a', 0, 1.1), (x, y) => y * 0.1); for (let i = 0; i < 3; i++) o.push(at(l, M4(rnd(-0.1, 0.1), -0.12, rnd(-0.1, 0.1), rnd(0.85, 1.1), i * 1.05))); } },
  kelpA: { d: 50, r: 0.45, make: (o) => kelp(o, 5, 5) }, kelpB: { d: 50, r: 0.45, make: (o) => kelp(o, 3.2, 5) },
  corA: { d: 50, r: 0.7, make: (o) => branchCoral(o, 0, 0, 1.2, '#d9434a', '#ff8f7a', 0.4, 0.12) }, corB: { d: 50, r: 0.7, make: (o) => branchCoral(o, 0, 0, 1.1, '#8a58d6', '#d9b6ff', 1.4, 0.35) }, corC: { d: 50, r: 0.7, make: (o) => branchCoral(o, 0, 0, 1, '#e0527f', '#ffa3bd', 2.2, 0.12) },
  tube: { d: 50, r: 0.6, make: (o) => { tubeCoral(o, 0, 0, 1, '#e08a1e', '#ffd05a'); } }, tubeB: { d: 50, r: 0.6, make: (o) => { tubeCoral(o, 0, 0, 1, '#c94fb0', '#ffa8e2'); } }, table: { d: 50, r: 0.8, make: (o) => tableCoral(o, 0, 0, 1, '#1f9c97', '#7fe6d0') }, brain: { d: 50, r: 0.7, make: (o) => brainCoral(o, 0, 0, 0.8, '#c77a1d', '#ffd98a') },
  fanA: { d: 50, r: 0, make: (o) => seaFan(o, 0, 0, 1.1, '#b8327a', '#ff8fc0', 0.2) }, fanB: { d: 50, r: 0, make: (o) => seaFan(o, 0, 0, 1.1, '#5b45d8', '#8fe6ff', -0.2, 0.4) }, fanC: { d: 50, r: 0, make: (o) => seaFan(o, 0, 0, 1, '#c9561c', '#ffb85a', 0) },
  crysA: { d: 60, r: 0.5, make: (o) => crystal(o, 0, -0.1, 0, 1.2, '#6d4be0', '#c9b0ff') }, crysB: { d: 60, r: 0.5, make: (o) => crystal(o, 0, -0.1, 0, 1.2, '#2f8fe0', '#aee9ff') },
  star: { d: 28, r: 0, make: (o) => starfish(o, 0, 0, '#ff7d4d', 0.36) }, barrel: { d: 45, r: 0.5, make: (o) => barrel(o, 0, 0, 1.05) }, crate: { d: 45, r: 0.6, make: (o) => crate(o, 0, 0, 1, 0.4) },
  ship: { d: 70, r: 0, make: (o) => ship(o, 0, 0) }, tent: { d: 90, r: 2, make: tent }, hut: { d: 90, r: 1.7, make: hut }, tower: { d: 260, r: 1.9, make: lighthouse }, cave: { d: 60, r: 0, make: cave }, sign: { d: 45, r: 0.25, make: sign }, lantern: { d: 45, r: 0.2, make: lantern },
};
// setiap potongan menjadi paling banyak dua geometri: padat dan berdaun
export function buildProto(name) {
  seed = 7; const o = []; PROTO[name].make(o); const part = (cut) => { const l = o.filter((g) => !!g.userData.cut === cut); if (!l.length) return null; const g = mergeGeometries(l), p = g.attributes.position, n = g.attributes.normal, f = g.attributes.fx; for (let i = 0; i < p.count; i++) f.setW(i, mix(cut ? 0.72 : 0.6, 1, smooth(-0.1, cut ? 0.5 : 0.8, p.getY(i))) * (n.getY(i) < -0.2 ? 0.78 : 1)); return g; }; return [part(false), part(true)];
}
export { M4, rockGeo, paint };
/* ---------- Model misi baru ---------- */
export function jarModel() { const pf = [[0, 0], [0.2, 0], [0.34, 0.2], [0.38, 0.42], [0.28, 0.68], [0.15, 0.78], [0.15, 0.88], [0.22, 0.94], [0.14, 0.94], [0, 0.9]].map((p) => new T.Vector2(...p)); const m = new T.Mesh(paint(new T.LatheGeometry(pf, 24).translate(0, -0.45, 0), (c, x, y) => c.set(y > -0.1 && y < 0.02 ? '#35c9e0' : y > 0.36 ? '#7a3f22' : '#d9793f')), new T.MeshPhongMaterial({ vertexColors: true, shininess: 40, specular: '#664433', side: T.DoubleSide })); m.castShadow = true; return m; }
export function bloomModel() { const o = []; for (let k = 0; k < 2; k++) for (let i = 0; i < 6; i++) o.push(at(paint(new T.SphereGeometry(0.24, 12, 8), (c, x) => c.lerpColors(A.set(k ? '#ffb3e0' : '#c05be0'), B.set('#ffffff'), smooth(0.1, -0.24, x) * 0.6), null, [0, 1, 0.25]), M4(cos(i * 1.047 + k * 0.5) * (0.34 - k * 0.12), k * 0.08, sin(i * 1.047 + k * 0.5) * (0.34 - k * 0.12), [1, 0.36, 0.62], -(i * 1.047 + k * 0.5), 0, 0.5))); o.push(at(paint(new T.SphereGeometry(0.15, 14, 10), '#ffd23f', null, [0, 0, 0.6]), M4(0, 0.16, 0))); const m = new T.Mesh(mergeGeometries(o), new T.MeshPhongMaterial({ vertexColors: true, shininess: 30, emissive: '#3a1030' })); m.rotation.x = 0.9; m.castShadow = true; const g = new T.Group(); g.add(m); return g; }
export function starModel(color) { const o = []; starfish(o, 0, 0, color, 0.55); const m = new T.Mesh(o[0], new T.MeshPhongMaterial({ vertexColors: true, shininess: 40, emissive: '#402010' })); m.rotation.x = PI / 2 - 0.2; m.castShadow = true; const g = new T.Group(); g.add(m); return g; }
// tugu dengan tiga kunci; menghadap kamera
export function gateModel(color) { const g = new T.Group(), s = new T.Shape(); s.moveTo(-1.25, 0); s.lineTo(-1.25, 1.1); s.quadraticCurveTo(-1.25, 1.75, -0.6, 1.8); s.lineTo(0.6, 1.8); s.quadraticCurveTo(1.25, 1.75, 1.25, 1.1); s.lineTo(1.25, 0); const m = new T.Mesh(new T.ExtrudeGeometry(s, { depth: 0.5, bevelSize: 0.08, bevelThickness: 0.08, bevelSegments: 3 }), plain('#e8dcc4', { shininess: 12 })), locks = []; m.position.z = -0.25; m.castShadow = m.receiveShadow = true; g.add(m); for (let i = 0; i < 3; i++) { const r = new T.Mesh(new T.TorusGeometry(0.25, 0.06, 10, 26), GOLD()), q = new T.Mesh(new T.CylinderGeometry(0.2, 0.2, 0.1, 24).rotateX(PI / 2), new T.MeshPhongMaterial({ color: '#39406f', shininess: 80 })); r.position.set((i - 1) * 0.74, 0.95, 0.36); q.position.copy(r.position); g.add(r, q); locks.push(q); } return { g, locks, color }; }
export function helmetModel(R, y) { const g = new T.Group(), glass = new T.Mesh(new T.SphereGeometry(R + 0.17, 32, 24), new T.ShaderMaterial({ transparent: true, depthWrite: false, vertexShader: 'varying vec3 n,v;void main(){vec4 p=modelViewMatrix*vec4(position,1.);n=normalize(normalMatrix*normal);v=normalize(-p.xyz);gl_Position=projectionMatrix*p;}', fragmentShader: 'varying vec3 n,v;void main(){float f=pow(1.-abs(dot(normalize(n),normalize(v))),2.2),s=smoothstep(.93,.99,dot(reflect(-v,n),normalize(vec3(-.45,.75,.5))));gl_FragColor=vec4(mix(vec3(.62,.9,1.),vec3(1.),s),.08+.6*f+.85*s);\n#include <colorspace_fragment>\n}' })), ring = new T.Mesh(new T.TorusGeometry(R * 0.72, 0.09, 12, 36).rotateX(PI / 2), GOLD()); glass.position.y = y; glass.renderOrder = 5; ring.position.y = y - R * 0.86; g.add(glass, ring); [-1, 1].forEach((s) => { const t = new T.Mesh(new T.CapsuleGeometry(0.13, 0.4, 6, 14), plain('#ffb02e')); t.position.set(s * 0.16, y - R - 0.12, -0.42); t.castShadow = true; g.add(t); }); return g; }

export const dispose = (G) => { G.removeFromParent(); G.traverse((o) => { if (o.geometry) o.geometry.dispose(); if (o.userData.free) o.userData.free.dispose(); [].concat(o.material || []).forEach((m) => { if (m.map && !m.userData.keep) m.map.dispose(); m.dispose(); }); }); };

/* ---------- Kerang ---------- */
export function shellGeo(color) {
  const half = (sgn) => {
    const p = [], ix = [], U = 42, V = 6; // kipas bergerigi
    for (let j = 0; j <= V; j++) for (let i = 0; i <= U; i++) {
      const t = j / V, a = mix(-1.25, 1.25, i / U), rg = cos(i / U * PI * 2 * 7), r = t * (0.62 + 0.03 * rg * t) * (1 - 0.08 * (a / 1.25) ** 2);
      p.push(sin(a) * r, cos(a) * r - 0.25, sgn * (0.2 * sin(PI * min(1, t * 0.93 + 0.07)) * (1 - 0.55 * (a / 1.25) ** 2) + 0.022 * rg * sin(PI * t)));
      if (j < V && i < U) { const k = j * (U + 1) + i, n = k + U + 1; sgn > 0 ? ix.push(k, k + 1, n, n, k + 1, n + 1) : ix.push(k, n, k + 1, n, n + 1, k + 1); }
    }
    const g = new T.BufferGeometry(); g.setAttribute('position', new T.Float32BufferAttribute(p, 3)); g.setIndex(ix); g.computeVertexNormals();
    return paint(g, (c, x, y) => { const r = Math.hypot(x, y + 0.25); c.lerpColors(A.set(color), B.set('#fff6ea'), 0.5 + 0.42 * sin(r * 22) * smooth(0.1, 0.3, r) - 0.15); });
  };
  const ear = (s) => at(paint(new T.SphereGeometry(0.12, 9, 7), color), M4(s * 0.13, -0.24, 0, [1.1, 0.6, 0.55]));
  return mergeGeometries([half(1), half(-1), ear(1), ear(-1)]);
}

export function fishGeo(color) {
  const body = paint(new T.SphereGeometry(0.3, 14, 10), (c, x, y, z) => c.set(abs(z - 0.12) < 0.07 ? '#ffffff' : color)), tail = paint(new T.ConeGeometry(0.2, 0.3, 8), color);
  return mergeGeometries([at(body, M4(0, 0, 0, [0.5, 0.75, 1.25])), at(tail, M4(0, 0, -0.44, [0.35, 1, 1], 0, PI / 2))]);
}

/* ---------- Benda misi ---------- */
const plain = (color, more) => sss(new T.MeshPhongMaterial({ color, shininess: 50, specular: '#555555', ...more }), 0.5);
export function clamModel(pearl) { // kerang raksasa: dua belahan, tutupnya membuka
  const g = new T.Group(), lid = new T.Group(), col = pearl ? '#ff9ec0' : '#8f7bff', halfG = (sgn) => { const q = new T.SphereGeometry(1, 40, 10, 0, PI * 2, 0, PI / 2), p = q.attributes.position; for (let i = 0; i < p.count; i++) { const t = atan2(p.getZ(i), p.getX(i)), w = 1 + 0.07 * cos(t * 12); p.setXYZ(i, p.getX(i) * w * 1.15, p.getY(i) * 0.46 * sgn, p.getZ(i) * w * 0.85); } if (sgn < 0) q.index.array.reverse(); q.computeVertexNormals(); return paint(q, (c, x, y, z) => c.lerpColors(A.set(col), B.set('#fff1e6'), 0.25 + 0.5 * (0.5 + 0.5 * cos(atan2(z, x) * 12)))); };
  const m = new T.MeshPhongMaterial({ vertexColors: true, side: T.DoubleSide, shininess: 50, specular: '#555555' }); const base = new T.Mesh(halfG(-1), m), top = new T.Mesh(halfG(1), m); base.position.y = 0.44; top.position.z = 0.8; lid.position.set(0, 0.46, -0.8); lid.add(top); g.add(base, lid);
  const flesh = new T.Mesh(new T.SphereGeometry(1, 24, 12), plain('#ffd9e2')); flesh.scale.set(0.98, 0.1, 0.7); flesh.position.y = 0.42; g.add(flesh);
  const gem = pearl ? new T.Mesh(new T.SphereGeometry(0.3, 28, 20), new T.MeshPhongMaterial({ color: '#fff8f2', emissive: '#ffd9f0', emissiveIntensity: 0.9, shininess: 120, specular: '#ffffff' })) : new T.Mesh(new T.CylinderGeometry(0.11, 0.11, 0.7, 14).rotateZ(PI / 2), plain('#ffe9b5')); gem.position.set(0, 0.68, 0.05); g.add(gem);
  g.traverse((o) => { if (o.isMesh) o.castShadow = true; }); return { g, lid, gem };
}
const GOLD = () => plain('#ffc531', { emissive: '#ff9a10', emissiveIntensity: 0.42, shininess: 90, specular: '#fff0b0' });
export function keyPart(i) { // gagang, batang, gigi
  const m = GOLD(), g = new T.Group(), add = (q, x, y, z = 0) => { const o = new T.Mesh(q, m); o.position.set(x, y, z); o.castShadow = true; g.add(o); };
  if (i === 0) { add(new T.TorusGeometry(0.3, 0.1, 12, 26), 0, 0.08); add(new T.CylinderGeometry(0.09, 0.09, 0.22, 12), 0, -0.36); } else if (i === 1) { add(new T.CylinderGeometry(0.1, 0.1, 0.85, 14), 0, 0); add(new T.TorusGeometry(0.12, 0.05, 8, 16).rotateX(PI / 2), 0, 0.28); } else { add(new T.CylinderGeometry(0.1, 0.1, 0.6, 14), 0, 0.05); add(new T.BoxGeometry(0.36, 0.14, 0.13), 0.2, -0.05); add(new T.BoxGeometry(0.28, 0.14, 0.13), 0.17, -0.24); }
  g.rotation.z = -0.35; return g;
}
export function boatModel() {
  const o = [], hull = new T.SphereGeometry(1, 26, 12, 0, PI * 2, PI / 2, PI / 2), p = hull.attributes.position; for (let i = 0; i < p.count; i++) p.setXYZ(i, p.getX(i) * 1.5, p.getY(i) * 0.62 + 0.42 + 0.22 * abs(p.getX(i)) ** 3, p.getZ(i) * 0.72); hull.computeVertexNormals();
  o.push(paint(hull, (c, x, y) => c.set(y > 0.3 ? '#ffffff' : y > 0.12 ? '#ff7d5a' : '#b0673a')), at(paint(new T.CircleGeometry(1, 24).rotateX(-PI / 2), '#c98a52'), M4(0, 0.2, 0, [1.3, 1, 0.62])), at(paint(new T.CylinderGeometry(0.06, 0.07, 2.5, 9), '#8a5a34'), M4(0.1, 1.45, 0)));
  const s = new T.BufferGeometry(); s.setAttribute('position', new T.Float32BufferAttribute([0.16, 2.6, 0, 0.16, 0.75, 0, 1.35, 0.85, 0.12, 0.02, 2.4, 0, -0.85, 0.85, 0.12, 0.02, 0.8, 0], 3)); s.computeVertexNormals(); o.push(paint(s, '#fff6e0'), at(paint(new T.ConeGeometry(0.12, 0.42, 4), '#35c9b0'), M4(0.28, 2.75, 0, 1, 0, 0, -PI / 2)));
  const m = new T.Mesh(mergeGeometries(o), new T.MeshLambertMaterial({ vertexColors: true, side: T.DoubleSide })); m.castShadow = true; return m;
}
export function doorModel() { // pintu gua: dua lubang kunci yang menyala bila sudah terbuka
  const g = new T.Group(), d = new T.Mesh(new T.BoxGeometry(3.3, 3.3, 0.4), plain('#7c86c8', { shininess: 10 })), b = new T.Mesh(new T.TorusGeometry(0.95, 0.09, 10, 36), GOLD()); d.position.y = 1.5; b.position.set(0, 1.7, 0.22); d.castShadow = true; g.add(d, b);
  const locks = [-1, 1].map((s) => { const m = plain('#39406f', { emissive: '#000000' }), k = new T.Mesh(new T.SphereGeometry(0.3, 20, 14), m); k.scale.z = 0.45; k.position.set(s * 0.45, 1.7, 0.24); g.add(k); return m; }); return { g, locks };
}
