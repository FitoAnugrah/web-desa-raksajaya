PRODUCT REQUIREMENTS DOCUMENT
Website Profil Desa
Static Information Website • Draft v1.0 • Target pengerjaan 7 hari
Dokumen ini menjadi acuan kebutuhan produk sebelum proses vibe coding. Nama desa dan konten faktual menggunakan placeholder sampai data resmi diterima dan diverifikasi.
1. Ringkasan Produk
•	Website Profil Desa adalah situs informasi publik yang memperkenalkan identitas, sejarah, pemerintahan, demografi agregat, potensi, wisata/budaya, fasilitas umum, galeri, dan kontak desa.
•	Website dibuat statis tanpa backend, database, login, atau dashboard admin. Seluruh konten khusus desa dipisahkan ke file JSON.
2. Tujuan Produk
•	Menyediakan pusat informasi profil desa yang mudah diakses.
•	Memperkenalkan potensi, fasilitas, budaya, dan kegiatan desa.
•	Menampilkan statistik agregat secara ringkas dan mudah dipahami.
•	Menyediakan lokasi dan kanal kontak resmi.
•	Memudahkan pembaruan konten dengan mengedit JSON dan melakukan deploy ulang.
3. Target Pengguna
•	Warga desa; masyarakat luar; pengunjung/calon wisatawan; calon mitra atau pelaku usaha; perangkat desa.
4. Ruang Lingkup Halaman
•	Beranda: hero, pengantar/sambutan, statistik utama, sorotan potensi, galeri pilihan.
•	Profil Desa: identitas, sejarah, kondisi geografis, batas wilayah, visi dan misi.
•	Pemerintahan: kepala desa, perangkat, jabatan, struktur organisasi.
•	Demografi: jumlah penduduk, KK, komposisi jenis kelamin, kelompok usia/persebaran jika tersedia.
•	Potensi Desa: pertanian, perkebunan, peternakan, UMKM, dan produk unggulan.
•	Wisata & Budaya: destinasi, tradisi, kesenian, kuliner jika tersedia.
•	Fasilitas Umum: pendidikan, kesehatan, ibadah, olahraga, fasilitas publik.
•	Galeri: foto kegiatan, fasilitas, suasana, potensi dan budaya.
•	Kontak: alamat kantor, jam layanan, nomor/email resmi, media sosial, peta.
5. Di Luar Ruang Lingkup
•	Login warga/admin, dashboard, layanan surat online, pengaduan, transaksi/pembayaran, database, API backend, CMS, dan pengelolaan konten melalui panel admin.
6. Persyaratan Data
•	Semua data khusus desa wajib berasal dari JSON di public/data/.
•	File minimum: site.json, village.json, government.json, demographics.json, potentials.json, tourism-culture.json, facilities.json, gallery.json, contact.json.
•	Angka statistik wajib mencantumkan tahun/periode dan sumber jika tersedia.
•	Data kosong tidak boleh diganti dengan fakta rekaan; section opsional disembunyikan.
•	Data draft tidak boleh tampil di website publik.
•	Data penduduk harus agregat. Jangan menyimpan NIK, nomor KK, tanggal lahir lengkap, atau data pribadi warga.
7. Kebutuhan Teknis
•	Frontend React + Vite; styling Tailwind CSS atau CSS terstruktur; static build.
•	Konten dibaca dari JSON lokal melalui data loader terpusat.
•	Foto disimpan di public/images dan path-nya dicatat dalam JSON.
•	Hosting yang disarankan: Cloudflare Pages atau GitHub Pages.
•	Tidak ada credential/API key rahasia di repository.
8. Prinsip UI/UX
•	Modern, profesional, bersih, hangat, dan mencerminkan identitas lokal.
•	Mobile-first, navigasi mudah, tipografi terbaca, kontras memadai.
•	Foto desa menjadi elemen visual utama; animasi ringan dan tidak berlebihan.
•	Gunakan Bahasa Indonesia yang jelas dan ramah.
9. Prioritas
•	P0: Beranda, profil, pemerintahan, demografi agregat, potensi, galeri, kontak, responsif, semua data dari JSON.
•	P1: Wisata/budaya terpisah, fasilitas dengan peta, animasi ringan, filter galeri.
•	P2: CMS, dashboard admin, layanan administrasi online.
10. Metrik Keberhasilan
•	Semua halaman inti berfungsi dan responsif.
•	Seluruh konten khusus desa berasal dari JSON.
•	Tidak ada konten dummy/rekaan pada versi publik.
•	Tidak ada tautan rusak atau gambar gagal dimuat.
•	npm run build berhasil dan website dapat di-deploy sebagai static site.
•	Tersedia panduan pembaruan JSON untuk pihak desa.
11. Risiko dan Mitigasi
•	Data terlambat: gunakan checklist dan sembunyikan bagian yang belum tersedia.
•	Data tidak konsisten: minta konfirmasi perangkat desa dan cantumkan periode.
•	Foto belum berizin: publikasikan hanya foto yang disetujui.
•	Waktu terbatas: selesaikan prioritas P0 terlebih dahulu.
12. Rencana 7 Hari
•	Hari 1: pengumpulan dan verifikasi data, aset, sitemap.
•	Hari 2: setup proyek, data loader, layout, beranda.
•	Hari 3: profil desa dan pemerintahan.
•	Hari 4: demografi dan potensi.
•	Hari 5: wisata/budaya, fasilitas, galeri, kontak.
•	Hari 6: responsive, aksesibilitas, SEO, QA.
•	Hari 7: revisi, build, deployment, dokumentasi dan serah terima.
Catatan Keputusan
Website ini sengaja dipilih sebagai static website karena kebutuhan utamanya adalah publikasi informasi dan waktu pengerjaan hanya satu minggu. Jika di masa depan desa membutuhkan pengelolaan konten mandiri melalui dashboard, kebutuhan tersebut dapat menjadi fase pengembangan terpisah.
