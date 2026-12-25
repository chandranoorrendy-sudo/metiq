/* Lab: anak menebak, mencoba, menemukan polanya sendiri, lalu memakainya di soal baru.
 *   METIQ_LAB.of('B')            Lab untuk bab ini ({ id, title }) atau undefined
 *   METIQ_LAB.list()             semua Lab ({ id, title, unit, who, grade }) untuk halaman menu
 *   METIQ_LAB.icon               ikon labu kaca
 *   METIQ_LAB.open(kotak, id, { back, menu, onDone(hasil), mascot(who, mood, size) })
 * Teks: js/lab-teks.js dan js/en/lab-teks.js. Percobaan tiap bab: js/lab-bab.js. Rekaman: audio/lab/<bahasa>/ (tools/lab/buat-suara.py).
 * Kedua bahasa ada di berkas ini, jadi berkas ini tidak ikut diterjemahkan tools/i18n/build.js.
 */
(function () {
  const LANG = window.METIQ_LANG === 'en' ? 'en' : 'id', T = window.METIQ_LAB_TEXT;
  const U = {
    id: { steps: ['Tebak', 'Coba', 'Temukan', 'Pakai'], close: 'Keluar dari Lab', listen: 'Dengarkan lagi', next: 'Lanjut', finish: 'Selesai', hint: 'Petunjuk', record: 'Catat', turn: 'Putar', notes: 'Catatanku', guess: 'Tebakanmu', result: 'Hasil percobaan',
      full: 'terisi', empty: 'kosong', egg: 'Telur', rows: 'Baris', cols: 'Isi tiap baris', parts: 'Jumlah potongan', less: 'Kurangi', add: 'Tambah', chapter: 'Lanjut ke bab', more: 'Lab lainnya', again: 'Main lagi', found: 'Temuanmu', step: 'Tahap', of: 'dari', piece: 'Potongan',
      arr: (r, c) => `${r} baris, tiap baris ${c}`, dup: 'Yang ini sudah dicatat. Coba yang lain, ya.', seven: 'Coba 7 telur dulu, seperti di cerita.', square: 'Baris dan isinya sama. Coba dua bilangan yang berbeda.', short: 'Masih kurang panjang. Warnai lagi.', long: 'Terlalu panjang. Kurangi warnanya.', odd: (n) => `Dengan ${n} potongan, tidak ada yang pas. Ubah jumlah potongannya.`, no: 'Belum tepat.', vary: 'Hasilnya sejenis semua. Coba angka yang jauh berbeda.' },
    en: { steps: ['Guess', 'Try', 'Discover', 'Use it'], close: 'Leave the Lab', listen: 'Listen again', next: 'Next', finish: 'Finish', hint: 'Hint', record: 'Record', turn: 'Turn', notes: 'My notes', guess: 'Your guess', result: 'Test result',
      full: 'full', empty: 'empty', egg: 'Eggs', rows: 'Rows', cols: 'In each row', parts: 'Number of pieces', less: 'Fewer', add: 'More', chapter: 'Go to the chapter', more: 'More Labs', again: 'Play again', found: 'Your discovery', step: 'Step', of: 'of', piece: 'Piece',
      arr: (r, c) => `${r} ${r === 1 ? 'row' : 'rows'} of ${c}`, dup: 'You already recorded this one. Try another.', seven: 'Try 7 eggs first, like in the story.', square: 'Both numbers are the same. Try two different numbers.', short: 'Still too short. Color some more.', long: 'Too long. Color fewer pieces.', odd: (n) => `With ${n} pieces, nothing fits exactly. Change the number of pieces.`, no: 'Not quite.', vary: 'These results are all alike. Try a very different number.' },
  }[LANG];
  const L = (id, en) => (LANG === 'en' ? en : id);
  // answer = urutan jawaban benar; pilihan "find" dan "use" diacak saat Lab dibuka
  const LABS = {
    ten: { unit: 'B', who: 'tito', grade: 1, start: { n: 5 }, guess: ['2', '3', '4'], real: 1,
      find: L(['Berkurang 1', 'Bertambah 1', 'Tetap sama'], ['1 fewer', '1 more', 'Stays the same']), use: ['2', '1', '3'] },
    kali: { unit: '3E', who: 'meti', grade: 3, start: { r: 4, c: 3 }, guess: L(['Kue cokelat', 'Kue keju', 'Sama banyak'], ['Chocolate', 'Cheese', 'The same']), real: 2,
      find: L(['Tetap sama', 'Jadi lebih banyak', 'Jadi lebih sedikit'], ['Stays the same', 'Gets bigger', 'Gets smaller']), use: ['42', '36', '49'] },
    bagi: { unit: '4H', who: 'nahla', grade: 4, start: { d: 4, n: 0 }, guess: L(['Adi', 'Budi', 'Sama banyak'], ['Adi', 'Budi', 'The same']), real: 2,
      find: L(['Atas dan bawah dikali bilangan yang sama', 'Atas dan bawah ditambah bilangan yang sama', 'Hanya angka bawah yang dikali'], ['Multiply top and bottom by the same number', 'Add the same number to top and bottom', 'Multiply only the bottom number']), use: ['2', '1', '4'] },
  };
  const ICON = '<svg class="lab-ic" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M7 14.5h10l2.3 4.2A1.5 1.5 0 0 1 18 21H6a1.5 1.5 0 0 1-1.3-2.3z" fill="currentColor" fill-opacity=".25" stroke="none"/><path d="M8.5 3h7M10 3v6L4.7 18.7A1.5 1.5 0 0 0 6 21h12a1.5 1.5 0 0 0 1.3-2.3L14 9V3M7 14.5h10"/><circle cx="10.5" cy="17.7" r=".6" fill="currentColor"/><circle cx="14" cy="18" r=".6" fill="currentColor"/></svg>';
  const GOAL = 3;
  // Lab tiap bab: percobaan dari lab-bab.js, teks dari lab-teks.js
  const { BAB, F, quiet } = window.METIQ_LAB_BAB(LANG === 'en');
  Object.keys(T.bab).forEach((k) => {
    const X = BAB[k], t = T.bab[k], g = t[2].split('|'); if (!X) return;
    T[k] = { title: t[0], guess: t[1], try: t[3] || T.all.try, more: T.all.more, find: t[5], findNo: T.all.findNo, use: t[7], hint1: t[9], hint2: t[10], hint3: T.all.hint3, done: t[11] };
    LABS[k] = Object.assign(X, { bab: true, shared: { try: !t[3], more: 1, findNo: 1, hint3: 1 }, labels: t[4].split('|'), guess: g.map((x) => x.replace('*', '')), real: g.findIndex((x) => x.endsWith('*')), find: t[6].split('|'), useOpts: t[8].split('|') });
  });
  const shown = (t) => (Array.isArray(t) ? t[0] : t);
  const frac = (n, d) => `<span class="lab-fr"><b>${n}</b><b>${d}</b></span>`;
  const rich = (t) => t.replace(/(\d+)\/(\d+)/g, (_, n, d) => frac(n, d));
  const mix = (n) => { const a = [0, 1, 2].slice(0, n); for (let i = n - 1; i > 0; i--) { const j = Math.floor(Math.random() * (i + 1)); [a[i], a[j]] = [a[j], a[i]]; } return a; };
  const soundOn = () => { try { return localStorage.getItem('metiq_sound') !== '0'; } catch (e) { return true; } };

  let C = null, audio = null, queue = [];
  function hush() { queue = []; if (audio) { audio.onended = audio.onerror = null; audio.pause(); audio = null; } }
  function say(...names) {
    hush(); if (!soundOn()) return;
    const v = window.METIQ_ASSET_VERSION ? '?v=' + window.METIQ_ASSET_VERSION : '';
    const X = LABS[C.id], file = (n) => (X.bab && n.startsWith('all-') ? `${X.who}-${n.slice(4)}` : X.bab && X.shared[n] ? `${X.who}-${n}` : `${C.id}-${n}`);
    queue = names.map((n) => `audio/lab/${LANG}/${file(n)}.mp3${v}`);
    const step = () => { const src = queue.shift(); if (!src) { audio = null; return; } audio = new Audio(src); audio.onended = audio.onerror = step; const p = audio.play(); if (p) p.catch(() => {}); };
    step();
  }
  addEventListener('hashchange', () => { hush(); C = null; });
  document.addEventListener('visibilitychange', () => { if (document.hidden) hush(); });

  /* ---------- Gambar ---------- */
  const egg = '<svg viewBox="0 0 40 40" aria-hidden="true"><path d="M20 5c7 0 12 10 12 17a12 12 0 0 1-24 0C8 15 13 5 20 5z" fill="#ffd9a0" stroke="#d99a4e" stroke-width="2"/><path d="M15 14c1-2 3-4 5-4" stroke="#fff" stroke-width="2.6" stroke-linecap="round" fill="none"/></svg>';
  const ball = '<svg viewBox="0 0 40 40" aria-hidden="true"><circle cx="20" cy="20" r="13" fill="#5b9df5" stroke="#2f6fc9" stroke-width="2"/><circle cx="15" cy="15" r="3.4" fill="#fff"/></svg>';
  function tenPic(n, tap, item) {
    return `<div class="lab-ten"${tap ? '' : ` role="img" aria-label="${n} ${U.full}, ${10 - n} ${U.empty}"`}>${Array.from({ length: 10 }, (_, i) => (tap ? `<button data-lab="cell" data-v="${i}" aria-label="${U.egg} ${i + 1}" aria-pressed="${i < n}">${i < n ? item : ''}</button>` : `<span>${i < n ? item : ''}</span>`)).join('')}</div>`;
  }
  function tray(r, c, color, cls) {
    const g = 24, dots = []; for (let i = 0; i < r; i++) for (let j = 0; j < c; j++) dots.push(`<circle cx="${j * g + 18}" cy="${i * g + 18}" r="8.6" fill="${color}"/><circle cx="${j * g + 15.5}" cy="${i * g + 15}" r="2.2" fill="#fff" opacity=".6"/>`);
    const w = c * g + 12, h = r * g + 12;
    return `<svg class="lab-tray ${cls || ''}" viewBox="0 0 ${w} ${h}" style="width:${w * 1.15}px" role="img" aria-label="${U.arr(r, c)}"><rect x="1.5" y="1.5" width="${w - 3}" height="${h - 3}" rx="10" fill="#fff" stroke="#cfe0dc" stroke-width="3"/>${dots.join('')}</svg>`;
  }
  function bar(n, d, o) {
    o = o || {};
    const cells = Array.from({ length: d }, (_, i) => { const on = i < n; return o.tap ? `<button class="${on ? 'on' : ''}" data-lab="piece" data-v="${i}" aria-label="${U.piece} ${i + 1}" aria-pressed="${on}"></button>` : `<i class="${on ? 'on' : ''}"></i>`; }).join('');
    return `<div class="lab-row"><span class="lab-lab">${o.label || frac(n, d)}</span><div class="lab-bar${o.tap ? ' tap' : ''}"${o.tap ? '' : ` role="img" aria-label="${n}/${d}"`} style="${o.mark ? `--m:${o.mark * 100}%` : ''}">${cells}${o.mark ? '<u></u>' : ''}</div></div>`;
  }
  const stepper = (label, k, v) => `<div class="lab-step"><span>${label}</span><button data-lab="dec" data-v="${k}" aria-label="${U.less}: ${label}">−</button><b>${v}</b><button data-lab="inc" data-v="${k}" aria-label="${U.add}: ${label}">+</button></div>`;

  const PIC = {
    ten: {
      story: () => `<div class="lab-eggs" role="img" aria-label="7 ${U.egg}">${egg.repeat(7)}</div>`, // tanpa kotak supaya anak menebak dulu
      play: (v) => `${tenPic(v.n, true, egg)}<p class="lab-count"><b>${v.n}</b> ${U.full} · <b>${10 - v.n}</b> ${U.empty}</p><div class="lab-steps">${stepper(U.egg, 'n', v.n)}</div>`,
      note: (x) => `${x} + ${10 - x} = 10`, help: () => tenPic(8, false, ball),
    },
    kali: {
      story: () => `<div class="lab-two">${tray(4, 3, '#8a5a3c')}${tray(3, 4, '#f2b632')}</div>`,
      play: (v, log) => `<div class="lab-traybox">${tray(v.r, v.c, '#8a5a3c', 'now')}</div><p class="lab-count">${U.arr(v.r, v.c)}</p>${log.length ? `<div class="lab-steps">${stepper(U.rows, 'r', v.r)}${stepper(U.cols, 'c', v.c)}</div>` : ''}`,
      note: ([r, c]) => `${r} × ${c} = ${r * c}<br>${c} × ${r} = ${r * c}`, help: () => `<div class="lab-two">${tray(7, 6, '#8a5a3c')}${tray(6, 7, '#8a5a3c')}</div>`,
    },
    bagi: {
      story: () => bar(0, 2, { label: 'Adi' }) + bar(0, 4, { label: 'Budi' }),
      play: (v, log) => `${bar(1, 2)}${bar(v.n, v.d, { tap: true, mark: 0.5 })}${log.length ? `<div class="lab-steps">${stepper(U.parts, 'd', v.d)}</div>` : ''}`,
      note: (d) => `${frac(1, 2)} = ${frac(d / 2, d)}`, help: () => bar(1, 3) + bar(0, 6, { label: frac('?', 6), mark: 1 / 3 }),
    },
  };
  const first = (X) => Object.assign(Object.fromEntries(Object.entries(X.v).map(([k, a]) => [k, a[0]])), X.start);
  Object.entries(BAB).forEach(([k, X]) => {
    X.first = first(X); if (!T[k]) return;
    const show = (n, x) => (X.show ? X.show(n, x) : F(x));
    PIC[k] = { story: () => quiet(() => (X.guess0 ? X.guess0() : X.pic(first({ v: X.v })))), note: (x) => rich(x.t), help: () => quiet(() => (X.help ? X.help() : X.pic(X.use))),
      play: (v) => `${X.pic(v)}<div class="lab-steps">${Object.keys(X.v).map((n, i) => stepper(X.labels[i], n, show(n, v[n]))).join('')}</div>` };
  });
  // hasil menekan Catat/Putar: [catatan] atau pesan untuk anak
  function measure() {
    const v = C.v, X = LABS[C.id];
    if (X.bab) {
      const bad = X.ok && X.ok(v); if (bad) return bad;
      const x = { t: X.note(v), k: X.kind ? X.kind(v) : 0, o: Object.keys(X.v).reduce((s, n) => s * 1e5 + v[n] + 100, 0) };
      return C.log.some((y) => y.t === x.t) ? U.dup : X.kind && C.log.length === GOAL - 1 && C.log.every((y) => y.k === x.k) ? U.vary : [x];
    }
    if (C.id === 'ten') return !C.log.length && v.n !== 7 ? U.seven : C.log.includes(v.n) ? U.dup : [v.n];
    if (C.id === 'kali') return v.r === v.c ? U.square : C.log.some(([a, b]) => (a === v.r && b === v.c) || (a === v.c && b === v.r)) ? U.dup : [[v.r, v.c]];
    if (v.d % 2) return U.odd(v.d);
    return v.n * 2 < v.d ? U.short : v.n * 2 > v.d ? U.long : C.log.includes(v.d) ? U.dup : [v.d];
  }

  /* ---------- Layar ---------- */
  const next = (label) => `<button class="mq-btn lab-next" data-lab="next">${label || U.next}</button>`;
  const opts = (list, order, act) => `<div class="lab-opts ${list.some((x) => x.length > 16) ? 'long' : ''}">${order.map((i) => `<button data-lab="${act}" data-v="${i}" class="${C.pick === i ? (C.ok ? 'right' : 'wrong') : ''}" ${C.ok || C.bad.includes(i) ? 'disabled' : ''}>${rich(list[i])}</button>`).join('')}</div>`;
  const notes = () => `<section class="lab-notes"><h2>📒 ${U.notes} <span>${Math.min(C.log.length, GOAL)}/${GOAL}</span></h2><ol>${Array.from({ length: Math.max(GOAL, C.log.length) }, (_, i) => `<li class="${C.log[i] !== undefined ? 'on' : ''}">${C.log[i] !== undefined ? PIC[C.id].note(C.log[i]) : '&nbsp;'}</li>`).join('')}</ol></section>`;
  function draw() {
    const X = LABS[C.id], P = PIC[C.id], s = C.step, t = T[C.id];
    let pic = '', ctl = '', msg = C.msg || shown(t[C.line]);
    if (s === 0) { pic = P.story(); ctl = opts(X.guess, [0, 1, 2], 'guess'); }
    if (s === 1) { pic = P.play(C.v, C.log); ctl = `${C.log.length >= GOAL ? next() : ''}<button class="mq-btn ${C.log.length >= GOAL ? 'ghost' : ''}" data-lab="measure">${C.id === 'kali' ? '↻ ' + U.turn : '✏️ ' + U.record}</button>${notes()}`; }
    if (s === 2) { if (C.id === 'ten') pic = P.play(C.v, C.log); ctl = notes() + opts(X.find, C.mixF, 'find') + (C.ok ? `<div class="lab-cmp"><span>${U.guess}<b>${rich(X.guess[C.guess])}</b></span><span>${U.result}<b>${rich(X.guess[X.real])}</b></span></div>${next()}` : ''); }
    if (s === 3) { pic = C.hints >= 3 ? P.help() : ''; ctl = opts(X.useOpts || X.use, C.mixU, 'use') + (C.ok ? next(U.finish) : C.hints < 3 ? `<button class="lab-hint" data-lab="hint">💡 ${U.hint} ${C.hints + 1}/3</button>` : ''); }
    if (s === 4) { ctl = `<section class="lab-notes"><h2>${ICON} ${U.found}</h2><ol>${C.log.slice(0, GOAL).map((x) => `<li class="on">${P.note(x)}</li>`).join('')}</ol></section><a class="mq-btn" href="${C.o.back}">${C.o.menu ? U.more : U.chapter}</a><button class="mq-btn ghost" data-lab="again">${U.again}</button>`; }
    const act = document.activeElement, keep = act && C.box.contains(act) && act.dataset.lab ? `[data-lab="${act.dataset.lab}"]${act.dataset.v !== undefined ? `[data-v="${act.dataset.v}"]` : ''}` : '';
    C.box.innerHTML = `<div class="lab lab-${X.who}"><header class="lab-top"><a class="lab-x" href="${C.o.back}" aria-label="${U.close}">✕</a>
        <ol class="lab-prog" aria-label="${U.step} ${Math.min(s + 1, 4)} ${U.of} 4">${U.steps.map((x, i) => `<li class="${i < s ? 'done' : i === s ? 'on' : ''}"><i></i>${x}</li>`).join('')}</ol></header>
      <main class="lab-main"><h1>${t.title}</h1>
        <div class="lab-say"><span class="lab-who">${C.o.mascot(X.who, s === 4 || C.ok ? 'cheer' : 'happy', 84)}</span><p aria-live="polite">${rich(msg)}</p><button class="lab-ear" data-lab="listen" aria-label="${U.listen}">🔊</button></div>
        ${pic ? `<div class="lab-pic">${pic}</div>` : ''}${ctl}</main></div>`;
    const back = keep && C.box.querySelector(keep); if (back && !back.disabled) back.focus({ preventScroll: true });
  }
  function line(name, extra) { C.line = name; C.msg = ''; say(...(extra ? [extra, name] : [name])); }
  function enter(step) { Object.assign(C, { step, pick: null, ok: false, bad: [] }); }

  function click(e) {
    const el = e.target.closest('[data-lab]'); if (!el || !C || !C.box.contains(el)) return;
    const a = el.dataset.lab, v = el.dataset.v, X = LABS[C.id], SFX = window.SFX; let top = false;
    if (a === 'listen') return say(C.line);
    if (a === 'again') return open(C.box, C.id, C.o);
    if (a === 'guess') { C.guess = +v; enter(1); line('try', 'all-saved'); top = true; }
    else if (a === 'cell' || a === 'piece') { const i = +v; C.v.n = i === C.v.n - 1 ? i : i + 1; C.msg = ''; }   // isi sampai sini; mengetuk yang terakhir mengosongkannya
    else if (a === 'inc' || a === 'dec') {
      const lim = X.bab ? X.v[v].slice(1) : { n: [0, 10], r: [1, 6], c: [1, 6], d: [3, 10] }[v]; C.msg = '';
      C.v[v] = Math.max(lim[0], Math.min(lim[1], C.v[v] + (a === 'inc' ? 1 : -1) * (lim[2] || 1))); if (v === 'd' && C.id === 'bagi') C.v.n = 0;
    } else if (a === 'measure') {
      if (C.busy) return;
      const m = measure();
      if (!Array.isArray(m)) { C.msg = m; hush(); }
      else {
        const add = () => { C.busy = false; C.log.push(m[0]); if (C.id === 'kali') [C.v.r, C.v.c] = [C.v.c, C.v.r]; SFX.correct(); if (C.log.length === 1) line('more'); else C.msg = ''; draw(); };
        const tr = C.box.querySelector('.lab-tray.now');
        if (!tr || matchMedia('(prefers-reduced-motion: reduce)').matches) return add();
        C.busy = true; tr.classList.add('spin'); const me = C; setTimeout(() => { if (C === me) add(); }, 620); return;
      }
    } else if (a === 'find' || a === 'use') {
      C.pick = +v; C.ok = C.pick === 0;
      if (C.ok) { if (!C.bad.length && (a === 'find' || !C.hints)) C.first++; SFX.correct(); C.msg = T.all.ok; say('all-ok'); }
      else { C.bad.push(C.pick); SFX.wrong(); if (a === 'find') line('findNo'); else { C.hints = Math.min(3, C.hints + 1); line('hint' + C.hints); } C.msg = `${U.no} ${shown(T[C.id][C.line])}`; }
    } else if (a === 'hint') { C.hints++; line('hint' + C.hints); }
    else if (a === 'next') {
      top = true;
      if (C.step === 1) { C.log.sort((a, b) => (a.t ? a.o - b.o : a - b || 0)); enter(2); line('find'); } else if (C.step === 2) { enter(3); line('use'); }
      else { enter(4); line('done'); SFX.levelUp(); if (C.o.onDone) C.o.onDone({ id: C.id, stars: 1 + C.first, ms: Date.now() - C.t0 }); }
    }
    draw(); if (top) scrollTo(0, 0);
  }
  function open(box, id, o) {
    if (!LABS[id]) return false;
    if (box.labClick) box.removeEventListener('click', box.labClick); box.labClick = click; box.addEventListener('click', click);
    C = { id, box, o, step: 0, guess: null, v: { ...(LABS[id].first || LABS[id].start) }, log: [], hints: 0, first: 0, pick: null, ok: false, bad: [], mixF: mix(3), mixU: mix(3), t0: Date.now() };
    line('guess'); draw(); return true;
  }
  const of = (unit) => { const id = Object.keys(LABS).find((k) => LABS[k].unit === unit); return id && { id, title: T[id].title }; };
  const list = () => Object.keys(LABS).map((id) => ({ id, title: T[id].title, unit: LABS[id].unit, who: LABS[id].who, grade: LABS[id].grade }));
  window.METIQ_LAB = { of, list, open, icon: ICON, unitOf: (id) => LABS[id] && LABS[id].unit };
})();
