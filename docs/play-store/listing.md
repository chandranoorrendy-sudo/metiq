# Metiq — Google Play submission pack

Dokumen kerja untuk rilis Android (TWA). Isi bagian yang bertanda `TODO` sebelum mengunggah.

## Identitas aplikasi

| Item | Nilai |
|---|---|
| Nama di Play (maks 30) | `Metiq: Matematika TK–SMA` |
| Package / applicationId | `com.metiq.math` |
| Kategori | Education |
| Model harga | **Gratis** — semua materi terbuka, tanpa batas soal |
| Unduhan di Play | Gratis |
| Bahasa utama | Indonesia (`id`) |
| Situs | https://metiqmath.com |
| Kebijakan privasi | https://metiqmath.com/privasi.html |
| Hapus akun (wajib) | https://metiqmath.com/hapus-akun.html |
| Syarat & Ketentuan | https://metiqmath.com/syarat.html |
| Kebijakan refund | https://metiqmath.com/refund.html |
| Email dukungan | rendynoorchandra@gmail.com |
| Iklan | Tidak ada |
| Pembelian dalam aplikasi | Tidak ada (belum aktif) |

> **Rencana berikutnya (belum aktif):** langganan Rp9.999/pekan · Rp29.999/bulan · Rp299.999/tahun. Saat diaktifkan, kolom "Free or paid" di Play Console tetap **Free** dan produk dibuat di **Monetize → Products → Subscriptions**. Aplikasi berbayar (paid app) tidak bisa menawarkan tiga paket durasi.

## Deskripsi singkat (maks 80 karakter)

```
Latihan matematika TK–SMA dengan dasbor guru dan laporan orang tua.
```

## Deskripsi lengkap (maks 4000 karakter)

```
Metiq adalah tempat latihan matematika untuk TK sampai SMA, dalam bahasa Indonesia, dengan dasbor untuk guru dan laporan untuk orang tua.

BELAJAR SESUAI LEVEL
• Materi TK A sampai Kalkulus, selaras Kurikulum Merdeka.
• Asesmen singkat di awal menyesuaikan soal dengan kemampuan anak.
• Latihan pendek 5–20 menit, dengan bintang, level, dan hadiah.
• Pelajaran beranimasi, permainan matematika, dan Olimpiade.

UNTUK GURU
• Dasbor kelas: siapa yang sudah belajar dan siapa yang perlu dibantu.
• Kode kelas tanpa email untuk siswa.
• Tugas, ujian bertimer, mode mengajar di layar kelas, lembar kerja, dan ekspor CSV.
• Laporan kemajuan per siswa dan per keterampilan.

UNTUK ORANG TUA
• Masuk dengan Google atau kode orang tua dari guru.
• Satu akun untuk beberapa anak, dan ayah/ibu bisa memakai akun masing-masing.
• Ringkasan mingguan, materi yang sudah dikuasai, dan saran bantuan di rumah.

AMAN DAN TANPA IKLAN
• Tanpa iklan, tanpa penjualan data, tanpa pelacak iklan.
• Anak tidak perlu email; akun siswa memakai kode dari guru.
• Data belajar dipakai hanya untuk latihan dan laporan.

GRATIS UNTUK SAAT INI
• Semua materi, latihan, dan laporan terbuka tanpa batas soal.
• Guru gratis.
• Sekolah dengan banyak kelas: hubungi kami untuk penawaran.

Metiq bisa dipasang di HP, tablet, dan komputer. Dibuat untuk koneksi yang tidak selalu stabil: jawaban tetap tersimpan saat internet putus dan terkirim otomatis saat tersambung lagi.
```

## What's new (maks 500 karakter)

```
Rilis pertama: latihan matematika TK–SMA, dasbor guru, laporan orang tua, permainan, dan Olimpiade. Bisa dipasang seperti aplikasi dan tetap menyimpan jawaban saat offline.
```

## App access (isi di Play Console)

Aplikasi bisa dipakai tanpa akun lewat mode contoh:

1. Buka aplikasi, di beranda pilih **Coba dulu dengan data contoh**.
2. Pilih **Guru** untuk melihat dasbor, atau **Orang tua** untuk melihat laporan.

Untuk akun sungguhan, reviewer bisa memakai:

- Guru: `TODO_EMAIL_GURU` / `TODO_PASSWORD_GURU`
- Orang tua: `TODO_EMAIL_ORTU` / `TODO_PASSWORD_ORTU`

## Data safety (jawaban yang disarankan)

| Pertanyaan | Jawaban |
|---|---|
| Mengumpulkan data? | Ya |
| Dibagikan ke pihak ketiga? | Tidak |
| Terenkripsi saat transit? | Ya (HTTPS) |
| Bisa minta hapus data? | Ya — https://metiqmath.com/hapus-akun.html |
| Data yang dikumpulkan | Nama, email (guru/orang tua), ID pengguna, aktivitas dalam aplikasi (jawaban, progres), informasi lain (kelas/sekolah) |
| Tujuan | Fungsi aplikasi, analitik internal (laporan belajar) |
| Opsional / wajib | Nama & kelas wajib untuk akun siswa; email wajib untuk akun guru/orang tua |

Catatan: tidak ada iklan, tidak ada pelacakan lintas aplikasi, tidak ada lokasi, kamera, mikrofon, atau kontak.

## Content rating (IARC)

- Kategori: Education / Reference
- Kekerasan, darah, seksual, obat, alkohol, perjudian: **tidak ada**
- Bahasa kasar: **tidak ada**
- Iklan: **tidak ada**
- Pembelian dalam aplikasi: **tidak ada**
- Berbagi lokasi: **tidak**
- Perkiraan hasil: **Everyone / 3+**

## Target audience & Families

- Target usia: **anak dan dewasa** (siswa TK-SMA, guru, orang tua).
- Ikuti **Families Policy**: tanpa iklan, tanpa ID iklan, tanpa pelacakan.
- Data anak hanya nama panggilan, avatar ilustrasi, kelas, dan jawaban latihan. Tidak ada foto, lokasi, atau kontak anak.
- Akun anak dibuat oleh guru atau orang tua; email hanya untuk guru/orang tua.
- `TODO`: isi deklarasi "Designed for Families" di Play Console dan pastikan kebijakan privasi menautkan halaman hapus akun.

## Aset yang harus diunggah

| Aset | Ukuran | Status |
|---|---|---|
| Ikon aplikasi | 512×512 PNG 32-bit | `icons/icon-512.png` (siap) |
| Feature graphic | 1024×500 PNG/JPEG | `docs/play-store/feature-graphic.png` (siap) |
| Screenshot ponsel | 1080×1920, minimal 2 | `docs/play-store/screenshots/` (4) |
| Screenshot tablet 7" | 1200×1920 | `docs/play-store/screenshots-7in/` (4) |
| Screenshot tablet 10" | 1600×2560 | `docs/play-store/screenshots-10in/` (4) |

## TWA / Bubblewrap

```bash
npm i -g @bubblewrap/cli
bubblewrap init --manifest https://metiqmath.com/manifest.webmanifest
# applicationId: com.metiq.math
bubblewrap build
```

Setelah aplikasi pertama diunggah:

1. Play Console → Test and release → Setup → **App signing** → salin SHA-256.
2. Ganti placeholder di `.well-known/assetlinks.json` dengan SHA-256 tersebut (dan upload key bila memakai internal testing).
3. Deploy ulang, lalu buka `https://metiqmath.com/.well-known/assetlinks.json` dan pastikan tampil sebagai JSON tanpa redirect.

### Catatan Play App Signing

- Dengan Play App Signing, Google menyimpan **app signing key**; yang Anda pegang adalah **upload key**.
- Perangkat memverifikasi aplikasi memakai **app signing key** — inilah SHA-256 yang wajib ada di `assetlinks.json`, bukan hanya upload key.
- Kunci yang sudah didaftarkan **tidak bisa ditarik kembali**; Google menyimpan cadangan untuk pemulihan bencana.
- Jangan mengganti upload key tanpa memperbarui Play Console. Jika kunci hilang, ajukan reset upload key ke Google.
- Setiap kali Google merotasi kunci (mis. setelah permintaan), perbarui `assetlinks.json` dengan fingerprint baru.

## Checklist rilis

- [ ] `assetlinks.json` berisi fingerprint asli (app signing + upload key)
- [ ] Akun Play terverifikasi (perorangan: siapkan 12 tester × 14 hari)
- [ ] Data safety, content rating, ads, target audience diisi
- [ ] App access berisi akun demo
- [ ] AAB diunggah ke internal testing dan diuji di HP
- [ ] Halaman https://metiqmath.com/hapus-akun.html dapat diakses tanpa login
- [ ] Halaman syarat.html dan refund.html dapat diakses tanpa login
- [ ] Kebijakan privasi mencantumkan kontak dan hak penghapusan
