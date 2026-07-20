# Portal Data Penumpang LRT Sumsel

Website pencarian data jumlah penumpang LRT Sumatera Selatan (2024–2026), Dinas Perhubungan Provinsi Sumatera Selatan.

## Struktur Folder

```
LRT-SUMSEL/
│
├── assets/
│   ├── css/
│   │   └── style.css              -> Semua tampilan & desain (warna, layout, animasi, footer)
│   │
│   ├── js/
│   │   └── app.js                  -> Semua logika program (data, pencarian, grafik, jam live)
│   │
│   └── images/
│       ├── hero/
│       │   └── hero-lrt-ampera.jpg     -> Foto banner utama (LRT di Jembatan Ampera)
│       ├── logo/
│       │   ├── logo-dishub-sumsel.png  -> Logo Dinas Perhubungan Sumsel
│       │   ├── logo-kemenhub.png       -> Logo Kementerian Perhubungan RI
│       │   └── lambang-sumsel.png      -> Lambang Provinsi Sumatera Selatan
│       ├── icons/                       -> (disiapkan untuk ikon tambahan ke depan)
│       └── gallery/                     -> (disiapkan untuk galeri foto ke depan)
│
├── pages/                            -> (disiapkan untuk halaman tambahan, mis. profil.html)
│
├── data/
│   └── penumpang-lrt.json           -> Salinan data rekap penumpang dalam format JSON
│
├── index.html                        -> Halaman utama website
└── README.md                         -> File ini
```

## Cara Kerja Tiap Bagian (untuk dijelaskan)

1. **index.html** — kerangka halaman. Berisi header (logo + jam), banner foto, form pencarian, hasil data, dan footer. File ini memanggil style dan skrip lewat:
   ```html
   <link rel="stylesheet" href="assets/css/style.css">
   ...
   <script src="assets/js/app.js"></script>
   ```

2. **assets/css/style.css** — mengatur semua tampilan: warna indigo–emas–biru (identitas Dishub), jarak antar elemen, sudut membulat, bayangan halus, tampilan responsif di HP/laptop, dan tampilan footer.

3. **assets/js/app.js** — "otak" dari website:
   - Menyimpan data rekap penumpang tahun 2024, 2025, 2026 (`const DATA = {...}`)
   - Mengisi pilihan dropdown Tahun/Bulan/Stasiun secara otomatis
   - Menghitung & menampilkan hasil saat tombol "Tampilkan Data" ditekan (angka, persentase, tabel, grafik tren)
   - Menjalankan jam & tanggal live, serta tahun otomatis di footer

4. **assets/images/** — semua gambar dikelompokkan per jenis: `hero/` untuk foto banner, `logo/` untuk logo instansi, sementara `icons/` dan `gallery/` disiapkan kosong untuk pengembangan berikutnya.

5. **data/penumpang-lrt.json** — salinan data rekap penumpang dalam format JSON murni (terpisah dari kode program), supaya mudah diaudit atau diperbarui oleh orang lain tanpa harus membuka file JavaScript. *(Catatan: agar website tetap bisa langsung dibuka dengan klik dua kali tanpa server, data yang benar-benar dipakai oleh halaman tetap disimpan di `assets/js/app.js`; file JSON ini adalah salinan referensi/dokumentasi.)*

6. **pages/** — folder kosong yang disiapkan untuk halaman tambahan di masa depan, misalnya `profil.html`, `regulasi.html`, atau `kontak.html`, mengikuti menu pada website resmi Dishub Sumsel.

## Footer

Footer dibuat dengan nuansa instansi pemerintah (gaya Dishub):
- Garis aksen gradasi emas–indigo–biru di bagian paling atas footer
- Kolom logo & deskripsi singkat, lengkap dengan lambang Sumsel dan logo Kemenhub
- Kolom tautan cepat (Beranda, Profil, Layanan, Regulasi, PPID)
- Kolom kontak (alamat, email, telepon) dan jam layanan
- Baris hak cipta paling bawah dengan tahun yang otomatis terupdate

## Cara Menjalankan

**Opsi 1 — langsung buka file:**
Klik dua kali `index.html`. Umumnya langsung berjalan normal di browser modern (Chrome, Edge, Firefox).

**Opsi 2 — pakai server lokal (disarankan untuk presentasi):**
```
python -m http.server 8000
```
lalu buka `http://localhost:8000` di browser.

## Sumber Data
Rekap Tiket Penumpang LRT Sumsel 2024–2026 (Dinas Perhubungan Provinsi Sumatera Selatan).
