# Metiq — Google Play submission pack

Dokumen kerja untuk rilis Android (TWA). Isi bagian yang bertanda `TODO` sebelum mengunggah.

## Identitas aplikasi

| Item | Nilai |
|---|---|
| Nama di Play (maks 30) | `Metiq: Matematika TK–SMA` |
| Package / applicationId | `com.metiq.math` |
| Kategori | Education |
| Model harga | **Berbayar (langganan): Rp9.999/pekan · Rp29.999/bulan · Rp299.999/tahun** |
| Unduhan di Play | **Gratis** — wajib, karena Play hanya mengizinkan langganan pada aplikasi gratis |
| Bahasa utama | Indonesia (`id`) |
| Situs | https://metiqmath.com |
| Kebijakan privasi | https://metiqmath.com/privasi.html |
| Hapus akun (wajib) | https://metiqmath.com/hapus-akun.html |
| Email dukungan | rendynoorchandra@gmail.com |
| Iklan | Tidak ada |
| Pembelian dalam aplikasi | **Ya** — langganan Google Play (Play Billing) |

> **Penting:** kolom "Free or paid" di Play Console harus **Free**. Aplikasi berbayar (paid app) hanya punya satu harga sekali beli dan **tidak bisa** menawarkan paket pekan/bulan/tahun. Yang membuat Metiq berbayar adalah **langganan di dalam aplikasi**, bukan harga unduhan.
>
> Harga langganan dibuat di Play Console → **Monetize → Products → Subscriptions** dengan base plan pekanan, bulanan, dan tahunan. Harga yang tampil di Play mengikuti negara pembeli.

## Deskripsi singkat (maks 80 karakter)

```
Latihan matematika TK–SMA. Mulai Rp9.999/pekan, dengan dasbor guru.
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

HARGA
• Keluarga: Rp9.999 per pekan, Rp29.999 per bulan, atau Rp299.999 per tahun (paling hemat).
• Guru: gratis.
• Sekolah dengan banyak kelas: hubungi kami untuk penawaran.

Metiq bisa dipasang di HP, tablet, dan komputer. Dibuat untuk koneksi yang tidak selalu stabil: jawaban tetap tersimpan saat internet putus dan terkirim otomatis saat tersambung lagi.
```

## What's new (maks 500 karakter)

```
Rilis pertama: latihan matematika TK–SMA, dasbor guru, laporan orang tua, permainan, dan Olimpiade. Langganan keluarga mulai Rp9.999/pekan. Bisa dipasang seperti aplikasi dan tetap menyimpan jawaban saat offline.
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
- Pembelian dalam aplikasi: **ya — langganan (Play Billing)**
- Berbagi lokasi: **tidak**
- Perkiraan hasil: **Everyone / 3+**

## Target audience & Families

- Target usia: **anak dan dewasa** (siswa TK-SMA, guru, orang tua). Langganan dibeli oleh orang tua/wali melalui Play Billing; ajukan persetujuan orang tua untuk pembelian.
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

## Checklist rilis

- [ ] `assetlinks.json` berisi fingerprint asli
- [ ] Akun Play terverifikasi (perorangan: siapkan 12 tester × 14 hari)
- [ ] Data safety, content rating, ads, target audience diisi
- [ ] App access berisi akun demo
- [ ] AAB diunggah ke internal testing dan diuji di HP
- [ ] Halaman https://metiqmath.com/hapus-akun.html dapat diakses tanpa login
- [ ] Kebijakan privasi mencantumkan kontak dan hak penghapusan
