/* Hapus akun orang tua dari halaman web (syarat Google Play).
 * Memanggil RPC parent_delete_account_web di Supabase; tidak ada skrip inline
 * supaya tetap lolos Content-Security-Policy.
 */
(function () {
  var cfg = window.METIQ_CONFIG || {};
  var form = document.getElementById('delform');
  var msg = document.getElementById('msg');
  var btn = document.getElementById('delbtn');
  if (!form) return;

  function say(text, ok) {
    if (!msg) return;
    msg.textContent = text;
    msg.className = 'msg ' + (ok ? 'ok' : 'err');
  }

  form.addEventListener('submit', function (e) {
    e.preventDefault();
    if (!cfg.supabaseUrl || !cfg.supabaseKey) return say('Layanan belum dikonfigurasi.', false);
    var email = String((document.getElementById('email') || {}).value || '').trim();
    var pass = String((document.getElementById('password') || {}).value || '');
    if (!email || !pass) return say('Isi email dan kata sandi dulu ya.', false);
    if (!window.confirm('Hapus akun ini sekarang? Tindakan ini tidak bisa dibatalkan. Data belajar anak tetap tersimpan.')) return;
    btn.disabled = true;
    say('Menghapus akun…', true);
    fetch(cfg.supabaseUrl.replace(/\/$/, '') + '/rest/v1/rpc/parent_delete_account_web', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json', apikey: cfg.supabaseKey, Authorization: 'Bearer ' + cfg.supabaseKey },
      body: JSON.stringify({ p_email: email, p_password: pass }),
    })
      .then(function (res) {
        return res.text().then(function (t) {
          var data = null;
          try { data = t ? JSON.parse(t) : null; } catch (err) { data = t; }
          if (!res.ok) throw new Error((data && data.message) || 'Gagal menghapus akun');
          return data;
        });
      })
      .then(function () {
        form.reset();
        say('Akun dihapus. Data belajar anak tetap tersimpan. Terima kasih sudah memakai Metiq.', true);
      })
      .catch(function (err) {
        var m = String((err && err.message) || 'Gagal menghapus akun');
        if (/kata sandi/i.test(m)) m = 'Kata sandi salah. Coba lagi.';
        else if (/tidak terdaftar/i.test(m)) m = 'Email tidak terdaftar. Periksa lagi.';
        else if (/google/i.test(m)) m = 'Akun ini memakai Google. Hapus lewat aplikasi Metiq: Akun → Hapus akun.';
        else if (/could not find the function|schema cache/i.test(m)) m = 'Fitur hapus akun belum aktif di server. Hubungi rendynoorchandra@gmail.com.';
        say(m, false);
      })
      .then(function () { btn.disabled = false; });
  });
})();
