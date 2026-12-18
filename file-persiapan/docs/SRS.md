# Software Requirements Specification (SRS)

## 1. Gambaran Sistem
Aplikasi frontend statis yang di-build menjadi HTML, CSS, JavaScript, dan aset. Tidak ada backend runtime. JSON di `public/data/` menjadi sumber konten.

## 2. Persyaratan Fungsional
- FR-01: Sistem menampilkan halaman beranda dari data JSON.
- FR-02: Sistem menampilkan identitas, sejarah, geografis, visi, dan misi desa.
- FR-03: Sistem menampilkan perangkat pemerintahan dan jabatan.
- FR-04: Sistem menampilkan statistik agregat beserta periode data.
- FR-05: Sistem menampilkan daftar potensi dan produk unggulan.
- FR-06: Sistem menampilkan wisata/budaya hanya jika datanya tersedia.
- FR-07: Sistem menampilkan fasilitas umum.
- FR-08: Sistem menampilkan galeri dengan caption dan alt text.
- FR-09: Sistem menampilkan kontak dan lokasi resmi.
- FR-10: Sistem menyediakan navigasi antarhalaman dan tautan eksternal.
- FR-11: Sistem menyembunyikan blok opsional yang tidak memiliki data.
- FR-12: Sistem menampilkan fallback yang ramah jika file JSON gagal dimuat.

## 3. Persyaratan Nonfungsional
- NFR-01: Responsif pada lebar ponsel, tablet, dan desktop.
- NFR-02: Halaman inti dapat digunakan dengan keyboard.
- NFR-03: Gambar dioptimalkan dan memiliki alt text.
- NFR-04: Tidak ada data pribadi sensitif warga.
- NFR-05: Tidak memerlukan database/backend.
- NFR-06: Build dapat dijalankan melalui perintah standar proyek.
- NFR-07: Konten desa tidak di-hardcode di komponen.
- NFR-08: Struktur URL dan metadata halaman ramah mesin pencari.
- NFR-09: Tidak ada error console kritis saat navigasi normal.

## 4. Validasi Data
- Field wajib yang kosong harus ditangani dengan fallback atau blok disembunyikan.
- Angka statistik memiliki `period` atau `year`.
- Tautan eksternal menggunakan URL valid dan dibuka dengan aman.
- Path gambar harus cocok dengan file di folder publik.
- Data contoh harus diberi label `isDraft: true` dan tidak boleh lolos ke produksi.

## 5. Penanganan Error
- Jika JSON gagal dimuat, tampilkan pesan informatif, bukan layar kosong.
- Jika foto tidak ditemukan, tampilkan placeholder lokal.
- Jika koordinat tidak ada, jangan tampilkan peta kosong.
- Jika daftar kosong, sembunyikan section atau tampilkan pesan yang sesuai.
