// Peta dunia: digambar dari tinggi tanah yang sama dengan dunia 3D. Bagian yang belum didatangi tertutup awan.
import { makeWorld, HALF, N, WATER, SPOT, REGION, REGIONS, height, regionAt } from './world.js';
import { paintLand } from './land.js';
const CELL = 8, C = HALF * 2 / CELL, { min, max, hypot, floor, round } = Math, BOX = [-62, 78, -74, 74], W = BOX[1] - BOX[0], H = BOX[3] - BOX[2]; // bagian dunia yang ditampilkan
export const LABEL = { isle: [-4, -4], desert: [47, -13], mount: [-6, -46], sea: [0, 44] }, TAG = { isle: [-6, -13], desert: [47, -28], mount: [-6, -63], sea: [2, 66] };
let total = 0; const able = new Uint8Array(C * C);
function cells() { if (total) return; const w = makeWorld(); for (let j = 0; j < C; j++) for (let i = 0; i < C; i++) { let n = 0; for (let b = 1; b < CELL * 2; b += 3) for (let a = 1; a < CELL * 2; a += 3) n += w.walk[(j * CELL * 2 + b) * N + i * CELL * 2 + a]; if (n > 5) { able[j * C + i] = 1; total++; } } }
// jelajah: himpunan petak yang sudah dilihat, disimpan sebagai teks pendek
export function createSeen(text) {
  cells(); const on = new Uint8Array(C * C); String(text || '').split('').forEach((c, i) => { const v = parseInt(c, 16) || 0; for (let b = 0; b < 4; b++) if (v >> b & 1 && i * 4 + b < C * C) on[i * 4 + b] = 1; });
  return { on, look(x, z) { let fresh = false; for (let j = 0; j < C; j++) for (let i = 0; i < C; i++) { const k = j * C + i; if (!on[k] && hypot((i + 0.5) * CELL - HALF - x, (j + 0.5) * CELL - HALF - z) < 11.5) { on[k] = 1; fresh = true; } } return fresh; },
    text() { let s = ''; for (let i = 0; i < C * C; i += 4) s += (on[i] | on[i + 1] << 1 | on[i + 2] << 2 | on[i + 3] << 3).toString(16); return s; }, share() { let n = 0; for (let k = 0; k < C * C; k++) if (able[k] && on[k]) n++; return round(n / total * 100); } };
}
const at = ([x, z]) => [(x - BOX[0]) / W * 100, (z - BOX[2]) / H * 100];
export const mapSpot = at, RATIO = W / H;
let base = null;
function land() { // warna tanah dengan bayangan lereng
  if (base) return base; const w = makeWorld(), P = paintLand(), c = document.createElement('canvas'), pw = W * 2, ph = H * 2; c.width = pw; c.height = ph; const x = c.getContext('2d'), im = x.createImageData(pw, ph), d = im.data, i0 = (BOX[0] + HALF) * 2, j0 = (BOX[2] + HALF) * 2, g = (v) => { v /= 255; return (v <= 0.0031308 ? v * 12.92 : 1.055 * v ** (1 / 2.4) - 0.055) * 255; }, lut = Uint8Array.from({ length: 256 }, (_, i) => g(i));
  for (let j = 0; j < ph; j++) for (let i = 0; i < pw; i++) {
    const k = (j + j0) * N + i + i0, h = w.H[k], q = (j * pw + i) * 4, mg = P.M[k * 4] / 255, mr = P.M[k * 4 + 1] / 255, ms = P.M[k * 4 + 2] / 255, sh = 1 + (P.No[k * 3] * -0.55 + P.No[k * 3 + 2] * -0.35) * 0.9;
    for (let c2 = 0; c2 < 3; c2++) { let v = lut[P.S[k * 3 + c2]]; v += (lut[P.G[k * 3 + c2]] - v) * mg; v += (lut[P.R[k * 3 + c2]] - v) * mr * 0.8; v += ([244, 250, 255][c2] - v) * ms; v *= sh; if (h < WATER) { const t = min(1, 0.45 + (WATER - h) / 9), sea = [[120, 220, 222], [28, 122, 178]], s = sea[0][c2] + (sea[1][c2] - sea[0][c2]) * min(1, (WATER - h) / 8); v += (s * (0.92 + 0.08 * sh) - v) * t; } else if (h < 0.05) v = 252; d[q + c2] = v; } d[q + 3] = 255;
  } x.putImageData(im, 0, 0); return (base = c);
}
export function drawMap(canvas, seen) {
  const b = land(), K = 3, w = canvas.width = b.width * K / 1.5 | 0, h = canvas.height = b.height * K / 1.5 | 0, x = canvas.getContext('2d'), s = w / W; x.imageSmoothingQuality = 'high'; x.drawImage(b, 0, 0, w, h);
  const P = (px, pz) => [(px - BOX[0]) * s, (pz - BOX[2]) * s], rnd = (a, b2) => { const v = Math.sin(a * 127.1 + b2 * 311.7) * 43758.5; return v - floor(v); }, puffs = [];
  for (let j = 0; j < C; j++) for (let i = 0; i < C; i++) if (!seen.on[j * C + i]) for (let n = 0; n < 3; n++) puffs.push([...P((i + rnd(i, j + n * 7)) * CELL - HALF, (j + rnd(j + 40, i + n * 5)) * CELL - HALF), (5.4 + 2.6 * rnd(i + n, j)) * s]);
  // yang belum dijelajahi: daratan samar di balik kabut, dengan awan kecil bertebaran
  const blob = (g, dx, dy, k) => { g.beginPath(); puffs.forEach(([a, b2, r]) => { g.moveTo(a + dx + r * k, b2 + dy); g.arc(a + dx, b2 + dy, r * k, 0, 7); }); }, m = document.createElement('canvas'); m.width = w; m.height = h; const y = m.getContext('2d');
  blob(y, 0, 0, 1); y.fill(); y.globalCompositeOperation = 'source-in'; y.drawImage(b, 0, 0, w, h); y.globalCompositeOperation = 'source-atop'; y.fillStyle = 'rgba(214,232,242,.74)'; y.fillRect(0, 0, w, h);
  x.fillStyle = 'rgba(30,90,120,.35)'; blob(x, 0, 0.9 * s, 1.02); x.fill(); x.drawImage(m, 0, 0);
  puffs.forEach(([a, b2, r], n) => { if (n % 11) return; [[0, 0.5, '#b9d5e4'], [0, 0, '#ffffff']].forEach(([, dy, c]) => { x.fillStyle = c; x.beginPath(); [[-0.62, 0.1, 0.34], [0, -0.12, 0.5], [0.62, 0.08, 0.36]].forEach(([dx, d2, q]) => { x.moveTo(a + (dx + q) * r, b2 + (d2 + dy * 0.2) * r); x.arc(a + dx * r, b2 + (d2 + dy * 0.2) * r, q * r, 0, 7); }); x.fill(); }); });
}
export { SPOT, REGION, REGIONS, height, regionAt, makeWorld };
