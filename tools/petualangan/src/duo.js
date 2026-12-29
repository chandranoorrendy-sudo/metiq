// Main berdua: menjaga dua HP tetap sama. Kebenaran ada di server (duo_sync, isinya hanya bertambah);
// Realtime hanya membawa gerak tokoh, tombol gambar, dan ketukan "ada kabar". Bila Realtime putus, server ditanya setiap beberapa detik.
export const SAY = ['👋', '🙌', '🆘', '✋', '👏', '🙏', '👍', '👎'];
export function createNet(D, room, { onRoom, onPos, onSay, onEnd, onLine }) {
  let dead = false, add = {}, flying = false, last = 0, fails = 0, ws = null, up = false, ref = 0, retry = 0, beat = 0, at = null, sent = 0, hero = room.side ? room.hero : null; const topic = 'realtime:duo-' + room.channel;
  const merge = (a, b) => { for (const k in b) a[k] = Array.isArray(b[k]) && k !== 'at' ? [...new Set([...(a[k] || []), ...b[k]])] : b[k]; return a; };
  async function sync() {
    if (dead || flying) return; flying = true; last = Date.now(); const mine = add; add = {}; const had = Object.keys(mine).length > 0;
    try { const r = await D.duo.sync(room.id, hero, at ? { ...mine, at } : mine); if (dead) return; if (fails >= 2) onLine(true); fails = 0; if (had) cast('n', 1); onRoom(r); }
    catch (e) { if (dead) return; if (e.status >= 400 && e.status < 500 && e.status !== 408 && e.status !== 429) { end(e.message); return; } add = merge(mine, add); if (++fails === 2) onLine(false); } // jaringan putus: kabar disimpan dan dicoba lagi
    finally { flying = false; }
  }
  const end = (m) => { close(); onEnd(m); };
  /* ---------- Realtime (protokol 1.0.0) ---------- */
  const put = (t, event, payload) => { if (ws && ws.readyState === 1) ws.send(JSON.stringify({ topic: t, event, payload, ref: String(++ref) })); };
  function cast(k, v) { if (up) { put(topic, 'broadcast', { type: 'broadcast', event: 'm', payload: { s: room.side, k, v } }); return true; } return false; }
  function open() {
    if (dead || !D.duo.live) return; try { ws = new WebSocket(D.duo.live); } catch (e) { ws = null; return; } const w = ws;
    w.onopen = () => { beat = Date.now(); put(topic, 'phx_join', { config: { broadcast: { ack: false, self: false }, presence: { enabled: false }, postgres_changes: [], private: false } }); };
    w.onmessage = (e) => { let m; try { m = JSON.parse(e.data); } catch (x) { return; } if (dead || m.topic !== topic) return; if (m.event === 'phx_reply') { const ok = m.payload && m.payload.status === 'ok'; if (ok && !up) { up = true; retry = 0; cast('n', 1); } else if (!ok) w.close(); return; } if (m.event === 'phx_error' || m.event === 'phx_close') return w.close(); if (m.event !== 'broadcast') return;
      const p = m.payload && m.payload.payload; if (!p || p.s !== 1 - room.side) return; if (p.k === 'p' && Array.isArray(p.v) && p.v.length < 40 && p.v.every((n) => Number.isFinite(n) && Math.abs(n) <= 80)) onPos(p.v); else if (p.k === 'e' && SAY[p.v]) onSay(p.v); else if (p.k === 'n') last = Math.min(last, Date.now() - 11500); };
    w.onclose = () => { if (ws !== w) return; ws = null; up = false; if (!dead) { retry++; timer(open, Math.min(30000, 1500 * retry)); } }; w.onerror = () => {};
  }
  const timers = new Set(), timer = (f, ms) => { const i = setTimeout(() => { timers.delete(i); if (!dead) f(); }, ms); timers.add(i); };
  const iv = setInterval(() => { const now = Date.now(); if (Object.keys(add).length ? now - last > (fails ? 3000 : 0) : now - last > (up ? 12000 : 3500)) sync(); if (ws && now - beat > 25000) { beat = now; put('phoenix', 'heartbeat', {}); } }, 500);
  const wake = () => { if (!document.hidden) { last = 0; if (!ws) open(); } }; document.addEventListener('visibilitychange', wake); addEventListener('online', wake);
  function close() { if (dead) return; dead = true; clearInterval(iv); timers.forEach(clearTimeout); document.removeEventListener('visibilitychange', wake); removeEventListener('online', wake); if (ws) { ws.onclose = null; ws.close(); ws = null; } }
  open();
  return {
    get up() { return up; }, get offline() { return fails >= 2; }, push(o) { merge(add, o); sync(); }, sync, hero(w) { hero = w; sync(); }, say(i) { return cast('e', i); }, drop() { if (ws) ws.close(); },
    // letak dan jalur yang akan dilewati; paling cepat setiap 0,35 detik
    pos(v) { at = [v[0], v[1]]; const now = Date.now(); if (now - sent < 350) return false; if (cast('p', v)) sent = now; return true; },
    // keluar dari halaman: teman langsung melihat "terputus", ruang masih bisa dilanjutkan
    close(out) { if (!dead && out) D.duo.sync(room.id, hero, { ...add, out: true }).catch(() => {}); close(); },
  };
}
