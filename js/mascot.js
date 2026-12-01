/* Metiq — Meti, maskot gurita turquoise, dan teman-temannya.
 * Delapan lengan = alat hitung bawaan. Satu fungsi menggambar semua pose sebagai SVG,
 * jadi mengganti maskot cukup mengubah file ini.
 *   METIQ_MASCOT.svg('hello', { size: 160, float: true })
 *   METIQ_MASCOT.svg('cheer', { size: 120, who: 'tito' })   // teman Meti, didaftarkan di js/mascot-friends.js
 *   METIQ_MASCOT.face(44, 'happy', 'lumo')
 * Pose: normal, hello, ask, cheer, happy, think, sad, oops
 * Fungsi bersama (mata, mulut, bintang, tentakel, pose) dibuka lewat METIQ_MASCOT.KIT agar semua karakter satu gaya.
 */
(function () {
  const BODY = '#35e0bd', LIGHT = '#8cf5e0', SHADE = '#1db796', INK = '#04382e', CHEEK = '#ff9eb5';

  const POSES = {
    normal: { eyes: 'n', mouth: 'smile', arms: 'down' },
    hello: { eyes: 'n', mouth: 'open', arms: 'wave' },
    ask: { eyes: 'n', mouth: 'smile', arms: 'clip' },
    cheer: { eyes: 'sparkle', mouth: 'open', arms: 'cheer', confetti: true },
    happy: { eyes: 'happy', mouth: 'open', arms: 'down' },
    think: { eyes: 'n', look: [6, -6], mouth: 'flat', arms: 'think', mark: true },
    sad: { eyes: 'sad', mouth: 'frown', arms: 'down', tear: true },
    oops: { eyes: 'n', look: [0, 4], mouth: 'o', arms: 'down', sweat: true },
  };

  const tent = (d, w, c) => `<path d="${d}" fill="none" stroke="${c}" stroke-width="${w}" stroke-linecap="round" stroke-linejoin="round"/>`;
  const star = (x, y, r, c) => `<path d="M${x} ${y - r}L${x + r * 0.28} ${y - r * 0.28}L${x + r} ${y}L${x + r * 0.28} ${y + r * 0.28}L${x} ${y + r}L${x - r * 0.28} ${y + r * 0.28}L${x - r} ${y}L${x - r * 0.28} ${y - r * 0.28}Z" fill="${c}"/>`;

  function eye(cx, cy, kind, look) {
    const [dx, dy] = look || [0, 0];
    if (kind === 'happy') return `<path d="M${cx - 15} ${cy + 6}Q${cx} ${cy - 16} ${cx + 15} ${cy + 6}" fill="none" stroke="${INK}" stroke-width="6" stroke-linecap="round"/>`;
    const pupil = kind === 'sparkle'
      ? `<circle cx="${cx + dx}" cy="${cy + dy}" r="12.5" fill="${INK}"/>${star(cx + dx - 3, cy + dy - 4, 5.5, '#fff')}${star(cx + dx + 5, cy + dy + 5, 3, '#fff')}`
      : `<circle cx="${cx + dx}" cy="${cy + dy}" r="10.5" fill="${INK}"/><circle cx="${cx + dx - 3.5}" cy="${cy + dy - 3.5}" r="3.6" fill="#fff"/>`;
    return `<g class="mq-eye"><circle cx="${cx}" cy="${cy}" r="21" fill="#fff"/>${pupil}</g>`;
  }

  function mouth(kind) {
    if (kind === 'open') return `<path d="M85 106Q100 140 115 106Z" fill="${INK}" stroke="${INK}" stroke-width="4" stroke-linejoin="round"/><ellipse cx="100" cy="123" rx="7" ry="4.5" fill="${CHEEK}"/>`;
    if (kind === 'o') return `<ellipse cx="100" cy="118" rx="6.5" ry="8.5" fill="${INK}"/>`;
    if (kind === 'frown') return `<path d="M87 122Q100 108 113 122" fill="none" stroke="${INK}" stroke-width="5" stroke-linecap="round"/>`;
    if (kind === 'flat') return `<path d="M90 116Q100 120 110 114" fill="none" stroke="${INK}" stroke-width="5" stroke-linecap="round"/>`;
    return `<path d="M86 109Q100 125 114 109" fill="none" stroke="${INK}" stroke-width="5" stroke-linecap="round"/>`;
  }

  // Wajah dan efek pose yang sama untuk semua karakter: pipi, mata, alis sedih, mulut, air mata, keringat, tanda tanya, konfeti.
  // shade = warna bingkai tanda tanya (warna bayangan karakter)
  function features(pose, shade) {
    const p = POSES[pose] || POSES.normal;
    const look = p.look || [0, 0];
    return `
      <ellipse cx="54" cy="108" rx="10" ry="6.5" fill="${CHEEK}" opacity=".7"/><ellipse cx="146" cy="108" rx="10" ry="6.5" fill="${CHEEK}" opacity=".7"/>
      ${eye(74, 84, p.eyes, look)}${eye(126, 84, p.eyes, look)}
      ${p.eyes === 'sad' ? `<path d="M52 72L88 62M148 72L112 62" stroke="${INK}" stroke-width="5" stroke-linecap="round"/>` : ''}
      ${mouth(p.mouth)}
      ${p.tear ? '<path d="M64 108C58 118 60 126 66 126C72 126 74 118 64 108Z" fill="#7fd3ff"/>' : ''}
      ${p.sweat ? '<path d="M158 40C152 50 154 58 160 58C166 58 168 50 158 40Z" fill="#7fd3ff"/>' : ''}
      ${p.mark ? `<circle cx="172" cy="30" r="15" fill="#fff" stroke="${shade}" stroke-width="4"/><text x="172" y="38" text-anchor="middle" font-size="22" font-weight="900" fill="${INK}" font-family="Nunito,sans-serif">?</text>` : ''}
      ${p.confetti ? `${star(24, 34, 9, '#ffc800')}${star(178, 28, 8, '#ff7aa8')}${star(14, 98, 6, '#6ecbff')}${star(188, 96, 7, '#ffc800')}<circle cx="46" cy="14" r="4" fill="#ff7aa8"/><circle cx="154" cy="12" r="4" fill="#6ecbff"/>` : ''}`;
  }

  // Delapan lengan: empat di belakang (lebih gelap), empat di depan. Lengan luar berubah menurut pose.
  function arms(kind) {
    const back = [
      tent('M66 126C46 148 44 176 58 186', 17, SHADE), tent('M100 128C96 152 98 174 102 190', 17, SHADE),
      tent('M134 126C154 148 156 176 142 186', 17, SHADE), tent('M82 128C74 156 78 178 88 190', 16, SHADE),
    ].join('');
    const inL = tent('M80 126C66 150 70 180 90 184C101 186 104 175 95 172', 21, BODY);
    const inR = tent('M120 126C134 150 130 180 110 184C99 186 96 175 105 172', 21, BODY);
    const dotsL = '<circle cx="73" cy="156" r="3" fill="#b9fff0"/><circle cx="76" cy="170" r="3" fill="#b9fff0"/>';
    const dotsR = '<circle cx="127" cy="156" r="3" fill="#b9fff0"/><circle cx="124" cy="170" r="3" fill="#b9fff0"/>';
    const outL = tent('M52 118C24 126 14 158 36 172C50 178 62 168 54 160', 22, BODY);
    const outR = tent('M148 118C176 126 186 158 164 172C150 178 138 168 146 160', 22, BODY);
    let L = outL, R = outR, over = '';
    if (kind === 'wave') R = `<g class="mq-wave">${tent('M148 116C174 110 188 84 178 58C174 48 162 50 166 60', 22, BODY)}</g>`;
    if (kind === 'cheer') {
      L = `<g class="mq-cheerL">${tent('M52 116C26 106 12 78 22 52C26 42 38 46 34 56', 22, BODY)}</g>`;
      R = `<g class="mq-cheerR">${tent('M148 116C174 106 188 78 178 52C174 42 162 46 166 56', 22, BODY)}</g>`;
    }
    if (kind === 'think') R = tent('M148 120C170 132 150 146 124 128', 22, BODY);
    if (kind === 'clip') {
      L = tent('M52 118C30 124 20 146 30 160', 22, BODY);
      over = `<g transform="rotate(-8 56 150)"><rect x="30" y="118" width="52" height="64" rx="7" fill="#c8741a"/><rect x="36" y="127" width="40" height="49" rx="3" fill="#fff"/><rect x="47" y="114" width="18" height="10" rx="3" fill="#9a5a12"/>
        <path d="M41 138h30M41 147h30M41 156h22" stroke="#bfe9e0" stroke-width="3" stroke-linecap="round"/></g>${tent('M30 160C32 166 44 168 48 160', 17, BODY)}`;
      R = tent('M148 118C170 124 178 142 168 156', 22, BODY)
        + '<g transform="rotate(32 160 142)"><rect x="150" y="112" width="12" height="46" rx="2" fill="#ffd54a"/><path d="M150 158h12l-6 14z" fill="#f3d3a3"/><path d="M156 172l-2.4-4.8h4.8z" fill="#444"/><rect x="150" y="106" width="12" height="8" rx="2" fill="#ff9eb5"/></g>'
        + tent('M168 156C160 158 156 150 160 146', 15, BODY);
    }
    return `<g class="mq-arms">${back + L + R + inL + inR + dotsL + dotsR}</g>${over}`;
  }

  function head(pose) {
    return `
      <path class="mq-tuft" d="M100 26C94 8 114 2 112 16" fill="none" stroke="${SHADE}" stroke-width="7" stroke-linecap="round"/>
      <path d="M34 120C24 62 62 22 100 22S176 62 166 120C162 138 38 138 34 120Z" fill="${BODY}"/>
      <path d="M52 52C62 36 80 30 92 30" fill="none" stroke="${LIGHT}" stroke-width="9" stroke-linecap="round"/>
      <circle cx="140" cy="46" r="5" fill="${LIGHT}"/><circle cx="152" cy="62" r="3.2" fill="${LIGHT}"/><circle cx="48" cy="72" r="3.6" fill="${LIGHT}"/>
      <ellipse cx="100" cy="92" rx="66" ry="40" fill="${LIGHT}" opacity=".5"/>${features(pose, SHADE)}`;
  }

  // Gelembung kecil yang naik saat Meti muncul (animasi di css/duo.css); teman darat memakai kilau bintang
  const BUBBLES = '<g class="mq-bubbles"><circle class="b1" cx="30" cy="150" r="6"/><circle class="b2" cx="172" cy="140" r="5"/><circle class="b3" cx="96" cy="176" r="4"/><circle class="b4" cx="150" cy="172" r="3"/></g>';
  const SPARKLES = `<g class="mq-sparkles">${star(26, 150, 7, '#ffc800')}${star(176, 138, 6, '#ff7aa8')}${star(100, 184, 5, '#6ecbff')}${star(156, 176, 4, '#ffc800')}</g>`;

  // Karakter: Meti bawaan; teman lain didaftarkan lewat METIQ_MASCOT.register({ id, name, label, colors, body(pose), limbs(kind), face(pose), effects })
  const META = { id: 'meti', name: 'Meti', label: 'Meti si gurita', faceBox: '14 8 172 140' };
  const FRIENDS = {};
  // Four generated, consistent 3D character illustrations in a 2×2 transparent sprite sheet.
  const ART = 'assets/generated/mascot-friends.png';
  const ART_OFFSET = { meti: [0, 0], tito: [-512, 0], nahla: [0, -512], lumo: [-512, -512] };
  function art(who, x = 0, y = 0, size = 512) {
    const [ox, oy] = ART_OFFSET[who] || ART_OFFSET.meti;
    return `<svg x="${x}" y="${y}" width="${size}" height="${size}" viewBox="0 0 512 512" aria-hidden="true" focusable="false"><image href="${ART}" x="${ox}" y="${oy}" width="1024" height="1024" preserveAspectRatio="none"/></svg>`;
  }
  const pick = (who) => (who && FRIENDS[who]) || null;

  // enter: false = tanpa animasi muncul (dipakai saat maskot diganti pose di tengah soal)
  function svg(pose = 'normal', o = {}) {
    const p = POSES[pose] || POSES.normal, size = o.size || 140, enter = o.enter !== false, f = pick(o.who);
    const cls = `mq-mascot mq-illustrated mq-p-${pose}${f ? ' mq-who-' + f.id : ''}${enter ? ' mq-enter' : ''}${o.float ? ' mq-float' : ''}${o.motion ? ' mq-motion-' + (f ? f.id : 'meti') + '-' + o.motion : ''}${o.cls ? ' ' + o.cls : ''}`;
    const id = f ? f.id : 'meti', label = f ? f.label : 'Meti si gurita';
    const voiceAttrs = `data-mq-voice="${id}" role="button" tabindex="0" aria-label="Dengarkan suara ${f ? f.name : 'Meti'}" title="Ketuk untuk mendengar suara ${f ? f.name : 'Meti'}"`;
    if (o.art !== false) return `<svg class="${cls}" ${voiceAttrs} viewBox="0 0 200 200" width="${size}" height="${size}">${art(id, 0, 0, 200)}${enter ? (f && f.effects === 'bubbles' ? BUBBLES : SPARKLES) : ''}</svg>`;
    if (f) return `<svg class="${cls}" ${voiceAttrs} viewBox="0 0 200 200" width="${size}" height="${size}">${enter ? (f.effects === 'bubbles' ? BUBBLES : SPARKLES) : ''}${f.limbs(p.arms, 'back')}${f.body(pose)}${f.limbs(p.arms, 'front')}</svg>`;
    return `<svg class="${cls}" ${voiceAttrs} viewBox="0 0 200 200" width="${size}" height="${size}">${enter ? BUBBLES : ''}${arms(p.arms)}${head(pose)}</svg>`;
  }
  // Hanya kepala (untuk ikon kecil dan avatar)
  function face(size = 48, pose = 'normal', who) {
    const f = pick(who);
    if (!window.METIQ_MASCOT_DISABLE_ART) return `<svg class="mq-mascot mq-illustrated mq-face${f ? ' mq-who-' + f.id : ''}" viewBox="0 0 200 200" width="${size}" height="${size}" role="img" aria-label="${f ? f.name : 'Meti'}">${art(f ? f.id : 'meti', 0, 0, 200)}</svg>`;
    if (f) { const [, , w, h] = f.faceBox.split(' ').map(Number); return `<svg class="mq-mascot mq-face mq-who-${f.id}" viewBox="${f.faceBox}" width="${size}" height="${Math.round(size * h / w)}" role="img" aria-label="${f.name}">${f.face(pose)}</svg>`; }
    return `<svg class="mq-mascot mq-face" viewBox="14 8 172 140" width="${size}" height="${Math.round(size * 140 / 172)}" role="img" aria-label="Meti">${head(pose)}</svg>`;
  }
  function register(def) { FRIENDS[def.id] = def; if (!window.METIQ_MASCOT.friends.includes(def.id)) window.METIQ_MASCOT.friends.push(def.id); }

  const KIT = { INK, CHEEK, POSES, tent, star, eye, mouth, features, BUBBLES, SPARKLES };
  const VOICE_LINES = {
    meti: { line: 'Halo, teman-teman! Aku Meti. Yuk, belajar matematika sambil bermain!', gender: 'female', pitch: 1.32 },
    nahla: { line: 'Hai! Aku Nahla. Ayo temukan pola dan pecahkan teka-teki bersama!', gender: 'female', pitch: 1.3 },
    tito: { line: 'Halo! Aku Tito. Yuk, berhitung dan selesaikan tantangan bersama!', gender: 'male', pitch: 1.2 },
    lumo: { line: 'Hai, aku Lumo! Ayo jelajahi angka, waktu, dan bentuk bersama!', gender: 'male', pitch: 1.18 },
  };
  function say(id, retrying, line) {
    const cfg = VOICE_LINES[id] || VOICE_LINES.meti;
    if (!('speechSynthesis' in window) || typeof SpeechSynthesisUtterance === 'undefined') return;
    const synth = window.speechSynthesis;
    const voices = synth.getVoices().filter((v) => v.lang && /^id([-_]|$)/i.test(v.lang));
    if (!voices.length && !retrying && synth.addEventListener) {
      let finished = false;
      const retry = () => { if (finished) return; finished = true; clearTimeout(timer); synth.removeEventListener('voiceschanged', retry); say(id, true, line); };
      const timer = setTimeout(retry, 900);
      synth.addEventListener('voiceschanged', retry, { once: true });
      return;
    }
    const match = cfg.gender === 'female'
      ? /gadis|female|woman|zira|aria|jenny/i
      : /ardi|male|man|david|guy|andrew|mark/i;
    const voice = voices.find((v) => match.test(v.name)) || voices[0];
    if (!voice) return;
    synth.cancel();
    const utterance = new SpeechSynthesisUtterance(line || cfg.line);
    utterance.lang = voice.lang || 'id-ID'; utterance.voice = voice;
    utterance.rate = 1.04; utterance.pitch = Math.max(cfg.pitch, 1.48);
    synth.speak(utterance);
  }
  function mascotFromTarget(target) {
    const icon = target && target.closest && target.closest('[data-mq-voice]');
    if (!icon || !icon.closest('#app') || icon.closest('a,button,[role="link"],[role="menuitem"]')) return null;
    return icon;
  }
  document.addEventListener('click', (event) => {
    const icon = mascotFromTarget(event.target);
    if (icon) say(icon.dataset.mqVoice);
  });
  document.addEventListener('keydown', (event) => {
    if (event.key !== 'Enter' && event.key !== ' ') return;
    const icon = mascotFromTarget(event.target);
    if (icon) { event.preventDefault(); say(icon.dataset.mqVoice); }
  });
  window.METIQ_MASCOT = { name: 'Meti', svg, face, poses: Object.keys(POSES), friends: [], register, sayText: (id, line) => say(id, false, line), who: (id) => (id ? FRIENDS[id] || null : META), KIT };
})();
