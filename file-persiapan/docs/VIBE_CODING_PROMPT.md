# Master Prompt untuk Vibe Coding

Kamu bertindak sebagai senior frontend engineer sekaligus UI/UX designer. Bangun website profil desa statis berdasarkan PRD, SRS, Architecture Guide, Data Dictionary, dan JSON yang tersedia dalam repository ini.

## Konteks proyek
- Produk: website informasi/profil desa.
- Target pengerjaan: satu minggu.
- Framework: React + Vite.
- Styling: Tailwind CSS jika sudah tersedia dan stabil; jika belum, gunakan CSS yang terstruktur.
- Output: static website yang dapat di-deploy ke Cloudflare Pages atau GitHub Pages.
- Bahasa: Indonesia.
- Semua konten khusus desa wajib berasal dari file JSON di `public/data/`.

## Aturan wajib
1. Baca seluruh dokumen dalam folder `docs/` sebelum mengubah kode.
2. Jangan mengarang nama desa, sejarah, pejabat, angka, UMKM, wisata, fasilitas, kontak, atau fakta apa pun.
3. Jangan hardcode data khusus desa di komponen React. Semua konten tersebut harus diambil dari JSON.
4. Buat data loader terpusat untuk mengambil file JSON dan menangani loading/error.
5. Jika data belum tersedia, sembunyikan section terkait atau tampilkan placeholder netral yang tidak menyatakan fakta.
6. Jangan menampilkan item dengan `isDraft: true`.
7. Semua angka demografi harus menunjukkan periode/tahun dan sumber bila tersedia.
8. Jangan menyimpan data pribadi warga.
9. Jangan menambah backend, database, autentikasi, CMS, atau dashboard admin.
10. Pastikan aplikasi benar-benar dapat dibuild sebagai static site.

## Arahan desain
Buat desain modern, profesional, bersih, hangat, dan berkarakter lokal. Gunakan hierarki tipografi yang kuat, ruang putih yang cukup, kartu informasi yang konsisten, foto berkualitas, dan navigasi yang jelas. Mobile-first. Hindari tampilan template generik yang terlalu ramai, gradien berlebihan, animasi berlebihan, dan elemen dekoratif yang mengganggu keterbacaan. Warna utama dapat mengambil inspirasi dari identitas/logo desa jika tersedia; jangan mengasumsikan warna resmi sebelum melihat aset.

## Struktur implementasi
Ikuti struktur folder pada `ARCHITECTURE.md`. Pisahkan:
- components reusable;
- pages per rute;
- layouts;
- services/data loader;
- styles;
- JSON content di `public/data/`;
- gambar di `public/images/`.

Gunakan komponen reusable untuk header, footer, hero, statistik, kartu potensi, kartu perangkat, galeri, peta, loading, error, dan empty state.

## Tahapan kerja
### Tahap 1 — Audit
- Periksa file proyek dan dokumen.
- Laporkan struktur yang ada dan rencana implementasi singkat.
- Jangan langsung menimpa file yang sudah ada tanpa memeriksa.

### Tahap 2 — Fondasi
- Setup/rapikan React + Vite.
- Implementasikan routing, layout, data loader, dan design tokens.
- Pastikan base path deployment dapat dikonfigurasi.

### Tahap 3 — Halaman
Implementasikan Beranda, Profil, Pemerintahan, Demografi, Potensi, Wisata & Budaya, Fasilitas, Galeri, dan Kontak. Halaman/section tanpa data valid boleh disembunyikan.

### Tahap 4 — QA
- Jalankan build.
- Periksa error console.
- Uji semua rute, JSON, gambar, tautan, dan responsive layout.
- Perbaiki seluruh error sebelum menyatakan selesai.

## Cara bekerja
Kerjakan bertahap, jangan membuat semua hal sekaligus tanpa verifikasi. Setelah setiap tahap:
1. Sebutkan file yang dibuat/diubah.
2. Jelaskan implementasi secara ringkas.
3. Jalankan pemeriksaan yang relevan.
4. Catat hal yang masih membutuhkan data dari pemilik desa.

Mulai dengan membaca dokumen dan mengaudit repository. Setelah itu implementasikan fondasi proyek terlebih dahulu.
