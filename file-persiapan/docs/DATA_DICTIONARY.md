# Data Dictionary & JSON Contract

Semua file berada di `public/data/`. Format UTF-8, JSON valid, gunakan camelCase. Jangan memasukkan komentar ke dalam JSON.

## Prinsip umum
- Gunakan `null` atau array kosong untuk data yang belum tersedia; jangan mengarang.
- Setiap data statistik harus memiliki periode/tahun.
- Tambahkan `source` untuk menjelaskan asal data.
- `isDraft: true` menandai data yang belum diverifikasi; data draft tidak boleh ditampilkan di website publik.
- Path gambar relatif terhadap root publik, contoh `/images/hero-desa.jpg`.
- Semua file publik dapat diakses umum.

## File
### site.json
Identitas situs, nama desa, logo, tagline, navigasi, footer, SEO default, dan metadata situs.

### village.json
Profil, alamat administratif, geografi, batas wilayah, sejarah, visi, dan misi.

### government.json
Kepala desa, perangkat desa, struktur organisasi, dan periode jabatan. Hanya data yang disetujui untuk publikasi.

### demographics.json
Statistik agregat: total penduduk, KK, jenis kelamin, kelompok usia, dan distribusi wilayah. Sertakan periode dan sumber.

### potentials.json
Daftar kategori potensi dan item unggulan seperti pertanian, UMKM, peternakan, atau produk lokal.

### tourism-culture.json
Destinasi, budaya, tradisi, kesenian, kuliner, dan agenda yang sudah diverifikasi.

### facilities.json
Daftar fasilitas umum seperti pendidikan, kesehatan, ibadah, olahraga, dan layanan publik.

### gallery.json
Daftar foto dengan judul, caption, kategori, tanggal opsional, path, dan alt text.

### contact.json
Alamat kantor, jam layanan, telepon/email resmi, tautan media sosial, peta, dan koordinat.

## Aturan tampilan
- Jangan render object/array kosong sebagai section kosong.
- Jangan tampilkan field null atau string kosong.
- Jangan tampilkan item `isDraft: true`.
- Tampilkan periode data dekat dengan grafik/angka.
- Jangan menampilkan nomor kontak pribadi tanpa persetujuan.
