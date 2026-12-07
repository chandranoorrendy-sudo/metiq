/* Metiq — efek suara sederhana dengan Web Audio (tanpa file suara).
 * Benar: dua nada naik. Salah: nada rendah lembut. Mahir: arpeggio. Tuntas dan tugas selesai: fanfare.
 * Bisa dimatikan; pilihan disimpan di perangkat.
 */
(function () {
  let ctx = null;
  const KEY = 'metiq_sound';
  const MUSIC_KEY = 'metiq_music';
  let musicAllowed = true, musicUnlocked = false, musicTimer = null, musicGain = null, musicNext = 0, musicStep = 0;
  const melody = [67, 0, 72, 0, 76, 72, 0, 74, 72, 0, 69, 0, 67, 0, 64, 0, 65, 0, 69, 0, 72, 69, 0, 67, 64, 0, 67, 0, 72, 67, 0, 65];
  const chords = [48, 45, 41, 43];
  const enabled = () => { try { return localStorage.getItem(KEY) !== '0'; } catch (e) { return true; } };
  const musicEnabled = () => { try { return localStorage.getItem(MUSIC_KEY) !== '0'; } catch (e) { return true; } };
  function audio() {
    if (!ctx) { const A = window.AudioContext || window.webkitAudioContext; if (!A) return null; ctx = new A(); }
    if (ctx.state === 'suspended') ctx.resume().catch(() => {});
    return ctx;
  }
  function tone(freq, at, dur, type = 'sine', vol = 0.18, glideTo) {
    const c = audio(); if (!c) return;
    const t = c.currentTime + at, o = c.createOscillator(), g = c.createGain();
    o.type = type;
    o.frequency.setValueAtTime(freq, t);
    if (glideTo) o.frequency.exponentialRampToValueAtTime(glideTo, t + dur);
    g.gain.setValueAtTime(0.0001, t);
    g.gain.exponentialRampToValueAtTime(vol, t + 0.015);
    g.gain.exponentialRampToValueAtTime(0.0001, t + dur);
    o.connect(g).connect(c.destination);
    o.start(t); o.stop(t + dur + 0.03);
  }
  const play = (fn) => { if (enabled()) { try { fn(); } catch (e) { /* suara tidak wajib */ } } };

  function musicNote(freq, at, dur, volume, type = 'sine') {
    const c = ctx, o = c.createOscillator(), g = c.createGain();
    o.type = type; o.frequency.setValueAtTime(freq, at);
    g.gain.setValueAtTime(0.0001, at);
    g.gain.exponentialRampToValueAtTime(volume, at + 0.035);
    g.gain.exponentialRampToValueAtTime(0.0001, at + dur);
    o.connect(g).connect(musicGain); o.start(at); o.stop(at + dur + 0.04);
  }
  function scheduleMusic() {
    if (!ctx || !musicGain || !musicAllowed || !musicEnabled() || ctx.state !== 'running') return;
    const stepSec = 60 / 82 / 2, now = ctx.currentTime;
    if (musicNext < now - 0.08) musicNext = now + 0.04;
    while (musicNext < now + 0.24) {
      const n = melody[musicStep % melody.length];
      if (n) musicNote(440 * Math.pow(2, (n - 69) / 12), musicNext, 0.38, 0.12, 'sine');
      if (musicStep % 8 === 0) {
        const root = chords[Math.floor(musicStep / 8) % chords.length];
        [root + 12, root + 16, root + 19].forEach((note) => musicNote(440 * Math.pow(2, (note - 69) / 12), musicNext, 1.65, 0.026, 'sine'));
      }
      musicNext += stepSec; musicStep++;
    }
  }
  function startMusic() {
    if (!musicEnabled() || !musicAllowed || !musicUnlocked || musicTimer) return;
    const c = audio(); if (!c) return;
    if (!musicGain) { musicGain = c.createGain(); musicGain.gain.value = 0; musicGain.connect(c.destination); }
    c.resume().then(() => {
      if (!musicEnabled() || !musicAllowed) return;
      musicGain.gain.cancelScheduledValues(c.currentTime);
      musicGain.gain.setTargetAtTime(0.72, c.currentTime, 0.8);
      musicNext = c.currentTime + 0.08; musicStep = 0;
      scheduleMusic(); musicTimer = setInterval(scheduleMusic, 100);
    }).catch(() => {});
  }
  function stopMusic() {
    if (musicTimer) { clearInterval(musicTimer); musicTimer = null; }
    if (musicGain && ctx) {
      musicGain.gain.cancelScheduledValues(ctx.currentTime);
      musicGain.gain.setTargetAtTime(0, ctx.currentTime, 0.16);
    }
    musicNext = 0; musicStep = 0;
  }
  function unlockMusic() { musicUnlocked = true; startMusic(); }
  document.addEventListener('pointerdown', unlockMusic, { passive: true });
  document.addEventListener('keydown', unlockMusic);
  // Musik latar berhenti saat aplikasi diminimalkan/ditinggalkan, lalu lanjut lagi
  // ketika aplikasi aktif — kecuali sedang di halaman soal atau musik dimatikan.
  document.addEventListener('visibilitychange', () => {
    if (document.hidden) stopMusic();
    else if (musicAllowed) startMusic();
  });

  window.MUSIC = {
    enabled: musicEnabled,
    label(on) { return window.METIQ_LANG === 'en' ? (on ? 'Mute background music' : 'Unmute background music') : (on ? 'Mute musik latar' : 'Unmute musik latar'); },
    toggle() {
      const on = !musicEnabled();
      try { localStorage.setItem(MUSIC_KEY, on ? '1' : '0'); } catch (e) {}
      if (on) startMusic(); else stopMusic();
      return on;
    },
    setQuestionMode(on) { musicAllowed = !on; if (on) stopMusic(); else startMusic(); },
  };

  window.SFX = {
    enabled,
    toggle() { const on = !enabled(); try { localStorage.setItem(KEY, on ? '1' : '0'); } catch (e) {} if (on) this.correct(); return on; },
    step() { play(() => { tone(880, 0, 0.09, 'sine', 0.06); tone(1320, 0.06, 0.12, 'sine', 0.045); }); },
    correct() { play(() => { tone(784, 0, 0.12, 'sine', 0.2); tone(1175, 0.09, 0.2, 'sine', 0.18); }); },
    wrong() { play(() => { tone(330, 0, 0.3, 'triangle', 0.15, 220); }); },
    levelUp() { play(() => { [523, 659, 784, 1047].forEach((f, i) => tone(f, i * 0.08, 0.18, 'sine', 0.16)); }); },
    mastered() { play(() => { [523, 659, 784, 1047, 784, 1047].forEach((f, i, a) => tone(f, i * 0.11, i === a.length - 1 ? 0.55 : 0.16, 'triangle', 0.2)); [262, 330, 392].forEach((f) => tone(f, 0.66, 0.7, 'sine', 0.07)); }); },
    task() { play(() => { [392, 523, 659, 784, 1047].forEach((f, i) => tone(f, i * 0.09, 0.2, 'square', 0.07)); [523, 659, 784].forEach((f) => tone(f, 0.5, 0.8, 'sine', 0.09)); }); },
  };
})();
