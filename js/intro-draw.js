/* Metiq — alat gambar untuk pengantar bab. Gambar tiap bab ditulis singkat di tools/intro/naskah/*.txt, misalnya:
 *   a row 🐟 5 @200,120 ; b+.3 t 3_+_2 60 @200,240 #r ; q ask @200,280 ~z
 * isyarat (nama dari naskah ± detik, atau detik) · alat · isi (_ = spasi) · @x,y · *skala · #warna · ~isyarat hilang · ! di depan = hanya saat jawaban benar
 */
(function () {
  const K = { k: '#17363c', t: '#147e73', m: '#7fdcc4', r: '#f26a4b', y: '#f9c74f', b: '#3f86ee', w: '#ffffff', g: '#3fbf74', p: '#a77bd8', o: '#ffb52e', s: '#dbe7e4' };
  const f = (n) => Math.round(n * 100) / 100;
  const T = (s, z = 24, c = K.k, a = 'middle') => `<text text-anchor="${a}" y="${f(z * 0.35)}" font-size="${z}" font-weight="900" fill="${c}">${s}</text>`;
  const at = (x, y, h) => `<g transform="translate(${f(x)} ${f(y)})">${h}</g>`;
  const R = (x, y, w, h, c, r = 0, more = '') => `<rect x="${f(x)}" y="${f(y)}" width="${f(w)}" height="${f(h)}" rx="${r}" fill="${c}" ${more}/>`;
  const L = (d, c = K.k, w = 4) => `<path d="${d}" fill="none" stroke="${c}" stroke-width="${w}" stroke-linecap="round" stroke-linejoin="round"/>`;
  const dark = (c) => (c === K.y || c === K.m || c === K.w || c === K.o || c === K.s ? K.k : K.w);
  const wide = (s, z) => { let w = 0; for (const ch of s) w += /[\u{1F000}-\u{1FFFF}☀-➿]/u.test(ch) ? 1.2 : /[mwMW%]/.test(ch) ? 0.9 : /[ilj.,:;|' ]/.test(ch) ? 0.32 : 0.6; return w * z; };
  const chip = (s, z, c) => { const w = wide(s, z) + z * 0.9; return R(-w / 2, -z * 0.82, w, z * 1.64, c, z * 0.55) + T(s, z, dark(c)); };
  const ask = `<circle r="26" fill="${K.y}"/>` + T('?', 34);
  const emo = (e, z) => `<text text-anchor="middle" y="${f(z * 0.36)}" font-size="${z}">${e}</text>`;
  const frac = (n, d, z, c, c2 = K.k) => at(0, -z * 0.62, T(n, z, c)) + L(`M${f(-z * 0.32 * Math.max(String(n).length, String(d).length) - 7)} 0H${f(z * 0.32 * Math.max(String(n).length, String(d).length) + 7)}`, c2, Math.max(3, z / 11)) + at(0, z * 0.64, T(d, z, c2));
  const face = (who, z) => { const [x, y] = { meti: [0, 0], tito: [-512, 0], nahla: [0, -512], lumo: [-512, -512] }[who]; return `<svg x="${-z / 2}" y="${-z / 2}" width="${z}" height="${z}" viewBox="0 0 512 512"><image href="assets/generated/mascot-friends.png" x="${x}" y="${y}" width="1024" height="1024"/></svg>`; };
  const poly = (n, r, a0 = -Math.PI / 2) => 'M' + Array.from({ length: n }, (_, i) => `${f(r * Math.cos(a0 + i * 2 * Math.PI / n))} ${f(r * Math.sin(a0 + i * 2 * Math.PI / n))}`).join('L') + 'Z';
  const NOTE = { 1000: '#8fae5d', 2000: '#8d99a6', 5000: '#c08a4a', 10000: '#9a6cc9', 20000: '#4aa86a', 50000: '#3f86ee', 100000: '#e0574a' };
  const EN = window.METIQ_LANG === 'en'; // Inggris: 1,000 dan 0.5; Indonesia: 1.000 dan 0,5
  const big = (n) => String(n).replace(/\B(?=(\d{3})+(?!\d))/g, EN ? ',' : '.');
  const dec = (v) => (v < 0 ? '−' : '') + String(Math.abs(Math.round(v * 1000) / 1000)).replace('.', EN ? '.' : ',');
  const pairs = (s) => s.split(',').map((p) => { const [a, b, c] = p.split(':'); return [a, +b, c]; });
  const st = (c = K.k, w = 4) => `stroke="${c}" stroke-width="${w}" stroke-linejoin="round"`;
  function cuboid(w, h, d, c1, c2, c3) { return `<path d="M0 0H${w}V${h}H0Z" fill="${c1}" ${st(K.k, 2.5)}/><path d="M0 0L${d} ${-d * 0.6}H${w + d}L${w} 0Z" fill="${c2}" ${st(K.k, 2.5)}/><path d="M${w} 0L${w + d} ${-d * 0.6}V${h - d * 0.6}L${w} ${h}Z" fill="${c3}" ${st(K.k, 2.5)}/>`; }

  // gambar diam: (isi, warna) => svg berpusat di 0,0
  const W = {
    t: (a, c) => T(a[0], +a[1] || 40, c || K.k),
    chip: (a, c) => chip(a[0], +a[1] || 26, c || K.t),
    e: (a) => emo(a[0], +a[1] || 70),
    card: (a) => `<circle r="46" fill="#fff"/>` + emo(a[0], 50),
    face: (a) => `<circle r="38" fill="#fff"/>` + face(a[0], 64),
    ask: () => ask,
    ten([a, b = 0]) { let o = ''; for (let i = 0; i < 10; i++) { const x = (i % 5 - 2) * 46, y = i < 5 ? -23 : 23; o += R(x - 23, y - 23, 46, 46, '#fff', 0, st(K.k, 3)); if (i < +a + +b) o += `<circle cx="${x}" cy="${y}" r="16" fill="${i < +a ? K.r : K.b}"/>`; } return o; },
    blk([h, t, u]) {
      h = +h; t = +t; u = +u; const W1 = h * 74 + t * 16 + (u ? Math.ceil(u / 5) * 17 + 8 : 0); let x = -W1 / 2, o = '';
      for (let i = 0; i < h; i++, x += 74) { o += R(x, -34, 68, 68, K.r, 2); for (let k = 1; k < 10; k++) o += L(`M${f(x + k * 6.8)} -34V34M${f(x)} ${f(-34 + k * 6.8)}H${f(x + 68)}`, '#fff', 0.8); }
      for (let i = 0; i < t; i++, x += 16) { o += R(x, -34, 12, 68, K.b, 2); for (let k = 1; k < 10; k++) o += L(`M${f(x)} ${f(-34 + k * 6.8)}H${f(x + 12)}`, '#fff', 1); }
      x += 8; for (let i = 0; i < u; i++) o += R(x + Math.floor(i / 5) * 17, 21 - (i % 5) * 16, 13, 13, K.y, 2, st(K.k, 1));
      return o;
    },
    fr: (a, c) => frac(a[0], a[1], +a[2] || 48, c || K.r),
    mix: (a, c) => { const z = +a[3] || 48; return at(-z * 0.5, 0, T(a[0], z * 1.35)) + at(z * 0.55, 0, frac(a[1], a[2], z * 0.8, c || K.r)); },
    pie(a, c) { const n = +a[0], k = +a[1], r = +a[2] || 62; let o = `<circle r="${r}" fill="#fff"/>`; for (let i = 0; i < n; i++) { const p = (j) => `${f(r * Math.sin(j / n * 2 * Math.PI))} ${f(-r * Math.cos(j / n * 2 * Math.PI))}`; if (i < k) o += n === 1 ? `<circle r="${r}" fill="${c || K.r}"/>` : `<path d="M0 0L${p(i)}A${r} ${r} 0 0 1 ${p(i + 1)}Z" fill="${c || K.r}"/>`; if (n > 1) o += L(`M0 0L${p(i)}`, K.k, 3); } return o + `<circle r="${r}" fill="none" ${st(K.k, 4)}/>`; },
    fb(a, c) { const n = +a[0], k = +a[1], w = +a[2] || 300, h = +a[3] || 46; let o = ''; for (let i = 0; i < n; i++) o += R(-w / 2 + i * w / n, -h / 2, w / n, h, i < k ? c || K.r : '#fff', 0, st(K.k, 3)); return o; },
    bond([w, a, b], c) { const n = (x, y, v, q) => at(x, y, `<circle r="32" fill="${q}" ${st(K.k, 4)}/>` + (v === '?' ? T('?', 34) : T(v, v.length > 3 ? 18 : v.length > 2 ? 22 : 30, dark(q)))); return L('M0 -50L-62 46M0 -50L62 46', K.k, 5) + n(0, -56, w, K.y) + n(-62, 52, a, a === '?' ? '#fff' : c || K.m) + n(62, 52, b, b === '?' ? '#fff' : c || K.m); },
    clock([h, m, r = 74]) {
      r = +r; let o = `<circle r="${r}" fill="#fff" ${st(K.b, 7)}/>`; for (let i = 1; i <= 12; i++) o += at(r * 0.76 * Math.sin(i * Math.PI / 6), -r * 0.76 * Math.cos(i * Math.PI / 6), T(i, r * 0.21));
      const hand = (a, l, c, w) => L(`M0 0L${f(l * Math.sin(a))} ${f(-l * Math.cos(a))}`, c, w); return o + hand((+h + m / 60) * Math.PI / 6, r * 0.42, K.r, 8) + hand(m * Math.PI / 30, r * 0.62, K.k, 5) + `<circle r="5" fill="${K.k}"/>`;
    },
    rp(a) { const n = a.length, w = Math.min(92, 372 / n - 6); return a.map((v, i) => at((i - (n - 1) / 2) * (w + 6), 0, +v < 1000 ? `<circle r="24" fill="#cfd6da" ${st('#9aa6ad', 4)}/>` + T(v, 19) : R(-w / 2, -w * 0.27, w, w * 0.54, NOTE[v], 6) + R(-w / 2 + 4, -w * 0.27 + 4, w - 8, w * 0.54 - 8, 'none', 4, 'stroke="#fff" stroke-opacity=".6" stroke-width="1.5"') + T(big(v), w * 0.225, '#fff'))).join(''); },
    ruler([n]) { n = +n; const u = 320 / n; let o = R(-168, 0, 336, 46, K.y, 6); for (let i = 0; i <= n; i++) o += L(`M${f(-160 + i * u)} 0V14`, K.k, 3) + at(-160 + i * u, 29, T(i, 17)); return o; },
    shape([k, z = 60], c) {
      z = +z; c = c || K.b; const P = (d) => `<path d="${d}" fill="${c}" ${st()}/>`;
      return { tri: () => P(poly(3, z)), sq: () => P(`M${-z * 0.8} ${-z * 0.8}H${z * 0.8}V${z * 0.8}H${-z * 0.8}Z`), rect: () => P(`M${-z} ${-z * 0.6}H${z}V${z * 0.6}H${-z}Z`), circ: () => `<circle r="${z * 0.9}" fill="${c}" ${st()}/>`, pent: () => P(poly(5, z)), hex: () => P(poly(6, z, 0)), oct: () => P(poly(8, z, Math.PI / 8)), para: () => P(`M${-z * 0.6} ${-z * 0.6}H${z * 1.2}L${z * 0.6} ${z * 0.6}H${-z * 1.2}Z`), trap: () => P(`M${-z * 0.55} ${-z * 0.6}H${z * 0.55}L${z * 1.1} ${z * 0.6}H${-z * 1.1}Z`), rhom: () => P(`M0 ${-z}L${z * 0.7} 0L0 ${z}L${-z * 0.7} 0Z`), rtri: () => P(`M${-z} ${-z * 0.8}V${z * 0.8}H${z}Z`), iso: () => P(`M0 ${-z}L${z * 0.7} ${z * 0.8}H${-z * 0.7}Z`),
        cube: () => at(-z * 0.75, -z * 0.4, cuboid(z * 1.1, z * 1.1, z * 0.5, c, '#a9cbff', '#2b66c4')), cyl: () => `<path d="M${-z * 0.6} ${-z * 0.7}V${z * 0.7}A${z * 0.6} ${z * 0.22} 0 0 0 ${z * 0.6} ${z * 0.7}V${-z * 0.7}" fill="${c}" ${st()}/><ellipse cy="${-z * 0.7}" rx="${z * 0.6}" ry="${z * 0.22}" fill="#fff" ${st()}/>`, ball: () => `<circle r="${z * 0.85}" fill="${c}" ${st()}/><circle cx="${-z * 0.3}" cy="${-z * 0.35}" r="${z * 0.16}" fill="#fff" opacity=".7"/>` }[k]();
    },
    // sudut dalam derajat, kaki pertama mendatar ke kanan
    ang([d, lab, r = 120], c) { const a = d * Math.PI / 180, q = 38; r = +r; return `<path d="M0 0H${q}A${q} ${q} 0 ${d > 180 ? 1 : 0} 0 ${f(q * Math.cos(a))} ${f(-q * Math.sin(a))}Z" fill="${c || K.y}"/>` + (+d === 90 ? L('M24 0V-24H0', K.k, 3) : '') + L(`M${r} 0H0L${f(r * Math.cos(a))} ${f(-r * Math.sin(a))}`, K.k, 6) + (lab ? at(66 * Math.cos(a / 2), -66 * Math.sin(a / 2), T(lab, 22)) : ''); },
    grid([r, c, k = 0, z = 36], q) { r = +r; c = +c; z = +z; let o = ''; for (let i = 0; i < r * c; i++) o += R((i % c - c / 2) * z, (Math.floor(i / c) - r / 2) * z, z, z, i < +k ? q || K.r : '#fff', 0, st(K.k, 2.5)); return o; },
    rc([w, h, a, b], c) { w = +w; h = +h; return R(-w / 2, -h / 2, w, h, c || K.m, 0, st()) + (a ? at(0, h / 2 + 20, T(a, 22)) : '') + (b ? at(-w / 2 - 12, 0, T(b, 22, K.k, 'end')) : ''); },
    xy([q, n, pts = ''], c) {
      n = +n; const lo = +q === 4 ? -n : 0, u = 250 / (n - lo), X = (v) => -125 + (v - lo) * u, Y = (v) => 125 - (v - lo) * u; let o = '';
      for (let i = lo; i <= n; i++) { o += L(`M${f(X(i))} -125V125M-125 ${f(Y(i))}H125`, '#bcd0cc', 1.5); if (i || lo === 0) { if (!(i % (n - lo > 8 ? 2 : 1))) o += at(X(i), Y(0) + 13, T(dec(i), 13)) + (i ? at(X(0) - 6, Y(i), T(dec(i), 13, K.k, 'end')) : ''); } }
      o += L(`M-125 ${f(Y(0))}H134M${f(X(0))} 125V-134`, K.k, 4);
      pts.split('/').filter(Boolean).forEach((p) => { const [x, y, l] = p.split(','); o += `<circle cx="${f(X(+x))}" cy="${f(Y(+y))}" r="8" fill="${c || K.r}"/>` + (l ? at(X(+x) + 12, Y(+y) - 13, T(l, 19, c || K.r, 'start')) : ''); });
      return o;
    },
    cub([l, w, h], c) { l = +l; w = +w; h = +h; const u = Math.min(34, 200 / (l + w * 0.5)), d = u * 0.5; let o = ''; for (let z = 0; z < h; z++) for (let y = w - 1; y >= 0; y--) for (let x = 0; x < l; x++) o += at((x - l / 2) * u + (y - w / 2) * d, (h / 2 - 1 - z) * u - (y - w / 2) * d * 0.6, cuboid(u, u, d, c || K.b, '#a9cbff', '#2b66c4')); return o; },
    box([a, b, c], q) { return at(-95, -34, cuboid(150, 90, 62, q || K.m, '#d8f5ec', '#4fbfa4')) + at(-20, 78, T(a, 21)) + at(98, 44, T(b, 21, K.k, 'start')) + at(-104, 12, T(c, 21, K.k, 'end')); },
    tab([s, z = 21]) { const rows = s.split('/').map((r) => r.split(',')), w = rows[0].map((_, i) => Math.max(...rows.map((r) => wide(r[i], +z))) + 24), tw = w.reduce((x, y) => x + y, 0), h = z * 1.75; let o = ''; rows.forEach((r, i) => { let x = -tw / 2; r.forEach((v, k) => { o += R(x, (i - rows.length / 2) * h, w[k], h, i ? '#fff' : K.m, 0, st(K.k, 2.5)) + at(x + w[k] / 2, (i + 0.5 - rows.length / 2) * h, T(v, +z)); x += w[k]; }); }); return o; },
    // hitung bersusun: baris dipisah /, awalan - = garis di atas baris itu, . = kosong
    col([s, z = 42], c) { const rows = s.split('/'), n = Math.max(...rows.map((r) => r.replace(/^-/, '').length)), u = z * 0.78, h = z * 1.1; let o = ''; rows.forEach((r, i) => { const y = (i - (rows.length - 1) / 2) * h; if (r[0] === '-') { o += L(`M${f(-n * u / 2 - 4)} ${f(y - h / 2)}H${f(n * u / 2 + 4)}`, K.k, 4); r = r.slice(1); } r = r.padStart(n, '.'); [...r].forEach((ch, k) => { if (ch !== '.') o += at((k - (n - 1) / 2) * u, y, T(ch === ';' ? '.' : ch, +z, /[+−×]/.test(ch) ? K.r : c || K.k)); }); }); return o; },
    tally([n]) { let o = ''; const g = Math.ceil(n / 5); for (let i = 0; i < n; i++) { const x = (Math.floor(i / 5) - (g - 1) / 2) * 66; o += i % 5 === 4 ? L(`M${x - 28} 20L${x + 24} -20`, K.r, 6) : L(`M${x - 18 + (i % 5) * 12} -24V24`, K.k, 6); } return o; },
    bal([a, b]) { return L('M0 -30V58M-40 60H40M-110 -30H110', K.k, 7) + `<circle cy="-30" r="8" fill="${K.y}"/>` + [[-110, a, K.m], [110, b, K.y]].map(([x, v, c]) => L(`M${x} -30L${x - 34} 8M${x} -30L${x + 34} 8`, K.k, 3) + `<path d="M${x - 46} 8H${x + 46}Q${x + 36} 30 ${x} 30Q${x - 36} 30 ${x - 46} 8Z" fill="${K.k}"/>` + at(x, -14 + 4, chip(v, 24, c))).join(''); },
    par: () => L('M-90 -26H90M-90 26H90', K.b, 8), perp: () => L('M-80 40H80M0 40V-60', K.b, 8) + L('M0 22H18V40', K.r, 4),
    ln: (a, c) => L(`M0 0L${a[0]} ${a[1]}`, c || K.k, +a[2] || 5),
    box0: ([w, h], c) => R(-w / 2, -h / 2, +w, +h, c || K.w, 18),
  };
  // gambar yang muncul bertahap: (S, waktu, x, y, isi, warna) => daftar benda
  const A = {
    row(S, t, x, y, a, c, num) {
      const n = +a[1], cols = +a[2] || (n > 10 ? 10 : n > 6 && n % 2 === 0 && n > 7 ? n / 2 : n), z = +a[3] || Math.min(46, 340 / cols * 0.8), u = z * 1.2, rows = Math.ceil(n / cols), step = Math.min(num ? 0.45 : 0.16, 2.4 / n);
      return Array.from({ length: n }, (_, i) => S.pop((a[0] === 'o' ? `<circle r="${z * 0.42}" fill="${c || K.r}"/>` : emo(a[0], z)) + (num ? at(0, z * 0.85, T(i + 1, 20)) : ''), x + (i % cols - (cols - 1) / 2) * u, y + (Math.floor(i / cols) - (rows - 1) / 2) * u, t + i * step, n > 12 && i % 3 ? null : 'n' + i % 8));
    },
    cnt: (S, t, x, y, a, c) => A.row(S, t, x, y, a, c, true),
    // coret k benda terakhir dari baris terakhir yang digambar
    del(S, t, x, y, a) { const l = S.lastRow.slice(-a[0]); return l.map((n, i) => S.pop(L('M-17 -17L17 17M17 -17L-17 17', K.r, 7), n.base.x, n.base.y, t + i * 0.3, 'cut')); },
    arr(S, t, x, y, a, c) { const r = +a[0], k = +a[1], e = a[2] || 'o', z = +a[3] || Math.min(38, 300 / k * 0.8, 220 / r * 0.8), o = []; for (let i = 0; i < r; i++) for (let j = 0; j < k; j++) o.push(S.pop(e === 'o' ? `<circle r="${z * 0.42}" fill="${c || (a[4] && i >= +a[4] ? K.b : K.r)}"/>` : emo(e, z), x + (j - (k - 1) / 2) * z * 1.2, y + (i - (r - 1) / 2) * z * 1.2, t + i * 0.35 + j * 0.03, j ? null : 'n' + i % 8)); return o; },
    // r kelompok berisi k benda
    grp(S, t, x, y, a) { const r = +a[0], k = +a[1], w = Math.min(112, 370 / Math.min(r, 4)), cols = r > 4 ? Math.ceil(r / 2) : r, rows = Math.ceil(r / cols), o = []; for (let i = 0; i < r; i++) { const gx = x + (i % cols - (cols - 1) / 2) * w, gy = y + (Math.floor(i / cols) - (rows - 1) / 2) * 104, cc = k > 4 ? 3 : 2; let h = `<ellipse rx="${w * 0.46}" ry="46" fill="#fff" ${st(K.t, 3)}/>`; for (let j = 0; j < k; j++) h += at((j % cc - (Math.min(cc, k) - 1) / 2) * 27, (Math.floor(j / cc) - (Math.ceil(k / cc) - 1) / 2) * 27, emo(a[2] || '🍎', 24)); o.push(S.pop(h, gx, gy, t + i * 0.35, 'n' + i % 8)); } return o; },
    nl(S, t, x, y, a) {
      const lo = +a[0], hi = +a[1], step = +a[2] || 1, lab = +a[3] || 1, den = +a[4], X = (v) => 32 + (v - lo) / (hi - lo) * 336, n = Math.round((hi - lo) / step); S.nl = { X, y };
      let h = L(`M16 ${y}H384`, K.k, 5); for (let i = 0; i <= n; i++) { const v = lo + i * step; h += L(`M${f(X(v))} ${y - 8}V${y + 8}`, K.k, 3); if (lab > 0 && i % lab === 0) h += at(X(v), y + 34, den && Math.round(v * den) % den ? frac(Math.round(v * den), den, 17, K.k) : T(dec(v), Math.min(20, 330 / (n / lab + 1) * 0.55))); }
      return [S.fade(h, 0, 0, t)];
    },
    hop(S, t, x, y, a, c) { const { X, y: Y } = S.nl, p = X(+a[0]), q = X(+a[1]), up = Math.min(76, 22 + Math.abs(q - p) * 0.4); S.sfx(t, 'pop'); return [S.draw(L(`M${f(p)} ${Y - 14}Q${f((p + q) / 2)} ${f(Y - up * 1.7)} ${f(q)} ${Y - 14}`, c || K.r, 5), t, 0.4)].concat(a[2] ? [S.fade(T(a[2], 20, c || K.r), (p + q) / 2, Y - up - 16, t + 0.25)] : []); },
    dot(S, t, x, y, a, c) { return [S.pop(`<circle r="12" fill="${c || K.r}" ${st('#fff', 3)}/>` + (a[1] ? at(0, 35, T(a[1], 22, c || K.r)) : ''), S.nl.X(+a[0]), S.nl.y, t, 'pop')]; },
    // batang: nilai:tulisan:warna,... ; warna n = kosong (untuk menyamakan panjang), d = garis putus
    bar(S, t, x, y, a) { const sg = a[0].split(',').map((s) => { const [v, l, c] = s.split(':'); return [+v, (l || '').replace(/;/g, ','), c || 'm']; }), sum = sg.reduce((q, s) => q + s[0], 0), w = +a[1] || 320, h = +a[2] || 52; S.bar = { x: x - w / 2, y, u: w / sum, h }; let p = 0; return sg.flatMap(([v, l, c], i) => { const X = x - w / 2 + p * w / sum, W1 = v * w / sum; p += v; if (c === 'n') return []; return [S.fade(R(0, -h / 2, W1, h, c === 'd' ? 'none' : K[c], 4, st() + (c === 'd' ? ' stroke-dasharray="9 7"' : '')) + at(W1 / 2, 0, T(l, Math.min(24, W1 / Math.max(1, wide(l, 1)) * 0.86), c === 'd' ? K.k : dark(K[c]))), X, y, t + i * 0.15)]; }); },
    // kurung di atas (atau di bawah: dn) batang terakhir, dari satuan ke satuan
    br(S, t, x, y, a, c) { const B = S.bar, s = a[3] === 'dn' ? 1 : -1, p = B.x + a[1] * B.u + 3, q = B.x + a[2] * B.u - 3, Y = B.y + s * (B.h / 2 + 7), Z = Y + s * 13; S.sfx(t, 'pop'); return [S.draw(L(`M${f(p)} ${Y}Q${f(p)} ${Z} ${f(p + 10)} ${Z}H${f(q - 10)}Q${f(q)} ${Z} ${f(q)} ${Y}`, c || K.k, 4), t, 0.4), S.fade(T(a[0], 25, c || K.k), (p + q) / 2, Z + s * 20, t + 0.2)]; },
    chart(S, t, x, y, a, c) { const d = pairs(a[0]), step = +a[1] || 1, mx = Math.max(...d.map((p) => p[1])), top = Math.ceil(mx / step) * step, H = 180, w = 290, X = x - w / 2 + 16, Y = y + 88, o = []; let h = ''; for (let v = 0; v <= top; v += step) h += L(`M${X} ${f(Y - v / top * H)}H${X + w}`, '#bcd0cc', 1.5) + at(X - 8, Y - v / top * H, T(v, 16, K.k, 'end')); h += L(`M${X} ${Y - H - 6}V${Y}H${X + w}`, K.k, 4); o.push(S.fade(h, 0, 0, t)); d.forEach(([l, v], i) => { const cw = w / d.length; o.push(S.pop(R(-cw * 0.3, -v / top * H, cw * 0.6, v / top * H, [K.r, K.b, K.y, K.g, K.p][i % 5], 4) + at(0, 16, T(l, l.length > 1 ? 16 : 20)), X + cw * (i + 0.5), Y, t + 0.3 + i * 0.25, 'n' + i)); }); return o; },
    lin(S, t, x, y, a, c) { const d = pairs(a[0]), step = +a[1] || 1, lo = +a[2] || 0, top = Math.ceil(Math.max(...d.map((p) => p[1])) / step) * step, H = 180, w = 290, X = x - w / 2 + 16, Y = y + 88, px = (i) => X + w * (i + 0.5) / d.length, py = (v) => Y - (v - lo) / (top - lo) * H; let h = ''; for (let v = lo; v <= top; v += step) h += L(`M${X} ${f(py(v))}H${X + w}`, '#bcd0cc', 1.5) + at(X - 8, py(v), T(v, 16, K.k, 'end')); d.forEach(([l], i) => { h += at(px(i), Y + 16, T(l, 16)); }); h += L(`M${X} ${Y - H - 6}V${Y}H${X + w}`, K.k, 4); return [S.fade(h, 0, 0, t), S.draw(L('M' + d.map(([, v], i) => `${f(px(i))} ${f(py(v))}`).join('L'), K.b, 6), t + 0.3, 1.2)].concat(d.map(([, v], i) => S.pop(`<circle r="8" fill="${K.r}" ${st('#fff', 2)}/>`, px(i), py(v), t + 0.3 + i * 0.25, 'n' + i))); },
    pic(S, t, x, y, a) { return pairs(a[0]).flatMap(([l, v], i, all) => { const Y = y + (i - (all.length - 1) / 2) * 52, half = v % 1; return [S.fade(L('M106 26H372', '#bcd0cc', 1.5) + at(94, 0, T(l, 20, K.k, 'end')), 0, Y, t + i * 0.3)].concat(Array.from({ length: Math.ceil(v) }, (_, k) => S.pop(emo(a[1], 32), 130 + k * 42, Y, t + i * 0.3 + k * 0.1, k ? null : 'n' + i))); }); },
  };
  const cueAt = (S, s) => { const m = /^([a-z]\w*)?([+-]?\d*\.?\d+)?$/i.exec(s); return m[1] ? S.at(m[1], +(m[2] || 0)) : +m[2]; };
  function run(S, spec, miss) {
    spec.split(' ; ').forEach((it) => {
      const w = it.trim().split(/\s+/); let c = w.shift(); const only = c[0] === '!'; if (only) { if (miss) return; c = c.slice(1); }
      const k = w.shift(); let x = 200, y = 150, s = 1, col, off; const a = [];
      w.forEach((q) => { if (/^@-?\d/.test(q)) [x, y] = q.slice(1).split(',').map(Number); else if (/^\*[\d.]+$/.test(q)) s = +q.slice(1); else if (/^#[a-z]$/.test(q)) col = K[q[1]]; else if (/^~/.test(q)) off = q.slice(1); else a.push(q.replace(/_/g, ' ')); });
      const t = Math.max(0.01, cueAt(S, c)); let n;
      if (A[k]) { n = A[k](S, t, x, y, a, col); if (k === 'row' || k === 'cnt' || k === 'arr') S.lastRow = n; }
      else if (W[k]) { const h = W[k](a, col); n = [S.pop(s === 1 ? h : `<g transform="scale(${s})">${h}</g>`, x, y, t, t < 0.05 ? null : 'pop')]; }
      else throw new Error('alat gambar tidak ada: ' + k);
      if (off && !(miss && /^[a-z]/.test(off) && !(off.match(/^[a-z]\w*/)[0] in S.cues))) n.forEach((q) => S.hide(q, cueAt(S, off)));
    });
  }
  // kapan dipakai: lambang, nama topik, tiga gambar
  function uses(S, topic, sym, icons, color) {
    S.pop(T(sym, sym.length > 5 ? 44 : 60, K.r), 200, 54, S.at('f', -0.3), 'win'); S.pop(chip(topic, Math.min(30, 330 / wide(topic, 1)), color || K.t), 200, 124, S.at('f'));
    icons.forEach((e, i) => { const n = S.pop(W.card([e]), 80 + i * 120, 232, S.at('xyz'[i]), 'n' + i * 2); S.pulse(n, S.dur - 0.1 + i * 0.1, 1.08); });
  }
  // sambungkan gambar dari js/intro-pics.js; adegan yang digambar khusus di js/intro-scenes.js tetap dipakai
  const X = (window.METIQ_INTRO_SCENES = window.METIQ_INTRO_SCENES || {}), P = window.METIQ_INTRO_PICS || {};
  Object.keys(P).forEach((id) => {
    if (X[id]) return; const p = P[id], o = {};
    ['why', 'what', 'how', 'try', 'ok'].forEach((k) => { o[k] = (S) => run(S, p[k]); });
    o.no = (S) => run(S, p.ok, true); o.why2 = (S, L) => uses(S, L.topic, p.sym, p.icons);
    X[id] = o;
  });
})();
