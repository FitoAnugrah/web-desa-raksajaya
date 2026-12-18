# Product Requirements Document (PRD)
## Website Profil Desa — Static Information Website

**Status:** Draft awal untuk disesuaikan setelah pengumpulan data desa  
**Target pengerjaan:** 7 hari kalender  
**Versi:** 1.0

## 1. Ringkasan Produk
Website Profil Desa adalah situs informasi publik yang memperkenalkan identitas, sejarah, pemerintahan, demografi agregat, potensi, wisata/budaya, fasilitas umum, galeri, serta kontak desa. Website dibuat statis agar cepat, mudah dipelihara, murah di-hosting, dan realistis diselesaikan dalam satu minggu.

## 2. Latar Belakang dan Masalah
Informasi tentang desa sering tersebar di media sosial, dokumen, atau kanal komunikasi yang berbeda. Pengunjung membutuhkan satu tempat yang mudah diakses untuk mengenal desa dan menemukan informasi resmi dasar.

## 3. Tujuan
1. Menyediakan pusat informasi profil desa yang mudah diakses.
2. Memperkenalkan potensi, fasilitas, budaya, dan kegiatan desa.
3. Menampilkan data statistik desa dalam bentuk ringkas dan mudah dipahami.
4. Menyediakan lokasi dan kanal kontak resmi.
5. Menghasilkan website yang dapat diserahkan dan diperbarui secara sederhana melalui file JSON.

## 4. Bukan Tujuan (Out of Scope)
- Login warga atau admin.
- Dashboard administrasi.
- Pengajuan surat, pengaduan, layanan antrean, atau pembayaran.
- Pengelolaan data kependudukan individual.
- Database, API backend, CMS, dan sistem transaksi.
- Berita yang harus diperbarui melalui dashboard. Jika dibutuhkan, konten dapat ditambahkan manual melalui JSON dan deploy ulang.

## 5. Target Pengguna
- Warga desa yang mencari informasi umum.
- Masyarakat luar yang ingin mengenal desa.
- Pengunjung atau calon wisatawan.
- Pelaku usaha/mitra yang ingin mengetahui potensi desa.
- Perangkat desa yang membutuhkan media publikasi profil desa.

## 6. Kebutuhan Pengguna
- Saya ingin mengetahui profil dan sejarah desa agar memahami identitas desa.
- Saya ingin melihat struktur pemerintahan dan perangkat desa.
- Saya ingin melihat statistik penduduk tanpa membuka data pribadi.
- Saya ingin mengetahui potensi ekonomi, wisata, budaya, dan fasilitas.
- Saya ingin melihat dokumentasi foto.
- Saya ingin menemukan alamat, peta, dan kontak resmi dengan mudah.

## 7. Ruang Lingkup Halaman
### 7.1 Beranda
- Hero dengan nama desa, deskripsi singkat, dan foto utama.
- Ringkasan profil atau sambutan kepala desa.
- Statistik unggulan.
- Sorotan potensi desa.
- Foto/galeri pilihan.
- CTA menuju profil dan kontak.

### 7.2 Profil Desa
- Identitas dan informasi geografis.
- Sejarah atau asal-usul desa.
- Visi dan misi.
- Batas wilayah.

### 7.3 Pemerintahan
- Nama kepala desa dan perangkat yang disetujui untuk dipublikasikan.
- Jabatan dan foto opsional.
- Struktur organisasi jika tersedia.

### 7.4 Demografi
- Jumlah penduduk dan kepala keluarga.
- Komposisi laki-laki/perempuan.
- Statistik usia atau persebaran per dusun jika tersedia.
- Grafik dengan label, satuan, dan tahun/periode data.

### 7.5 Potensi Desa
- Pertanian, perkebunan, peternakan, perikanan, UMKM, produk unggulan, atau kategori relevan.
- Setiap item dapat memiliki foto, deskripsi, lokasi umum, dan kontak publik bila disetujui.

### 7.6 Wisata dan Budaya
- Destinasi, tradisi, kesenian, kuliner, atau agenda budaya yang memang ada.
- Bagian yang tidak memiliki data valid disembunyikan, bukan diisi konten rekaan.

### 7.7 Fasilitas Umum
- Pendidikan, kesehatan, ibadah, olahraga, pemerintahan, dan fasilitas lain.
- Nama, kategori, deskripsi singkat, alamat umum, dan koordinat opsional.

### 7.8 Galeri
- Foto kegiatan, suasana, fasilitas, potensi, dan budaya.
- Caption, kategori, tanggal opsional, dan teks alternatif gambar.

### 7.9 Kontak
- Alamat kantor desa, jam layanan, nomor/email resmi, tautan media sosial, dan peta.
- Tombol WhatsApp hanya jika nomor resmi telah diverifikasi.

## 8. Persyaratan Konten dan Data
Semua data khusus desa wajib berada di file JSON pada `public/data/`. Komponen React bertugas membaca dan menampilkan data, bukan menyimpan konten desa.

File minimum:
- `site.json`
- `village.json`
- `government.json`
- `demographics.json`
- `potentials.json`
- `tourism-culture.json`
- `facilities.json`
- `gallery.json`
- `contact.json`

Setiap angka statistik wajib mencantumkan tahun/periode dan sumber data jika tersedia. Konten yang belum diverifikasi harus diberi status draft atau tidak ditampilkan.

## 9. Prinsip UX dan Visual
- Tampilan modern, bersih, hangat, dan mencerminkan identitas lokal.
- Mobile-first; navigasi mudah digunakan di layar kecil.
- Kontras teks memadai dan ukuran huruf nyaman dibaca.
- Foto desa menjadi elemen visual utama.
- Hindari animasi berlebihan.
- Gunakan bahasa Indonesia yang jelas dan formal tetapi ramah.
- Jangan mengarang logo, sejarah, angka, nama pejabat, atau potensi desa.

## 10. Kebutuhan Teknis
- React + Vite.
- Static build tanpa server aplikasi.
- Konten dibaca dari JSON lokal.
- Tailwind CSS atau CSS biasa.
- Grafik hanya jika data cukup dan valid.
- Peta menggunakan embed/tautan peta; jangan mewajibkan API key berbayar.
- Deploy ke Cloudflare Pages atau GitHub Pages.
- Tidak ada secret/API key di repository.

## 11. Metrik Keberhasilan
- Semua halaman inti dapat dibuka dan berfungsi.
- Seluruh konten spesifik desa berasal dari JSON.
- Tidak ada data dummy/rekaan pada versi publik.
- Tampilan baik pada ponsel dan desktop.
- Tidak ada tautan rusak atau gambar yang gagal dimuat.
- Website dapat dibangun dan di-deploy sebagai static site.
- Perangkat desa dapat memperbarui konten dengan mengedit JSON dan melakukan deploy ulang.

## 12. Risiko dan Mitigasi
| Risiko | Mitigasi |
|---|---|
| Data dari desa terlambat | Gunakan checklist dan tandai konten belum tersedia; jangan mengarang |
| Foto beresolusi rendah | Minta foto asli dan siapkan optimasi ukuran |
| Data berbeda antar sumber | Minta konfirmasi perangkat desa dan cantumkan periode |
| Waktu satu minggu | Prioritaskan halaman inti; fitur tambahan setelah semua halaman utama selesai |
| Pengelola kesulitan mengubah JSON | Sertakan panduan singkat dan contoh pengisian |
| Informasi pribadi terpublikasi | Publikasikan hanya informasi resmi yang disetujui |

## 13. Prioritas
**P0 (wajib):** Beranda, profil, pemerintahan, demografi agregat, potensi, galeri, kontak, responsif, seluruh data dari JSON.  
**P1 (jika waktu cukup):** Wisata/budaya terpisah, fasilitas dengan peta, animasi ringan, filter galeri.  
**P2 (tidak dikerjakan dalam sprint ini):** CMS, dashboard admin, pencarian kompleks, layanan administrasi online.
