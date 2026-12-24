/* Metiq — pengantar bab: animasi singkat bersuara (kenapa, apa itu, caranya, coba).
 *   METIQ_INTRO.has('C')                      ada pengantar untuk bab ini?
 *   METIQ_INTRO.open('C', { onStart, onClose })   dipanggil dari ketukan pengguna supaya suara boleh berbunyi
 *   METIQ_INTRO.load()                        muat teks dan gambar lebih dulu (dipanggil saat halaman bab dibuka)
 * Teks dan waktu setiap kata: js/intro-<bahasa>.js, gambar: js/intro-pics.js dan js/intro-pics-en.js (keduanya dibuat tools/intro/buat-suara.py),
 * alat gambar: js/intro-draw.js, gambar khusus: js/intro-scenes.js. Semuanya baru dimuat saat diperlukan.
 * Gambar mengikuti waktu suara: setiap gerak dihitung dari detik ke-t, jadi jeda dan ulang selalu pas.
 */
(function () {
  const NS = 'http://www.w3.org/2000/svg';
  const LANG = window.METIQ_LANG === 'en' ? 'en' : 'id';
  const UI = {
    id: { steps: ['Kenapa?', 'Apa itu?', 'Caranya', 'Coba!'], close: 'Tutup', pause: 'Jeda', play: 'Putar', back: 'Ulangi bagian ini', next: 'Lanjut', mute: 'Matikan suara', unmute: 'Nyalakan suara', start: 'Mulai misi', again: 'Tonton lagi', label: 'Pengantar bab' },
    en: { steps: ['Why?', 'What is it?', 'How to', 'Try it!'], close: 'Close', pause: 'Pause', play: 'Play', back: 'Replay this part', next: 'Next', mute: 'Turn sound off', unmute: 'Turn sound on', start: 'Start mission', again: 'Watch again', label: 'Chapter intro' },
  }[LANG];
  const ORDER = ['why', 'why2', 'what', 'how', 'try'];
  const STEP = { why: 0, why2: 0, what: 1, how: 2, try: 3, ok: 3, no: 3, end: 3 };
  const TAIL = 0.7; // jeda setelah kalimat terakhir
  const text = () => window.METIQ_INTRO_TEXT || {};
  const LANGS = ['id', 'en']; // bahasa yang punya js/intro-<bahasa>.js dan audio/intro/<bahasa>
  const GRADES = /^([A-O]|2[A-P]|3[A-P]|4[A-P]|5[A-O]|6[A-N])$/; // SD kelas 1-6
  const VER = window.METIQ_ASSET_VERSION ? '?v=' + window.METIQ_ASSET_VERSION : '';
  let loading = null;
  function load() {
    if (loading) return loading;
    const one = (f) => new Promise((ok, no) => { const s = document.createElement('script'); s.src = `js/${f}.js${VER}`; s.onload = ok; s.onerror = () => { s.remove(); no(new Error(f)); }; document.head.appendChild(s); });
    loading = Promise.all([one('intro-' + LANG), one(LANG === 'en' ? 'intro-pics-en' : 'intro-pics'), one('intro-scenes')]).then(() => one('intro-draw')).catch((e) => { loading = null; throw e; });
    return loading;
  }
  // [teks, waktu kata (1/100 detik), isyarat, lama] menjadi bentuk yang dipakai pemutar
  function unpack(d) {
    if (d.ready) return d; d.ready = true;
    Object.keys(d.scenes).forEach((k) => {
      const [t, w, c, dur] = d.scenes[k], cues = {}; for (const n in c) cues[n] = c[n] / 100;
      d.scenes[k] = { text: t, cues, dur: dur / 100, words: [...t.matchAll(/[\p{L}\p{N}][\p{L}\p{N}\-'’]*/gu)].map((m, i) => [w[i] / 100, m.index, m.index + m[0].length]) };
    });
    return d;
  }
  const scenes = (window.METIQ_INTRO_SCENES = window.METIQ_INTRO_SCENES || {});
  const calm = () => matchMedia('(prefers-reduced-motion: reduce)').matches;

  /* ---------- Gerak ---------- */
  const EASE = {
    out: (p) => 1 - Math.pow(1 - p, 3),
    inout: (p) => (p < 0.5 ? 4 * p * p * p : 1 - Math.pow(-2 * p + 2, 3) / 2),
    back: (p) => 1 + 2.4 * Math.pow(p - 1, 3) + 1.4 * Math.pow(p - 1, 2),
    lin: (p) => p,
  };
  class Stage {
    constructor(svg, cues, dur) { this.svg = svg; this.cues = cues; this.dur = dur; this.nodes = []; this.sounds = []; }
    at(name, plus = 0) { return (this.cues[name] || 0) + plus; }
    // benda baru; base: x, y, s (skala), r (putar), o (tembus pandang), d (garis tergambar 0..1)
    add(html, base = {}, parent) {
      const el = document.createElementNS(NS, 'g'); el.innerHTML = html;
      (parent ? parent.el : this.svg).appendChild(el);
      const n = { el, base: { x: 0, y: 0, s: 1, r: 0, o: 1, d: 1, ...base }, keys: [] };
      if (base.d !== undefined) el.querySelectorAll('path,line').forEach((p) => { p.setAttribute('pathLength', 1); p.setAttribute('stroke-dasharray', '1 1'); });
      this.nodes.push(n); return n;
    }
    to(n, at, props, dur = 0.45, ease = 'out') { n.keys.push({ at, props, dur, ease: EASE[ease] }); return n; }
    // muncul memantul dari kecil
    pop(html, x, y, at, sound, parent) {
      const n = this.add(html, { x, y, s: 0, o: 0 }, parent);
      this.to(n, at, { o: 1 }, 0.12); this.to(n, at, { s: 1 }, 0.5, 'back');
      if (sound) this.sfx(at, sound);
      return n;
    }
    fade(html, x, y, at, parent) { return this.to(this.add(html, { x, y, o: 0 }, parent), at, { o: 1 }, 0.35); }
    draw(html, at, dur = 0.6, parent) { return this.to(this.add(html, { d: 0 }, parent), at, { d: 1 }, dur, 'inout'); }
    pulse(n, at, k = 1.18) { this.to(n, at, { s: k }, 0.18); return this.to(n, at + 0.2, { s: 1 }, 0.3); }
    hide(n, at) { return this.to(n, at, { o: 0 }, 0.25); }
    sfx(at, name) { this.sounds.push([at, name]); }
    render(t) {
      const still = calm();
      this.nodes.forEach((n) => {
        const v = { ...n.base };
        n.keys.forEach((k) => {
          if (t < k.at) return;
          const p = still ? 1 : k.ease(Math.min(1, (t - k.at) / k.dur));
          for (const key in k.props) v[key] += (k.props[key] - v[key]) * p;
        });
        const sig = `${v.x.toFixed(2)},${v.y.toFixed(2)},${v.r.toFixed(1)},${v.s.toFixed(3)},${v.o.toFixed(3)},${v.d.toFixed(3)}`;
        if (sig === n.sig) return; n.sig = sig;
        n.el.setAttribute('transform', `translate(${v.x} ${v.y}) rotate(${v.r}) scale(${Math.max(0, v.s)})`);
        n.el.setAttribute('opacity', Math.max(0, Math.min(1, v.o)));
        if (n.base.d === 0) n.el.querySelectorAll('path,line').forEach((p) => p.setAttribute('stroke-dashoffset', 1 - v.d));
      });
    }
  }

  /* ---------- Musik dan efek (Web Audio, lembut supaya suara tetap jelas) ---------- */
  let ac = null, bus = null, beat = 0, nextAt = 0;
  const pref = (k) => { try { return localStorage.getItem(k) !== '0'; } catch (e) { return true; } };
  function unlock() {
    const A = window.AudioContext || window.webkitAudioContext; if (!A) return;
    if (!ac) { ac = new A(); bus = ac.createGain(); bus.connect(ac.destination); }
    if (ac.state === 'suspended') ac.resume().catch(() => {});
  }
  function note(f, at, dur, vol, type = 'sine', glide) {
    if (!ac || ac.state !== 'running') return;
    const o = ac.createOscillator(), g = ac.createGain(), t = Math.max(at, ac.currentTime);
    o.type = type; o.frequency.setValueAtTime(f, t); if (glide) o.frequency.exponentialRampToValueAtTime(glide, t + dur);
    g.gain.setValueAtTime(0.0001, t); g.gain.exponentialRampToValueAtTime(vol, t + 0.012); g.gain.exponentialRampToValueAtTime(0.0001, t + dur);
    o.connect(g).connect(bus); o.start(t); o.stop(t + dur + 0.03);
  }
  const STEPS = [523, 587, 659, 784, 880, 1047, 1175, 1319];
  function sfx(name) {
    if (!ac || !pref('metiq_sound')) return;
    const t = ac.currentTime;
    if (name === 'pop') note(420, t, 0.12, 0.09, 'sine', 780);
    else if (name === 'whoosh') note(240, t, 0.3, 0.05, 'triangle', 620);
    else if (name === 'cut') note(1500, t, 0.09, 0.05, 'triangle', 500);
    else if (name === 'win') [523, 659, 784, 1047].forEach((f, i) => note(f, t + i * 0.09, 0.3, 0.09, 'triangle'));
    else if (name === 'oops') note(330, t, 0.3, 0.07, 'triangle', 240);
    else if (/^n\d$/.test(name)) note(STEPS[+name[1] % 8], t, 0.35, 0.09, 'triangle'); // n0..n7: nada naik saat membilang
  }
  const TUNE = [60, 0, 67, 64, 0, 67, 0, 0, 57, 0, 64, 60, 0, 64, 0, 0, 53, 0, 60, 57, 0, 60, 0, 0, 55, 0, 62, 59, 0, 62, 0, 0];
  function music() {
    if (!ac || ac.state !== 'running' || !pref('metiq_music')) return;
    if (nextAt < ac.currentTime) nextAt = ac.currentTime + 0.05;
    while (nextAt < ac.currentTime + 0.25) {
      const n = TUNE[beat++ % TUNE.length];
      if (n) note(440 * Math.pow(2, (n - 69) / 12), nextAt, 0.6, 0.022, 'triangle');
      nextAt += 0.3;
    }
  }

  /* ---------- Pemutar ---------- */
  const IC = {
    close: '<path d="M6 6l12 12M18 6L6 18"/>', pause: '<path d="M9 6v12M15 6v12"/>', play: '<path d="M8 5l11 7-11 7z" fill="currentColor"/>',
    back: '<path d="M5 12a7 7 0 1 0 2.2-5.1M5 4v4h4"/>', next: '<path d="M6 5l8 7-8 7zM18 5v14" fill="currentColor"/>',
    on: '<path d="M4 10v4h4l5 4V6L8 10z" fill="currentColor"/><path d="M16.5 9a4 4 0 0 1 0 6M19 6.5a8 8 0 0 1 0 11"/>', off: '<path d="M4 10v4h4l5 4V6L8 10z" fill="currentColor"/><path d="M17 10l4 4M21 10l-4 4"/>',
  };
  const ic = (n) => `<svg viewBox="0 0 24 24" width="24" height="24" fill="none" stroke="currentColor" stroke-width="2.4" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">${IC[n]}</svg>`;
  const optHTML = (o) => (/^\d+\/\d+$/.test(o) ? `<span class="mi-frac"><b>${o.split('/')[0]}</b><b>${o.split('/')[1]}</b></span>` : o);
  let cur = null;

  function open(id, opt = {}) {
    if (!text()[id] || !scenes[id]) return false;
    const data = unpack(text()[id]);
    if (cur) close(true);
    unlock();
    if ('speechSynthesis' in window) speechSynthesis.cancel();
    const root = document.createElement('div');
    root.className = `mi mi-${data.who}`; root.setAttribute('role', 'dialog'); root.setAttribute('aria-modal', 'true'); root.setAttribute('aria-label', `${UI.label}: ${data.title}`);
    root.innerHTML = `<div class="mi-in">
      <header class="mi-top"><button class="mi-btn" data-mi="close" aria-label="${UI.close}">${ic('close')}</button>
        <ol class="mi-steps">${UI.steps.map((s) => `<li><i><u></u></i><span>${s}</span></li>`).join('')}</ol>
        <button class="mi-btn" data-mi="mute"></button></header>
      <div class="mi-stage"><svg viewBox="0 0 400 320" aria-hidden="true"></svg></div>
      <div class="mi-opts" hidden></div>
      <div class="mi-talk"><span class="mi-who">${window.METIQ_MASCOT.svg('hello', { size: 104, who: data.who === 'meti' ? undefined : data.who, enter: false })}</span><p class="mi-cap"></p></div>
      <footer class="mi-ctl"><button class="mi-btn" data-mi="back" aria-label="${UI.back}">${ic('back')}</button>
        <button class="mi-btn mi-main" data-mi="toggle"></button>
        <button class="mi-btn" data-mi="next" aria-label="${UI.next}">${ic('next')}</button></footer>
      <div class="mi-end" hidden><button class="mi-go" data-mi="start">${UI.start}</button><button class="mi-again" data-mi="again">${UI.again}</button></div></div>`;
    root.querySelector('.mi-who svg').removeAttribute('data-mq-voice');
    ['role', 'tabindex', 'aria-label', 'title'].forEach((a) => root.querySelector('.mi-who svg').removeAttribute(a));
    root.querySelector('.mi-who svg').setAttribute('aria-hidden', 'true');
    document.body.appendChild(root);
    const audio = new Audio(); audio.preload = 'auto';
    cur = { id, data, opt, root, audio, from: document.activeElement, playing: false, t: 0, overflow: document.body.style.overflow };
    document.body.style.overflow = 'hidden';
    if (window.MUSIC) window.MUSIC.setQuestionMode(true);
    root.addEventListener('click', onClick);
    document.addEventListener('keydown', onKey, true);
    document.addEventListener('visibilitychange', onHide); window.addEventListener('hashchange', onLeave);
    setMute(false); root.querySelector('.mi-main').focus({ preventScroll: true });
    cur.last = performance.now(); cur.raf = requestAnimationFrame(tick);
    go('why');
    return true;
  }
  const src = (sid) => `audio/intro/${LANG}/${sid === 'end' ? 'end-' + cur.data.who : cur.id + '-' + sid}.mp3${VER}`;
  const $ = (s) => cur.root.querySelector(s);

  function go(sid) {
    const c = cur, sc = c.data.scenes[sid];
    const svg = $('.mi-stage svg'); svg.innerHTML = '';
    c.sid = sid; c.sc = sc; c.t = 0; c.prev = -1; c.done = false; c.sent = -1; c.word = -1;
    c.stage = new Stage(svg, sc.cues, sc.dur);
    (sid === 'end' ? scenes.end : scenes[c.id][sid])(c.stage, c.data.labels, c.data);
    c.stage.render(0);
    c.sents = []; const re = /[^.!?]+[.!?]+\s*/g; let m; while ((m = re.exec(sc.text))) c.sents.push([m.index, m.index + m[0].length]);
    const quiz = ['try', 'ok', 'no'].includes(sid), box = $('.mi-opts');
    if (sid === 'try') {
      box.innerHTML = c.data.options.map((o, i) => `<button data-opt="${i}">${optHTML(o)}</button>`).join('');
      box.classList.add('wait');
    } else if (sid !== 'no') box.querySelectorAll('button').forEach((b) => { b.disabled = true; });
    box.hidden = !quiz;
    $('.mi-end').hidden = sid !== 'end'; $('.mi-ctl').hidden = sid === 'end';
    cur.root.querySelectorAll('.mi-steps li').forEach((li, i) => { li.classList.toggle('on', i === STEP[sid]); li.querySelector('u').style.width = i < STEP[sid] || sid === 'end' ? '100%' : '0%'; });
    c.audioOn = false; c.audio.src = src(sid); play();
    const nx = ORDER[ORDER.indexOf(sid) + 1]; if (nx && ORDER.includes(sid)) { c.pre = new Audio(); c.pre.preload = 'auto'; c.pre.src = src(nx); }
  }
  function play() {
    const c = cur; c.playing = true; mainBtn();
    if (c.t < c.sc.dur) {
      // kalau suara gagal dimuat, animasi dan teks tetap jalan memakai jam biasa
      c.wait = performance.now() + 2500;
      const sid = c.sid;
      c.audio.play().then(() => { if (cur === c && c.sid === sid) c.audioOn = true; }).catch(() => { if (cur === c && c.sid === sid) c.wait = 0; });
    }
  }
  function pause() { cur.playing = false; cur.audio.pause(); cur.audioOn = false; mainBtn(); }
  function mainBtn() { const b = $('.mi-main'); b.innerHTML = ic(cur.playing ? 'pause' : 'play'); b.setAttribute('aria-label', cur.playing ? UI.pause : UI.play); }
  function setMute(m) { cur.audio.muted = m; if (bus) bus.gain.value = m ? 0 : 1; const b = $('[data-mi=mute]'); b.innerHTML = ic(m ? 'off' : 'on'); b.setAttribute('aria-label', m ? UI.unmute : UI.mute); }

  function tick(now) {
    const c = cur; if (!c) return;
    c.raf = requestAnimationFrame(tick);
    const dt = Math.min(1, (now - c.last) / 1000); c.last = now;
    if (!c.playing) return;
    if (!c.audioOn && c.t < c.sc.dur && now < c.wait) return; // tunggu suara siap
    c.t += dt;
    // setelah kata terakhir jam berjalan sendiri, supaya hening di ujung rekaman tidak menahan adegan
    if (c.audioOn && c.t < c.sc.dur && !c.audio.ended && c.audio.currentTime > 0) { const gap = c.audio.currentTime - c.t; c.t += Math.abs(gap) > 0.12 ? gap : gap * 0.1; }
    c.stage.render(c.t);
    c.stage.sounds.forEach(([at, n]) => { if (at > c.prev && at <= c.t) sfx(n); });
    c.prev = c.t; music(); caption(c);
    const end = c.sc.dur + TAIL, bar = cur.root.querySelectorAll('.mi-steps u')[STEP[c.sid]];
    const p = Math.min(1, c.t / end);
    if (c.sid === 'why') bar.style.width = `${p * 55}%`; else if (c.sid === 'why2') bar.style.width = `${55 + p * 45}%`; else if (c.sid === 'what' || c.sid === 'how') bar.style.width = `${p * 100}%`; else if (c.sid === 'try') bar.style.width = `${p * 50}%`;
    if (c.sid === 'try' && c.t >= c.stage.at('o')) $('.mi-opts').classList.remove('wait');
    if (c.t >= end && !c.done) {
      c.done = true;
      const i = ORDER.indexOf(c.sid);
      if (c.sid === 'ok') go('end');
      else if (i >= 0 && i < ORDER.length - 1) go(ORDER[i + 1]);
      else { c.playing = false; mainBtn(); }
    }
  }
  function caption(c) {
    const w = c.sc.words; let i = -1; while (i + 1 < w.length && w[i + 1][0] <= c.t) i++;
    if (i === c.word && c.sent >= 0) return; c.word = i;
    const pos = i < 0 ? 0 : w[i][1], s = Math.max(0, c.sents.findIndex(([a, b]) => pos >= a && pos < b)), box = $('.mi-cap');
    if (s !== c.sent) {
      c.sent = s; box.textContent = '';
      const [a, b] = c.sents[s]; let at = a;
      w.forEach(([, x, y], k) => { if (x < a || x >= b) return; box.append(c.sc.text.slice(at, x)); const e = document.createElement('span'); e.dataset.w = k; e.textContent = c.sc.text.slice(x, y); box.append(e); at = y; });
      box.append(c.sc.text.slice(at, b));
    }
    box.querySelectorAll('span').forEach((e) => { e.className = +e.dataset.w === i ? 'now' : +e.dataset.w < i ? 'said' : ''; });
    if (i >= 0 && !calm()) $('.mi-who').animate([{ transform: 'none' }, { transform: 'translateY(-4px) scale(1.02,.98)' }, { transform: 'none' }], { duration: 240, easing: 'ease-out' });
  }

  function answer(b) {
    const c = cur, right = +b.dataset.opt === c.data.answer;
    b.classList.add(right ? 'right' : 'wrong'); sfx(right ? 'win' : 'oops');
    if (!right) b.disabled = true;
    go(right ? 'ok' : 'no');
  }
  function onClick(e) {
    const o = e.target.closest('[data-opt]'); if (o && !o.disabled && !$('.mi-opts').classList.contains('wait')) { unlock(); return answer(o); }
    const b = e.target.closest('[data-mi]'); if (!b) return; unlock();
    const a = b.dataset.mi, c = cur;
    if (a === 'close') close();
    else if (a === 'mute') setMute(!c.audio.muted);
    else if (a === 'again') go('why');
    else if (a === 'start') { const f = c.opt.onStart; close(true); if (f) f(c.id); }
    else if (a === 'toggle') { if (c.playing) pause(); else if (c.done) go(c.sid); else play(); }
    // ketuk sekali mengulang bagian ini; kalau baru mulai, kembali ke bagian sebelumnya
    else if (a === 'back') { const i = ORDER.indexOf(c.sid); go(i < 0 ? 'try' : c.t < 1.5 && i > 0 ? ORDER[i - 1] : c.sid); }
    else if (a === 'next') { const i = ORDER.indexOf(c.sid); go(i < 0 || i === ORDER.length - 1 ? 'end' : ORDER[i + 1]); }
  }
  function onKey(e) {
    if (e.key === 'Escape') { e.preventDefault(); e.stopPropagation(); return close(); }
    if (e.key !== 'Tab') return;
    const f = [...cur.root.querySelectorAll('button')].filter((b) => !b.disabled && b.offsetParent), i = f.indexOf(document.activeElement);
    if (e.shiftKey ? i <= 0 : i === f.length - 1) { e.preventDefault(); f[e.shiftKey ? f.length - 1 : 0].focus(); }
  }
  function onHide() { if (cur && document.hidden && cur.playing) pause(); }
  function onLeave() { close(true); } // tombol kembali di HP
  function close(quiet) {
    const c = cur; if (!c) return; cur = null;
    cancelAnimationFrame(c.raf); c.audio.pause(); c.audio.removeAttribute('src'); c.root.remove();
    document.body.style.overflow = c.overflow;
    document.removeEventListener('keydown', onKey, true); document.removeEventListener('visibilitychange', onHide); window.removeEventListener('hashchange', onLeave);
    if (window.MUSIC) window.MUSIC.setQuestionMode(false);
    if (c.from && c.from.focus) c.from.focus({ preventScroll: true });
    if (!quiet && c.opt.onClose) c.opt.onClose(c.id);
  }

  window.METIQ_INTRO = { has: (id) => LANGS.includes(LANG) && GRADES.test(id), load, open, close,
    // untuk memeriksa gambar: tampilkan adegan pada detik tertentu lalu berhenti
    peek(sid, t) { go(sid); pause(); cur.t = t; cur.stage.render(t); caption(cur); if (sid === 'try') $('.mi-opts').classList.toggle('wait', t < cur.stage.at('o')); } };
})();
