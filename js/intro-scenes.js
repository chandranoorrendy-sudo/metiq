/* Metiq — gambar bergerak untuk pengantar bab. Kanvas 400 × 320. Isyarat waktu (S.at('nama')) berasal dari tanda {nama} di naskah.
 * Kata yang tampil di gambar diambil dari L (labels di naskah) supaya bisa diterjemahkan.
 */
(function () {
  const X = (window.METIQ_INTRO_SCENES = window.METIQ_INTRO_SCENES || {});
  const K = { ink: '#17363c', teal: '#147e73', mint: '#7fdcc4', red: '#f26a4b', yel: '#f9c74f', blue: '#3f86ee', wood: '#c98a4b', woodD: '#a56a31', w: '#fff' };
  const T = (s, z = 24, c = K.ink, a = 'middle') => `<text text-anchor="${a}" y="${z * 0.35}" font-size="${z}" font-weight="900" fill="${c}">${s}</text>`;
  const rect = (x, y, w, h, f, r = 0, more = '') => `<rect x="${x}" y="${y}" width="${w}" height="${h}" rx="${r}" fill="${f}" ${more}/>`;
  const line = (d, c = K.ink, w = 4) => `<path d="${d}" fill="none" stroke="${c}" stroke-width="${w}" stroke-linecap="round" stroke-linejoin="round"/>`;
  const chip = (s, z, bg, c = K.w, w = s.length * z * 0.62 + 34) => rect(-w / 2, -z * 0.85, w, z * 1.7, bg, z * 0.6) + T(s, z, c);
  const ask = `<circle r="26" fill="${K.yel}"/>` + T('?', 34);
  const mango = `<path d="M10-21C27-18 30 3 18 15C6 27-15 25-24 15C-29 9-25 5-19 1C-10-5-9-24 10-21Z" fill="#ffb52e"/><path d="M10-21C27-18 30 3 18 15C12 21 5 23-2 23C16 14 22-4 10-21Z" fill="#f0703a"/><path d="M-3-8C-6-1-10 4-15 8" fill="none" stroke="#ffe29b" stroke-width="4.500" stroke-linecap="round"/><path d="M10-20C10-25 9-28 7-30" stroke="#7a5228" stroke-width="3.500" stroke-linecap="round"/><path d="M9-27C15-36 26-35 30-31C24-23 15-22 9-27Z" fill="#3aa757"/>`;
  const face = (who, z) => { const [x, y] = { meti: [0, 0], tito: [-512, 0], nahla: [0, -512], lumo: [-512, -512] }[who]; return `<svg x="${-z / 2}" y="${-z / 2}" width="${z}" height="${z}" viewBox="0 0 512 512"><image href="assets/generated/mascot-friends.png" x="${x}" y="${y}" width="1024" height="1024"/></svg>`; };
  // pecahan tegak; bagian yang belum diketahui dikosongkan
  const fracLine = line('M-26 0H26', K.ink, 5);

  /* Gambar kecil untuk "kapan dipakai" */
  const disc = (inner) => `<circle r="46" fill="#fff"/>${inner}`;
  const ICON = {
    toy: disc(`<path d="M-30 8V-2Q-28-6-20-7L-12-20H10L20-7Q30-6 30 2V8Z" fill="${K.red}"/><path d="M-9-15H-2V-6H-15ZM3-15H8L14-6H3Z" fill="#dff1ff"/><circle cx="-16" cy="10" r="8" fill="${K.ink}"/><circle cx="16" cy="10" r="8" fill="${K.ink}"/><circle cx="-16" cy="10" r="3" fill="#fff"/><circle cx="16" cy="10" r="3" fill="#fff"/>`),
    cake: disc(rect(-26, -4, 52, 26, '#f7b7a3', 5) + `<path d="M-26 4V-4Q-26-10-20-10H20Q26-10 26-4V4Q20 12 13 4Q6 12 0 4Q-6 12-13 4Q-20 12-26 4Z" fill="#fff4e2" stroke="#f0dcc0" stroke-width="1"/>` + rect(-2, -24, 4, 14, K.blue, 1) + '<path d="M0-34C5-28 4-25 0-25C-4-25-5-28 0-34Z" fill="#ffb02e"/>'),
    friends: disc(`<g transform="translate(-18 6)">${face('tito', 46)}</g><g transform="translate(18 6)">${face('lumo', 46)}</g><g transform="translate(0 -14)">${face('nahla', 42)}</g>`),
    slice: disc(`<path d="M-28 14L18-16Q28-6 28 14Z" fill="#fff4e2"/><path d="M-28 14H28V24H-28Z" fill="#f7a98f"/><path d="M-28 14L18-16Q28-6 28 14Z" fill="none" stroke="#e7c89c" stroke-width="2"/><circle cx="14" cy="-20" r="6" fill="#e0453a"/>`),
    cup: disc(`<path d="M-20-22H16V18Q16 24 10 24H-14Q-20 24-20 18Z" fill="#eaf5ff" stroke="${K.ink}" stroke-width="3"/><path d="M-18.500 2H14.500V18Q14.500 22.500 10 22.500H-14Q-18.500 22.500-18.500 18Z" fill="#8fc7ff"/><path d="M16-12H22Q28-12 28-6V4Q28 10 22 10H16" fill="none" stroke="${K.ink}" stroke-width="3"/><path d="M-20-10H-12M-20 2H-8M-20 13H-12" stroke="${K.ink}" stroke-width="2.500"/>`),
    clock: disc(`<circle r="30" fill="#eef6ff" stroke="${K.blue}" stroke-width="5"/><path d="M0 0V26" stroke="${K.ink}" stroke-width="4" stroke-linecap="round"/><path d="M0 0L-10 13" stroke="${K.red}" stroke-width="5" stroke-linecap="round"/><circle r="3.500" fill="${K.ink}"/>`),
    tag: disc(`<path d="M-30-2L-6-26H22Q28-26 28-20V8L4 32Z" transform="rotate(4) scale(.9)" fill="${K.red}"/><circle cx="16" cy="-14" r="4.500" fill="#fff"/><g transform="translate(-1 3)">${T('%', 24, '#fff')}</g>`),
    battery: disc(rect(-30, -15, 54, 30, '#fff', 7, `stroke="${K.ink}" stroke-width="4"`) + rect(25, -6, 6, 12, K.ink, 2) + rect(-25, -10, 32, 20, '#3fbf74', 3)),
    rain: disc(`<path d="M-20 4A12 12 0 0 1-17-19A17 17 0 0 1 14-18A12 12 0 0 1 20 4Z" fill="#9fb9d6"/><path d="M-13 12L-17 23M1 12L-3 23M15 12L11 23" stroke="${K.blue}" stroke-width="4.500" stroke-linecap="round"/>`),
  };
  // adegan "kapan dipakai": nama topik lalu tiga gambar
  function uses(S, L, list, color, icon) {
    S.pop(icon, 200, 58, S.at('f', -0.3), 'win');
    S.pop(chip(L.topic, 30, color), 200, 126, S.at('f'));
    list.forEach((k, i) => { const n = S.pop(ICON[k], 80 + i * 120, 232, S.at('xyz'[i]), 'n' + i * 2); S.pulse(n, S.dur - 0.1 + i * 0.1, 1.08); });
  }
  // penutup untuk semua bab
  X.end = (S, L, data) => {
    const cols = [K.red, K.yel, K.blue, '#3fbf74', K.mint];
    S.sfx(0.1, 'win');
    for (let i = 0; i < 26; i++) {
      const a = i * 2.399, d = 70 + (i * 47) % 110, n = S.add(rect(-5, -8, 10, 16, cols[i % 5], 3), { x: 200, y: 150, s: 0, r: i * 40 });
      S.to(n, 0.1, { x: 200 + Math.cos(a) * d * 1.25, y: 140 + Math.sin(a) * d * 0.85, s: 1, r: i * 40 + 200 }, 1.1);
    }
    S.pop(`<circle r="62" fill="${K.yel}"/><circle r="50" fill="#ffdf85"/>` + line('M-24 2L-7 20L26-18', K.ink, 12), 200, 132, 0.15);
    const n = data.title.length, z = Math.min(24, 350 / (n * 0.54)); // judul panjang dikecilkan supaya muat
    S.pop(chip(data.title, z, K.teal, K.w, Math.min(384, n * z * 0.62 + 34)), 200, 236, 0.6);
  };

  /* ---------- C: Penjumlahan sampai 10 ---------- */
  X.C = {
    why(S) {
      for (let i = 0; i < 5; i++) {
        const at = i < 3 ? S.at('a', i * 0.28) : S.at('b', (i - 3) * 0.35), x = 104 + i * 48;
        const n = S.add(mango, { x: i < 3 ? x : 380, y: i < 3 ? -40 : 40, r: -30, o: 0 });
        S.to(n, at, { o: 1 }, 0.1); S.to(n, at, { x, y: 176, r: i % 2 ? 8 : -8 }, 0.55, 'back'); S.sfx(at + 0.2, 'n' + i);
      }
      const b = S.add(rect(-138, 0, 276, 84, K.wood, 14) + rect(-138, 24, 276, 7, K.woodD) + rect(-138, 53, 276, 7, K.woodD) + rect(-146, -8, 292, 20, '#dda063', 10), { x: 200, y: 330 });
      S.to(b, 0.2, { y: 196 }, 0.7, 'back');
      S.pop(ask, 200, 92, S.at('q'), 'pop');
    },
    why2(S, L) { uses(S, L, ['toy', 'cake', 'friends'], K.teal, line('M-26 0H26M0-26V26', K.red, 15)); },
    what(S) {
      const grp = (n, x, xs) => { const g = S.add('', { x, y: 110 }); xs.forEach(([a, b], i) => S.pop(mango, a, b, 0.2 + i * 0.12, null, g)); return g; };
      const A = grp(3, 88, [[-26, 18], [26, 18], [0, -26]]), B = grp(2, 312, [[-25, 2], [25, 2]]);
      const ring = S.add(`<rect x="-150" y="-78" width="300" height="156" rx="78" fill="#fff" opacity=".75"/>`, { x: 200, y: 110, s: 0 });
      S.svg.insertBefore(ring.el, S.svg.firstChild);
      S.to(ring, S.at('join'), { s: 1 }, 0.6, 'back'); S.to(A, S.at('join'), { x: 140 }, 0.7, 'back'); S.to(B, S.at('join'), { x: 258 }, 0.7, 'back'); S.sfx(S.at('join'), 'whoosh');
      S.pulse(A, S.at('a')); S.pulse(B, S.at('b'));
      S.pop(T('3', 72), 140, 252, S.at('a'), 'n2'); S.pop(T('2', 72), 260, 252, S.at('b'), 'n4');
      S.pop(line('M-17 0H17M0-17V17', K.red, 11), 200, 254, S.at('plus'), 'pop');
    },
    how(S) { count(S, 3, 2, { hops: true, ans: true }); },
    try(S) { count(S, 4, 2, { ask: true }); },
    ok(S) { count(S, 4, 2, { still: true, hops: true, ans: true }); },
    no(S) { count(S, 4, 2, { still: true, hops: true }); },
  };
  // a + b: kalimat matematika, benda, dan garis bilangan dengan lompatan
  function count(S, a, b, o) {
    const t0 = o.ask ? 0 : -1, qa = o.ask ? S.at('a') : t0, qb = o.ask ? S.at('b') : t0;
    const put = (h, x, at) => S.pop(h, x, 44, at < 0 ? 0.01 : at);
    if (!o.ask && !o.still) { S.pop(T(a, 56), 96, 44, 0.3, 'pop'); S.pop(T('+', 50, K.red), 146, 44, 0.5); S.pop(T(b, 56), 196, 44, 0.7); S.pop(T('=', 50), 248, 44, 0.9); } else { put(T(a, 56), 96, qa); put(T('+', 50, K.red), 146, o.ask ? S.at('p') : -1); put(T(b, 56), 196, qb); put(T('=', 50), 248, o.ask ? S.at('b', 0.3) : -1); }
    const q = S.pop(ask, 306, 44, o.ask ? S.at('o') : o.still ? 0.01 : 1.1, o.ask ? 'pop' : null);
    const sx = 200 - ((a + b - 1) * 50) / 2;
    for (let i = 0; i < a; i++) { const n = S.pop(mango, sx + i * 50, 130, o.ask ? qa + i * 0.08 : o.still ? 0.01 : 0.4 + i * 0.15); if (o.hops) S.pulse(n, S.at('start', i * 0.06)); }
    for (let i = 0; i < b; i++) S.pop(mango, sx + (a + i) * 50, 130, o.hops ? S.at('h' + (i + 1)) : qb + i * 0.08, o.hops ? null : 'pop');
    if (o.hops) {
      const lo = a - 2, nx = (v) => 60 + (v - lo) * 56, y = 250;
      const ln = o.still ? 0.2 : 1.2;
      S.draw(line(`M40 ${y}H360`, K.ink, 5), ln, 0.6);
      for (let v = lo; v <= lo + 5; v++) S.fade(line('M0-8V8', K.ink, 4) + `<g transform="translate(0 38)">${T(v, 22)}</g>`, nx(v), y, ln + 0.3);
      S.pop(`<circle r="21" fill="${K.teal}"/>` + T(a, 24, '#fff'), nx(a), y, S.at('start'), 'n0');
      for (let i = 1; i <= b; i++) {
        const at = S.at('h' + i), x1 = nx(a + i - 1), x2 = nx(a + i);
        S.draw(line(`M${x1 + 3} ${y - 24}Q${(x1 + x2) / 2} ${y - 78} ${x2 - 3} ${y - 24}`, K.red, 6), at - 0.25, 0.35);
        S.pop(`<circle r="21" fill="${K.red}"/>` + T(a + i, 24, '#fff'), x2, y, at, 'n' + i * 2);
      }
    }
    if (o.ans) { S.hide(q, S.at('ans')); S.pulse(S.pop(T(a + b, 68, K.teal), 306, 44, S.at('ans'), 'win'), S.at('ans', 0.6), 1.25); }
  }

  /* ---------- 3I: Memahami pecahan ---------- */
  const pt = (r, a) => [r * Math.sin(a), -r * Math.cos(a)];
  // satu potong martabak dari n potong
  function piece(n, i, R, red) {
    const a0 = (i / n) * 2 * Math.PI, a1 = ((i + 1) / n) * 2 * Math.PI, w = (r) => { const [x0, y0] = pt(r, a0), [x1, y1] = pt(r, a1); return `M0 0L${x0} ${y0}A${r} ${r} 0 ${n < 2 ? 1 : 0} 1 ${x1} ${y1}Z`; };
    let dots = '';
    for (let k = 0; k < 24 / n; k++) { const [x, y] = pt(R * (0.38 + 0.4 * ((k * 0.62 + 0.3) % 1)), a0 + ((k + 0.5) / (24 / n)) * (a1 - a0)); dots += `<ellipse cx="${x}" cy="${y}" rx="${R * 0.045}" ry="${R * 0.028}" transform="rotate(${k * 67} ${x} ${y})" fill="${red ? '#ffd9cc' : '#7a4a1f'}"/>`; }
    return `<path d="${w(R)}" fill="${red ? '#c9452c' : '#b8722f'}"/><path d="${w(R * 0.88)}" fill="${red ? K.red : '#f6c65b'}"/>${dots}`;
  }
  const mid = (n, i, r) => pt(r, ((i + 0.5) / n) * 2 * Math.PI);
  function pie(S, n, R, x, y, red = 0) {
    const g = S.add('', { x, y });
    return { g, p: Array.from({ length: n }, (_, i) => S.add(piece(n, i, R, i < red), {}, g)) };
  }
  const cuts = (n, R) => { let d = ''; for (let i = 0; i < n; i++) { const [x, y] = pt(R, (i / n) * 2 * Math.PI); d += `M0 0L${x} ${y}`; } return line(d, '#fff', 5); };
  X['3I'] = {
    why(S) {
      const P = pie(S, 4, 76, 200, 160); P.g.base.s = 0; S.to(P.g, S.at('m'), { s: 1 }, 0.6, 'back'); S.sfx(S.at('m'), 'pop');
      [['tito', 344, 62], ['lumo', 344, 258], ['meti', 56, 258], ['nahla', 56, 62]].forEach(([w, x, y], i) => S.pop(`<circle r="42" fill="#fff"/>${face(w, 70)}`, x, y, S.at('k', i * 0.2), 'n' + i));
      const at = S.at('cut');
      const c = S.draw(cuts(4, 78), at, 0.4, P.g); S.sfx(at, 'cut'); S.sfx(at + 0.2, 'cut'); S.hide(c, at + 0.6);
      P.p.forEach((p, i) => { const [x, y] = mid(4, i, 30); S.to(p, at + 0.6, { x: x * 1.1, y: y * 0.9 }, 0.6, 'back'); });
    },
    why2(S, L) { uses(S, L, ['slice', 'cup', 'clock'], K.red, `<g transform="translate(0 -32)">${T('1', 34)}</g><g transform="translate(0 -4)">${fracLine}</g><g transform="translate(0 22)">${T('2', 34)}</g>`); },
    what(S) {
      const P = pie(S, 4, 100, 200, 160); S.to(P.g, S.at('one', -0.5), { x: 130 }, 0.6, 'inout');
      S.draw(cuts(4, 102), S.at('cut'), 0.5, P.g); S.sfx(S.at('cut'), 'cut'); S.sfx(S.at('cut', 0.25), 'cut');
      const [x, y] = mid(4, 0, 34); S.to(P.p[0], S.at('one'), { x, y }, 0.6, 'back'); S.sfx(S.at('one'), 'whoosh');
      S.pop(T('1', 64, K.red), 322, 112, S.at('f'), 'n4'); S.draw(line('M288 158H356', K.ink, 7), S.at('f', 0.25), 0.3); S.pop(T('4', 64), 322, 204, S.at('f', 0.6), 'n2');
    },
    how(S, L) {
      const P = pie(S, 8, 104, 122, 160, 5); P.g.base.s = 0; S.to(P.g, 0.2, { s: 1 }, 0.6, 'back');
      S.fade(cuts(8, 105), 0, 0, 0.2, P.g);
      const tag = (i, at, end) => { const [x, y] = mid(8, i, 70); S.hide(S.pop(`<circle r="16" fill="#fff"/>` + T(i + 1, 21), x, y, at, 'n' + i, P.g), end); };
      for (let i = 0; i < 8; i++) tag(i, S.at('n', i * 0.42), S.at('den', 1));
      for (let i = 0; i < 5; i++) tag(i, S.at('k', i * 0.5), S.at('num', 1.4));
      S.draw(line('M262 160H338', K.ink, 7), 1.2, 0.4);
      const d = S.pop(T('8', 68), 300, 210, S.at('den'), 'pop'); S.pop(chip(L.den, 18, K.ink), 300, 268, S.at('den', 1));
      const n = S.pop(T('5', 68, K.red), 300, 112, S.at('num'), 'pop'); S.pop(chip(L.num, 18, K.red), 300, 52, S.at('num', 1));
      S.pulse(n, S.at('ans'), 1.3); S.pulse(d, S.at('ans', 0.7), 1.3); S.sfx(S.at('ans'), 'win');
    },
    try(S) { strip(S, {}); }, ok(S) { strip(S, { count: true, ans: true }); }, no(S) { strip(S, { count: true }); },
  };
  // batang 5 bagian, 2 merah
  function strip(S, o) {
    const w = 64, x0 = 40, y = o.count ? 70 : 120, at = o.count ? 0.01 : S.at('bar');
    const boxes = Array.from({ length: 5 }, (_, i) => S.pop(rect(-w / 2, -40, w, 80, '#fff', 8, `stroke="${K.ink}" stroke-width="4"`), x0 + w / 2 + i * w, y, at + (o.count ? 0 : i * 0.08), o.count ? null : 'n' + i));
    boxes.slice(0, 2).forEach((b, i) => { const r = S.add(rect(-w / 2 + 2, -38, w - 4, 76, K.red, 6), { o: o.count ? 1 : 0 }, b); if (!o.count) { S.to(r, S.at('col', i * 0.2), { o: 1 }, 0.25); S.pulse(b, S.at('col', i * 0.2), 1.1); S.sfx(S.at('col', i * 0.2), 'n' + (4 + i)); } });
    if (!o.count) { S.pop(ask, 200, 224, S.at('o'), 'pop'); return; }
    for (let i = 0; i < 5; i++) S.pop(T(i + 1, 24), x0 + w / 2 + i * w, y + 62, S.at('n', i * 0.22), 'n' + i);
    for (let i = 0; i < 2; i++) S.pulse(boxes[i], S.at('k', i * 0.3), 1.12), S.sfx(S.at('k', i * 0.3), 'n' + (5 + i));
    S.draw(line('M160 236H240', K.ink, 7), 0.5, 0.4);
    S.pop(o.ans ? T('5', 56) : ask, 200, 279, S.at('n', 1.2), 'pop'); S.pop(o.ans ? T('2', 56, K.red) : ask, 200, 192, S.at('k', 0.7), 'pop');
    if (o.ans) S.sfx(S.at('ans'), 'win');
  }

  /* ---------- 5J: Persen ---------- */
  const shoe = `<path d="M-92 26C-96-6-92-40-84-54C-70-46-50-46-36-58C-20-32 6-14 44-8C78-3 92 8 92 28Z" fill="${K.blue}"/><path d="M-84-54C-70-46-50-46-36-58L-24-40C-46-28-70-28-88-34Z" fill="#2b66c4"/><path d="M58-5C80 0 92 10 92 28H54C50 14 50 4 58-5Z" fill="#fff"/><path d="M-60 20C-30 20 0 4 14-10" fill="none" stroke="#fff" stroke-width="9" stroke-linecap="round"/><path d="M-19-28L-32-16M-3-18L-15-5M14-10L4 3" stroke="#fff" stroke-width="5" stroke-linecap="round"/><rect x="-98" y="25" width="196" height="19" rx="9" fill="#fff"/><path d="M-90 38H90" stroke="#d5dfe8" stroke-width="4" stroke-linecap="round"/>`;
  const burst = (r) => { let d = ''; for (let i = 0; i < 28; i++) { const [x, y] = pt(i % 2 ? r : r * 0.86, (i / 28) * 2 * Math.PI); d += (i ? 'L' : 'M') + x.toFixed(1) + ' ' + y.toFixed(1); } return `<path d="${d}Z" fill="${K.red}"/>`; };
  const N = (v) => (window.METIQ_LANG === 'en' ? v.replace(/(\d)\.(\d{3})/g, '$1,$2') : v); // Rp50.000 atau Rp50,000
  X['5J'] = {
    why(S, L) {
      const s = S.add(shoe, { x: -140, y: 168 }); S.to(s, 0.5, { x: 176 }, 0.9, 'back'); S.sfx(0.5, 'whoosh');
      const p = S.pop(chip(N('Rp200.000'), 28, '#fff', K.ink), 176, 262, S.at('p'), 'pop');
      const b = S.pop(burst(62) + `<g transform="translate(0 -17)">${T(L.sale, 18, '#fff')}</g><g transform="translate(0 12)">${T('25%', 34, '#fff')}</g>`, 318, 82, S.at('d'), 'win'); b.base.r = -30; S.to(b, S.at('d'), { r: 8 }, 0.6, 'back');
      S.draw(line('M98 266L254 258', K.red, 6), S.at('q', -0.3), 0.3); S.pop(ask, 318, 262, S.at('q'), 'pop'); S.pulse(p, S.at('q'), 1.05);
    },
    why2(S, L) { uses(S, L, ['tag', 'battery', 'rain'], K.red, T('%', 64, K.red)); },
    what(S) {
      const c = 23, x0 = 26, y0 = 45, sq = [];
      for (let r = 0; r < 10; r++) { const g = S.fade(Array.from({ length: 10 }, (_, k) => rect(k * c, 0, c - 3, c - 3, '#fff', 4)).join(''), x0, y0 + r * c, S.at('g', r * 0.12)); sq.push(g); }
      S.sfx(S.at('g'), 'n0'); S.sfx(S.at('g', 0.6), 'n2'); S.sfx(S.at('g', 1.2), 'n4');
      for (let i = 0; i < 25; i++) S.pop(rect(-10, -10, 20, 20, K.red, 4), x0 + (i % 5) * c + 10, y0 + Math.floor(i / 5) * c + 10, S.at('c', i * 0.05), i % 4 ? null : 'n' + i / 4);
      S.pop(T('%', 60, K.red), 325, 92, S.at('g')); const h = S.pop(T('/ 100', 28), 325, 142, S.at('g', 0.5)); S.hide(h, S.at('c', -0.1));
      S.pop(T('25%', 40, K.red), 325, 92, S.at('c')); S.hide(S.nodes[S.nodes.length - 3], S.at('c', -0.1));
      S.pop(T('25', 32), 325, 144, S.at('c', 0.5)); S.draw(line('M297 166H353', K.ink, 5), S.at('c', 0.7), 0.3); S.pop(T('100', 32), 325, 189, S.at('c', 0.9));
      S.draw(line(`M${x0 + 5 * c - 1.5} ${y0 - 6}V${y0 + 10 * c + 3}M${x0 - 6} ${y0 + 5 * c - 1.5}H${x0 + 10 * c + 3}`, K.ink, 5), S.at('e', -0.5), 0.6); S.sfx(S.at('e', -0.5), 'cut');
      S.pop(chip('= ¼', 34, K.yel, K.ink), 325, 248, S.at('e'), 'win');
    },
    how(S, L) {
      const x0 = 30, W = 340, y = 116, q = W / 4;
      const b = S.add(rect(0, 0, W, 66, K.mint, 10), { x: x0, y, o: 0 }); S.to(b, S.at('bar'), { o: 1 }, 0.3); S.sfx(S.at('bar'), 'whoosh');
      S.draw(line(`M${x0} ${y - 12}Q${x0} ${y - 26} ${x0 + 14} ${y - 26}H${x0 + W - 14}Q${x0 + W} ${y - 26} ${x0 + W} ${y - 12}`, K.ink, 4), S.at('bar', 0.4), 0.7);
      S.pop(T(N('100% = Rp200.000'), 27), 200, y - 54, S.at('bar', 0.9), 'pop');
      const red = S.add(rect(0, 0, q, 66, K.red, 10), { x: x0, y, o: 0 }); S.to(red, S.at('disc'), { o: 1 }, 0.3);
      S.draw(line([1, 2, 3].map((i) => `M${x0 + i * q} ${y}V${y + 66}`).join(''), '#fff', 6), S.at('cut'), 0.5); S.sfx(S.at('cut'), 'cut'); S.sfx(S.at('cut', 0.25), 'cut');
      for (let i = 0; i < 4; i++) { const n = S.pop(T('25%', 24), x0 + q * (i + 0.5), y + 33, S.at('cut', 0.5 + i * 0.18), 'n' + i); S.hide(n, S.at('one', -0.1)); S.pop(T(N('50.000'), 21), x0 + q * (i + 0.5), y + 33, S.at('one', i * 0.12), i ? null : 'pop'); }
      S.pop(chip(L.disc, Math.min(20, 128 / L.disc.length), K.red, '#fff', 88), x0 + q / 2, y + 92, S.at('disc'), 'pop');
      const a = S.at('ans'), xa = x0 + q + 4;
      S.draw(line(`M${xa} ${y + 78}Q${xa} ${y + 92} ${xa + 14} ${y + 92}H${x0 + W - 14}Q${x0 + W} ${y + 92} ${x0 + W} ${y + 78}`, K.teal, 5), a, 0.5);
      S.pop(T(L.pay, 22, K.teal), x0 + q * 2.5, y + 114, a); S.pop(chip(N('Rp150.000'), 34, K.teal), x0 + q * 2.5, y + 158, a, 'win');
    },
    try(S, L) { S.pop(T('10%', 72, K.red), 200, 84, S.at('a'), 'pop'); S.pop(T(N(`${L.of} Rp50.000`), 38), 200, 158, S.at('b'), 'pop'); S.pop(ask, 200, 234, S.at('o'), 'pop'); },
    ok(S, L) { ten(S, L, true); }, no(S, L) { ten(S, L, false); },
  };
  // batang 10 bagian; satu bagian = 10%
  function ten(S, L, ans) {
    const x0 = 30, w = 34, y = 124, k = ans ? S.at('n', 0.8) : S.at('k');
    S.pop(T(N(`10% ${L.of} Rp50.000`), 30), 200, 44, 0.01);
    S.pop(T(N('100% = Rp50.000'), 20), 200, 96, 0.4);
    S.add(rect(x0, y, w * 10, 60, K.mint, 8)); const r = S.add(rect(x0, y, w, 60, K.red, 8), { o: 0 }); S.to(r, k, { o: 1 }, 0.3); S.sfx(k, 'pop');
    S.draw(line(Array.from({ length: 9 }, (_, i) => `M${x0 + (i + 1) * w} ${y}V${y + 60}`).join(''), '#fff', 4), S.at('n'), 0.6); S.sfx(S.at('n'), 'cut');
    S.pop(T('10%', 20, K.red), x0 + w / 2 + 2, y + 80, k);
    S.draw(line(`M${x0 + w / 2} ${y + 98}V${y + 122}H${ans ? 118 : 164}`, K.red, 4), k + 0.3, 0.4);
    S.pop(ans ? chip(N('Rp5.000'), 34, K.teal) : ask, 200, y + 122, ans ? S.at('ans') : k + 0.6, ans ? 'win' : 'pop');
  }
})();
