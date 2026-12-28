// Dunia Metiq: satu daratan luas dan dasar lautnya. Pulau Lumo di tengah, Gurun Tito di timur, Gunung Nahla di utara,
// Laut Dalam Meti di selatan. Tinggi tanah dihitung sekali ke kisi 0,5 satuan; semua benda dipasang dari props.js.
import { mix, smooth, noise, PROTO } from './props.js';
export { mix, smooth };
const { sin, cos, PI, sqrt, hypot, min, max, abs, floor, exp, log } = Math;
export const HALF = 80, STEP = 0.5, N = HALF * 2 / STEP + 1, WATER = -0.12, BODY = 0.62;
export const REGION = { lumo: 'isle', tito: 'desert', nahla: 'mount', meti: 'sea' }, OWNER = { isle: 'lumo', desert: 'tito', mount: 'nahla', sea: 'meti' }, REGIONS = ['isle', 'desert', 'mount', 'sea'];

let seed = 11; const rnd = (a = 0, b = 1) => { seed = (seed * 16807) % 2147483647; return a + (b - a) * (seed / 2147483647); };
const PEAK = [-6, -52], DES = [46, -9], OASIS = [55, -17], LAKE = [-31, -30];
const BLOB = [[0, 0, 24], [46, -9, 28], [-6, -48, 29], [-27, 11, 13], [24, -28, 17], [-25, -24, 15], [30, 8, 13]];
// jarak ke pantai: positif di darat, negatif di laut
function shore(x, z) { let s = 0; for (const [a, b, r] of BLOB) s += exp((r - hypot(x - a, z - b)) / 4); return 4 * log(s) + (noise(x * 0.09 + 5, z * 0.09 + 5) - 0.5) * 6 + (noise(x * 0.31, z * 0.31) - 0.5) * 1.6; }
const desertAt = (x, z) => smooth(1.1, 0.86, hypot(x - DES[0], z - DES[1]) / 28 + (noise(x * 0.12, z * 0.12 + 9) - 0.5) * 0.25);
const mountAt = (x, z) => smooth(36, 10, hypot(x - PEAK[0], (z - PEAK[1]) * 1.05) + (noise(x * 0.1 + 3, z * 0.1) - 0.5) * 7);
function raw(x, z) {
  const s = shore(x, z), land = smooth(-1.5, 7, s), sea = smooth(1, -21, s), D = desertAt(x, z), M = mountAt(x, z);
  let h = mix(-0.32, 0.72, land) - 9 * sea + (noise(x * 0.13 + 30, z * 0.13) - 0.5) * 2.2 * smooth(-6, -20, s);
  h += (noise(x * 0.16, z * 0.16) - 0.4) * 1.1 * smooth(3, 10, s) * (1 - D) * (1 - M);
  const dune = 1 - abs(noise(x * 0.085 + z * 0.05 + 40, z * 0.13 - x * 0.03) * 2 - 1); h += D * smooth(3, 12, s) * (dune ** 1.6 * 3.1 - 0.3);
  if (M > 0) { const t = M * 5, f = floor(t), st = (f + smooth(0.25, 0.95, t - f)) / 5; h += mix(M, st, 0.55) * 14.5 * smooth(1, 9, s) + (noise(x * 0.3, z * 0.3 + 60) - 0.5) * 1.3 * M * (1 - smooth(0.9, 1, M)); }
  for (const [[a, b], r, dep] of [[OASIS, 5.2, 1.5], [LAKE, 7, 1.7]]) { const d = hypot(x - a, (z - b) * 1.25); if (d < r + 5) h = mix(h, d < r ? -0.25 - dep * smooth(r, r * 0.4, d) : 0.42, smooth(r + 5, r + 0.6, d)); }
  return h;
}

/* ---------- Tempat penting. Setiap titik digeser ke tanah terdekat yang bisa dilewati. ---------- */
export const SPOT = {
  start: [0, 6], npc: { lumo: [6, 11], tito: [36, -4], nahla: [-11, -25], meti: [-2, 45] },
  things: { lumo: [[-13, 15], [18, 9], [-4, 19]], tito: [[45, 6], [62, -3], [41, -23]], nahla: [[-23, -37], [7, -39], [-15, -44]], meti: [[-19, 44], [12, 40], [6, 61]] },
  gate: { lumo: [-26, 16.5], tito: [52, -9], nahla: [-6, -49.5], meti: [20, 57] }, mark: { lumo: [-29, 10], tito: [55, -22.6], nahla: [-6, -54], meti: [20, 49] },
};
const FLAT = [[...SPOT.start, 3], ...['lumo', 'tito', 'nahla', 'meti'].flatMap((w) => [[...SPOT.npc[w], 3], [...SPOT.gate[w], 3.2], ...SPOT.things[w].map((p) => [...p, 1.8])]), [...SPOT.mark.lumo, 3.4], [20, 47, 8], [-27, 53, 6], [33, -9, 3], [2, 14.5, 3]];
const PATH = [[[0, 6], [6, 11]], [[0, 6], [12, 2], [24, -2], [36, -4]], [[36, -4], [45, -6], [52, -9]], [[0, 6], [-4, -8], [-9, -17], [-11, -25]], [[-11, -25], [-17, -33], [-8, -38], [-12, -44], [-6, -49.5]], [[0, 6], [-13, 11], [-26, 16.5]], [[6, 11], [3, 19]]];
const segD = (x, z, a, b) => { const dx = b[0] - a[0], dz = b[1] - a[1], t = min(1, max(0, ((x - a[0]) * dx + (z - a[1]) * dz) / (dx * dx + dz * dz))); return hypot(x - a[0] - dx * t, z - a[1] - dz * t); };
const pathD = (x, z) => { let d = 99; const wx = x + sin(z * 0.45) * 0.7, wz = z + sin(x * 0.4) * 0.7; for (const p of PATH) for (let i = 1; i < p.length; i++) d = min(d, segD(wx, wz, p[i - 1], p[i])); return d; };

let W = null;
const idx = (x) => (x + HALF) / STEP;
export function height(x, z) { const u = min(N - 1.001, max(0, idx(x))), v = min(N - 1.001, max(0, idx(z))), i = floor(u), j = floor(v), a = u - i, b = v - j, H = W.H, k = j * N + i; return a + b <= 1 ? H[k] + (H[k + 1] - H[k]) * a + (H[k + N] - H[k]) * b : H[k + N + 1] + (H[k + N] - H[k + N + 1]) * (1 - a) + (H[k + 1] - H[k + N + 1]) * (1 - b); }
const open = (x, z) => abs(x) < 77 && z > -76 && (height(x, z) > -0.42 ? z < 75 && !(z < 12 && height(x, z) < -0.3) : z > 14 && z < 72 && abs(x) < 50);
export function regionAt(x, z) { return height(x, z) < -1.1 && z > 14 ? 'sea' : desertAt(x, z) > 0.5 ? 'desert' : z < -20 ? 'mount' : 'isle'; }

export function makeWorld() {
  if (W) return W; const H = new Float32Array(N * N); W = { H }; seed = 11;
  for (let j = 0; j < N; j++) for (let i = 0; i < N; i++) H[j * N + i] = raw(i * STEP - HALF, j * STEP - HALF);
  const pads = FLAT.map(([x, z, r]) => [x, z, r, height(x, z)]); for (const [x, z, r, h] of pads) { const R = r * 1.9; for (let j = max(0, floor(idx(z - R))); j <= min(N - 1, idx(z + R)); j++) for (let i = max(0, floor(idx(x - R))); i <= min(N - 1, idx(x + R)); i++) { const d = hypot(i * STEP - HALF - x, j * STEP - HALF - z), k = j * N + i; H[k] = mix(H[k], h, smooth(R, r, d)); } }
  // benda: [nama, x, z, y, skala, putar, terang]
  const items = [], blocks = [], keep = [...FLAT.map(([x, z, r]) => [x, z, r * 0.95])], buckets = new Map(), bk = (x, z) => floor(x / 3) * 1000 + floor(z / 3);
  const put = (n, x, z, s = 1, ry = rnd(0, 6.28), o = {}) => { const y = height(x, z) + (o.y || 0), k = Array.isArray(s) ? max(s[0], s[2]) : s; items.push({ n, x, y, z, s, ry, t: o.t || rnd(0.86, 1.1) }); const r = (o.r === undefined ? PROTO[n].r * k : o.r); if (r) blocks.push([x, z, r]); const b = bk(x, z); buckets.set(b, [...(buckets.get(b) || []), [x, z, max(r, 0.25)]]); };
  const crowd = (x, z, r) => { for (let a = -1; a < 2; a++) for (let b = -1; b < 2; b++) for (const q of buckets.get(bk(x + a * 3, z + b * 3)) || []) if (hypot(q[0] - x, q[1] - z) < q[2] + r) return true; return false; };
  const kept = (x, z, r) => keep.some((q) => hypot(q[0] - x, q[1] - z) < q[2] + r);
  const FRONT = [...Object.values(SPOT.npc), ...Object.values(SPOT.gate), ...Object.values(SPOT.things).flat()], TALL = /^(palm|tree|pine|mangrove|kelp|cactusA|mesa)/, hides = (n, x, z) => TALL.test(n) && FRONT.some((p) => z > p[1] && z < p[1] + 6.5 && abs(x - p[0]) < 2.6); // benda tinggi tidak menutupi teman dan benda misi dari kamera
  // sebar(n, daftar, kotak, syarat, skala, jarak bebas)
  const strew = (n, names, [x0, x1, z0, z1], ok, s0, s1, gap = 0.6, solid = true) => { for (let i = 0, g = 0; i < n && g < n * 12; g++) { const x = rnd(x0, x1), z = rnd(z0, z1); if (!ok(x, z, height(x, z)) || (solid && (kept(x, z, gap) || pathD(x, z) < 1.2 + gap)) || (solid && crowd(x, z, gap))) continue; const nm = names[floor(rnd(0, names.length))]; if (hides(nm, x, z)) continue; i++; put(nm, x, z, rnd(s0, s1)); } };
  const D = desertAt, M = mountAt, green = (x, z, h) => h > 0.35 && D(x, z) < 0.25, ISLE = [-42, 34, -22, 26], DS = [18, 76, -40, 22], MT = [-40, 26, -78, -16], SEA = [-52, 52, 20, 74], deep = (x, z, h) => h < -2;

  // tengara
  put('tower', ...SPOT.mark.lumo, 1, 0); put('hut', -7, 7.5, 1, 0.25); put('sign', 2.6, 3.4, 1, 0.1); put('sign', 30, -5.2, 1, 0.1); put('sign', -8, -22.5, 1, -0.2); put('lantern', -3.6, 9.6); put('lantern', 9, 13.2, 1, 2.4); put('barrel', -9.6, 8.8); put('crate', -9.4, 10.2);
  put('tent', 33, -9.5, 1.15, 0.25); put('crate', 36.2, -9.5); put('barrel', 30.2, -8.6, 0.9); put('lantern', 36.6, -7.4); put('arch', 58, -31, 1.25, 0.2, { y: -0.2 }); [[-3.75, 1.9], [3.75, 2.1]].forEach(([d, r]) => blocks.push([58 + d * cos(0.2), -31 - d * sin(0.2), r]));
  [[70, -20, 1.5, 'mesaA'], [66, -33, 1.3, 'mesaB'], [72, -4, 1.2, 'mesaB'], [47, -33, 1.25, 'mesaA'], [70, 8, 1, 'mesaB'], [30, -21, 1, 'mesaB']].forEach(([x, z, s, n]) => put(n, x, z, s));
  [[0, 0, 1.5, 1.7], [-2.3, 0.6, 1.2, 1.1], [2.2, 0.5, 1.3, 1.2]].forEach(([dx, dz, s, y], i) => put('red' + (i % 2), SPOT.mark.tito[0] + dx, SPOT.mark.tito[1] + dz, [s, y, s * 0.9])); // batu mata air
  for (let i = 0; i < 9; i++) { const a = i / 9 * 6.28 + 0.4; if (sin(a) > 0.75) continue; put(i % 3 ? 'palmA' : 'palmB', OASIS[0] + cos(a) * rnd(7, 8.4), OASIS[1] + sin(a) * rnd(5.8, 6.8), rnd(0.8, 1.05)); } for (let i = 0; i < 16; i++) { const a = i * 0.39; put(i % 3 ? 'fern' : 'red', OASIS[0] + cos(a) * 6.2, OASIS[1] + sin(a) * 5, rnd(0.5, 0.85)); }
  put('cave', ...[SPOT.mark.meti[0], SPOT.mark.meti[1] - 1.5], 1, 0); const C = [SPOT.mark.meti[0], SPOT.mark.meti[1] - 7.5 + 6]; [[-2.7, -4.6, 1.25], [2.7, -4.6, 1.25], [-3.8, -6.3, 1.2], [3.8, -6.3, 1.2], [-3.7, -8.1, 1.3], [3.7, -8.1, 1.3], [-1.9, -9.6, 1.2], [1.9, -9.6, 1.2], [0, -8.6, 1.3]].forEach(([x, z, r]) => blocks.push([C[0] + x, C[1] + 6 + z, r]));
  put('ship', -27, 51, 1.5, 0.35); for (let i = -2; i <= 2; i++) blocks.push([-27 + i * 2.1, 51 - i * 0.75, 2.2]); put('barrel', -21, 54.5, 1.1); put('crate', -22.6, 56, 1.1); put('crate', -31, 56.5, 0.9);
  // pulau
  strew(34, ['palmA', 'palmB'], ISLE, (x, z, h) => green(x, z, h) && z > 2, 0.8, 1.1, 1.4); strew(34, ['treeA', 'treeA', 'treeB'], ISLE, (x, z, h) => green(x, z, h) && z < 6 && hypot(x, z - 4) > 7, 0.8, 1.25, 1.6); strew(9, ['mangrove'], [-42, 24, 8, 32], (x, z, h) => h < 0.15 && h > -0.4, 0.8, 1.1, 1.2);
  strew(30, ['rock0', 'rock1', 'rock2', 'rock3'], ISLE, (x, z, h) => h > 0, 0.5, 1.2, 0.8); strew(46, ['fern', 'red', 'fern'], ISLE, green, 0.6, 1.1, 0.4); strew(80, ['flowA', 'flowB', 'flowC'], ISLE, green, 0.9, 1.3, 0.1);
  strew(16, ['star'], [-42, 40, 8, 30], (x, z, h) => h > -0.3 && h < 0.3, 0.8, 1.2, 0.2, false); strew(520, ['tuft'], ISLE, green, 0.5, 0.85, 0, false); strew(2300, ['short'], ISLE, (x, z, h) => green(x, z, h) && noise(x * 0.5, z * 0.5) > 0.34 && pathD(x, z) > 1.1, 0.25, 0.45, 0, false);
  // gurun
  strew(40, ['cactusA', 'cactusB', 'cactusB'], DS, (x, z, h) => D(x, z) > 0.6 && h > 0.6, 0.8, 1.25, 1.4); strew(34, ['red0', 'red1'], DS, (x, z, h) => D(x, z) > 0.5 && h > 0.3, 0.5, 1.7, 1); strew(260, ['dry', 'dry', 'agave'], DS, (x, z, h) => D(x, z) > 0.45 && h > 0.3, 0.5, 0.95, 0, false);
  // gunung
  strew(120, ['pineA', 'pineB', 'pineA'], MT, (x, z, h) => h > 0.7 && h < 9 && D(x, z) < 0.1, 0.8, 1.3, 1.2); strew(34, ['pineS'], MT, (x, z, h) => h >= 8 && h < 13.4, 0.7, 1.1, 1.2); strew(70, ['rock0', 'rock1', 'rock2', 'rock3'], MT, (x, z, h) => h > 0.5, 0.6, 1.9, 0.9); strew(60, ['flowA', 'flowB', 'flowC'], MT, (x, z, h) => h > 0.6 && h < 8, 0.9, 1.4, 0.1); strew(1300, ['alpine'], MT, (x, z, h) => h > 0.5 && h < 8.6 && pathD(x, z) > 1.1, 0.35, 0.8, 0, false);
  // dasar laut
  strew(44, ['kelpA', 'kelpB', 'kelpA'], SEA, (x, z, h) => h < -5 && noise(x * 0.09 + 2, z * 0.09) > 0.42, 0.8, 1.25, 1.3); strew(100, ['corA', 'corB', 'corC', 'tube', 'tubeB', 'table', 'brain'], SEA, (x, z, h) => deep(x, z, h), 0.7, 1.5, 0.8); strew(70, ['fanA', 'fanB', 'fanC'], SEA, deep, 0.7, 1.4, 0.4); strew(22, ['crysA', 'crysB'], SEA, (x, z, h) => h < -7, 0.6, 1.3, 1); strew(60, ['rock0', 'rock1', 'rock2', 'rock3'], SEA, deep, 0.6, 2.1, 1); strew(420, ['seagrass'], SEA, (x, z, h) => h < -0.8 && noise(x * 0.12, z * 0.12 + 7) > 0.45, 0.7, 1.3, 0, false); strew(26, ['star'], SEA, deep, 0.9, 1.6, 0.2, false);
  for (let i = 0; i < 60; i++) { const a = i / 59, x = mix(-53, 53, a), z = 74 - 1.5 * abs(sin(i * 2.1)); put('rock' + i % 4, x, z, [rnd(2, 3), rnd(2.2, 4.4), rnd(1.8, 2.6)], undefined, { r: 0 }); } for (let i = 0; i < 22; i++) [-52.5, 52.5].forEach((x) => { const z = 30 + i * 2; if (height(x, z) < -1) put('rock' + i % 4, x, z, [rnd(1.8, 2.6), rnd(2.2, 4), rnd(2, 3)], undefined, { r: 0 }); }); // tepi dunia bawah laut
  Object.assign(W, { items, blocks, walk: new Uint8Array(N * N) }); regrid([]);
  // titik misi harus bisa dicapai: cari sel terdekat yang bebas
  const near = (p) => { let best = p, bd = 1e9; for (let j = -12; j <= 12; j++) for (let i = -12; i <= 12; i++) { const x = Math.round(p[0] * 2) / 2 + i * STEP, z = Math.round(p[1] * 2) / 2 + j * STEP, d = hypot(x - p[0], z - p[1]); if (d < bd && isFree(x, z)) { bd = d; best = [x, z]; } } return best; };
  SPOT.start = near(SPOT.start); for (const w in SPOT.npc) { SPOT.npc[w] = near(SPOT.npc[w]); SPOT.things[w] = SPOT.things[w].map(near); SPOT.gate[w] = near(SPOT.gate[w]); } return W;
}
// sel yang bisa dilewati; extra = halangan sementara (tokoh, tugu)
export function regrid(extra) {
  const g = W.walk; for (let j = 0; j < N; j++) for (let i = 0; i < N; i++) g[j * N + i] = open(i * STEP - HALF, j * STEP - HALF) ? 1 : 0; W.near = new Map();
  for (const b of [...W.blocks, ...extra]) { const [x, z, r] = b, R = r + BODY + 0.04; for (let j = max(0, Math.ceil(idx(z - R))); j <= min(N - 1, idx(z + R)); j++) for (let i = max(0, Math.ceil(idx(x - R))); i <= min(N - 1, idx(x + R)); i++) if (hypot(i * STEP - HALF - x, j * STEP - HALF - z) < R) g[j * N + i] = 0; for (let a = floor((x - R) / 4); a <= floor((x + R) / 4); a++) for (let c = floor((z - R) / 4); c <= floor((z + R) / 4); c++) { const k = a * 1000 + c; if (!W.near.has(k)) W.near.set(k, []); W.near.get(k).push(b); } }
}
export const isFree = (x, z) => { const i = Math.round(idx(x)), j = Math.round(idx(z)); return i >= 0 && j >= 0 && i < N && j < N && W.walk[j * N + i] === 1; };
export const blocksNear = (x, z) => W.near.get(floor(x / 4) * 1000 + floor(z / 4)) || [];
export { open, pathD };
export const weights = (x, z) => { const d = desertAt(x, z); return [d, smooth(0.06, 0.3, mountAt(x, z)) * (1 - d)]; };

/* ---------- Warna tanah: dipakai jala 3D dan peta ---------- */
const SAND = [247, 219, 163], DUNE = [240, 188, 112], BED = [206, 214, 190], DEEPBED = [150, 178, 186], TRAIL = [226, 190, 132], GRASS = [116, 188, 64], ALP = [104, 170, 98], GREY = [134, 148, 156], RED = [198, 104, 62], mixC = (a, b, t) => a.map((v, i) => v + (b[i] - v) * t);
export function groundAt(x, z, h, ny) { // [pasir, rumput, batu, takaran rumput, takaran batu, salju]
  const D = desertAt(x, z), M = mountAt(x, z), tr = h > 0.1 && h < 10.5 ? smooth(1.25, 0.7, pathD(x, z)) * smooth(10.2, 8.4, h) : 0, n = noise(x * 0.4, z * 0.4), oasis = smooth(9.5, 7.5, hypot(x - OASIS[0], (z - OASIS[1]) * 1.2)) * smooth(0.15, 0.35, h);
  const sand = mixC(mixC(mixC(SAND, DUNE, D), h < -1 ? mixC(BED, DEEPBED, smooth(-3, -9, h)) : SAND, h < -1 ? smooth(-0.8, -2.5, h) : 0), TRAIL, tr);
  return [sand, mixC(mixC(GRASS, ALP, smooth(0.1, 0.5, M)), [150, 206, 84], n * 0.5), mixC(GREY, RED, D), max(smooth(0.3, 0.52, h + (n - 0.5) * 0.25) * smooth(0.5, 0.25, D), oasis) * (1 - tr), max(smooth(0.86, 0.72, ny), 0) * (h > -1 ? 1 - tr * 0.7 : 0.6), smooth(8.6, 10.6, h + (n - 0.5) * 2) * (1 - tr * 0.55)];
}
