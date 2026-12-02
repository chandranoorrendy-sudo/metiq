# Metiq — App Store submission pack

Dokumen kerja untuk rilis iOS. Bagian `TODO` harus diisi sebelum submit.

## Kenyataan penting

PWA (situs metiqmath.com) **tidak bisa** diunggah langsung ke App Store. Apple hanya menerima aplikasi yang dibangun dengan Xcode. Jalur yang dipakai:

| Jalur | Status |
|---|---|
| **Capacitor** (bungkus PWA jadi aplikasi iOS) | **Rekomendasi** — aset web ikut di dalam aplikasi, bukan memuat URL |
| PWABuilder (menghasilkan proyek Capacitor) | Alternatif tanpa CLI |
| WebView yang memuat metiqmath.com | ❌ hampir pasti ditolak (Guideline 4.2) |
| PWA saja (Add to Home Screen) | Tidak masuk App Store |

## Yang wajib disiapkan

| Kebutuhan | Catatan |
|---|---|
| **Mac + Xcode 16+** | Wajib untuk build & upload. Bisa memakai Mac cloud (mis. MacinCloud) |
| **Apple Developer Program** | **US$99/tahun**. Perorangan cukup KTP; organisasi perlu **D-U-N-S** (gratis, 1–2 minggu) |
| Bundle ID | `com.metiq.math` (sama seperti Android) |
| App Store Connect | Tempat membuat app record, IAP, TestFlight |
| Screenshot 6.9" | Sudah tersedia di `docs/app-store/screenshots/` (1320×2868) |
| Screenshot iPad 13" | **TODO** — 2064×2752, atau set aplikasi khusus iPhone |
| Ikon 1024×1024 | **TODO** — tanpa sudut membulat, tanpa transparansi |

## Blocker yang harus dibereskan lebih dulu

### 1. Guideline 4.2 — “Minimum Functionality”
Apple menolak aplikasi yang hanya membungkus situs. Mitigasi:

- Aset web **dibundel di dalam aplikasi** (bukan `server.url` ke metiqmath.com).
- Manfaatkan kemampuan native: offline (sudah ada), **Share**, **Haptics**, **status bar/splash**, dan minimal satu fitur native yang terasa (mis. pengingat belajar).
- Jangan tampilkan address bar/loader browser.

### 2. Guideline 3.1.1 — pembelian digital wajib **In-App Purchase**
Berlaku **nanti**, saat langganan diaktifkan. Untuk rilis pertama Metiq gratis tanpa pembelian, jadi bagian ini belum perlu.

- Saat langganan aktif: semua pembelian digital di aplikasi iOS **harus** memakai **Apple IAP** (auto-renewable subscription).
- **Midtrans tidak boleh** dipakai untuk langganan di dalam aplikasi iOS.
- Tombol pembelian eksternal (email/Midtrans) tidak boleh ada di build iOS.
- Rencana harga: **Rp9.999/pekan, Rp29.999/bulan, Rp299.999/tahun** (price point terdekat di App Store Connect).

### 3. Guideline 4.8 — **Sign in with Apple**
Karena Metiq menawarkan **masuk dengan Google** untuk orang tua, Apple mewajibkan opsi setara: **Sign in with Apple**. Perlu:

- Aktifkan provider Apple di Supabase (Service ID + key dari Apple Developer).
- Tombol “Masuk dengan Apple” di halaman orang tua.
- Tanpa ini, review kemungkinan besar ditolak.

### 4. Guideline 5.1.1(v) — hapus akun
Sudah tersedia: `#/hapus-akun` (orang tua) dan `hapus-akun.html`. Pastikan jalurnya terlihat di build iOS dan dicantumkan di catatan review.

### 5. Anak & privasi
- Kategori **Education**, rating **4+**.
- Jika memilih **Kids Category**, aturannya lebih ketat: tanpa tautan keluar, tanpa analytics pihak ketiga, dan gerbang orang tua untuk pembelian.
- Isi **App Privacy** (data: nama, email, ID pengguna, aktivitas; tanpa tracking).
- Kebijakan privasi: https://metiqmath.com/privasi.html

## Metadata App Store

| Item | Isi |
|---|---|
| Nama (30) | `Metiq: Matematika TK–SMA` |
| Subtitle (30) | `Latihan matematika TK–SMA` |
| Promotional text (170) | `Latihan singkat, laporan untuk guru dan orang tua, serta permainan matematika. Mulai Rp9.999 per pekan.` |
| Keywords (100) | `matematika,latihan,SD,SMP,SMA,TK,kurikulum merdeka,belajar,anak,guru,orang tua,olimpiade` |
| Kategori | Education |
| Rating | 4+ |
| Harga | Gratis (belum ada IAP) |
| Support URL | https://metiqmath.com |
| Privacy URL | https://metiqmath.com/privasi.html |
| Hapus akun | https://metiqmath.com/hapus-akun.html |
| Syarat & Ketentuan | https://metiqmath.com/syarat.html |
| Kebijakan refund | https://metiqmath.com/refund.html |
| Email | rendynoorchandra@gmail.com |

Deskripsi panjang: pakai teks yang sama dengan Play. **Belum ada bagian langganan** karena rilis pertama gratis.

Saat langganan diaktifkan nanti, tambahkan:

```
Langganan: Rp9.999 per pekan, Rp29.999 per bulan, atau Rp299.999 per tahun.
Pembelian di aplikasi iOS diproses oleh Apple. Langganan diperpanjang otomatis
dan dapat dibatalkan kapan saja di Pengaturan → Apple ID → Langganan.
```

## Langkah teknis (Capacitor)

```bash
npm i @capacitor/core @capacitor/cli @capacitor/ios
npx cap init "Metiq" com.metiq.math --web-dir=www
npx cap add ios
npx cap sync ios
npx cap open ios        # butuh macOS + Xcode
```

- `www/` berisi salinan aset situs (index.html, js, css, icons, audio). Buat skrip salin agar tidak menyalin `supabase/`, `docs/`, `tools/`.
- Di `capacitor.config.ts`: `bundledWebRuntime: false`, tanpa `server.url`.
- Tambahkan plugin: `@capacitor/status-bar`, `@capacitor/splash-screen`, `@capacitor/haptics`, `@capacitor/share`.
- Di Xcode: set versi, ikon 1024, signing otomatis, lalu **Product → Archive → Distribute App → App Store Connect**.

## Langganan iOS (IAP)

1. App Store Connect → **Features → In-App Purchases → Subscriptions**.
2. Buat satu *subscription group* “Metiq Keluarga”, lalu tiga produk:
   - `metiq.weekly` — Rp9.999/pekan
   - `metiq.monthly` — Rp29.999/bulan
   - `metiq.yearly` — Rp299.999/tahun
3. Integrasi **StoreKit 2** di aplikasi (plugin Capacitor atau native Swift).
4. Validasi struk di server (App Store Server API) → tulis ke tabel `subscriptions` yang sama dengan web/Midtrans dan Android/Play Billing.
5. Sediakan **Restore Purchases** (wajib).

## Alur rilis

1. Daftar Apple Developer → verifikasi.
2. Buat App ID `com.metiq.math` + sertifikat.
3. Build Capacitor, uji di perangkat/TestFlight.
4. App Store Connect: app record, metadata, screenshot, privacy, IAP.
5. Upload build, isi **Review Notes**.
6. Submit → review biasanya 24–48 jam.

### Catatan untuk reviewer (draft)

```
Metiq adalah aplikasi latihan matematika TK–SMA.
- Mode contoh: di beranda ketuk "Coba dulu dengan data contoh", lalu pilih Guru atau Orang tua.
- Akun uji: TODO_EMAIL / TODO_PASSWORD
- Hapus akun: Akun → Hapus akun (orang tua), atau https://metiqmath.com/hapus-akun.html
- Langganan dibeli lewat In-App Purchase. Tidak ada tautan pembelian eksternal di aplikasi.
```

## Checklist

- [ ] Apple Developer Program aktif
- [ ] Sign in with Apple berfungsi (Supabase)
- [ ] IAP tiga paket + Restore Purchases (saat langganan diaktifkan)
- [ ] Tombol langganan email/Midtrans disembunyikan di build iOS
- [ ] Ikon 1024×1024
- [ ] Screenshot iPad 13" (atau set iPhone-only)
- [ ] App Privacy & rating 4+
- [ ] Hapus akun terlihat
- [ ] TestFlight lolos
- [ ] Catatan review berisi akun demo
