# Starter Kit Website Profil Desa

Paket dokumentasi pra-vibe-coding untuk membangun **website profil desa statis** dalam target pengerjaan 7 hari.

## Keputusan utama
- Jenis aplikasi: static website, tanpa backend dan tanpa database.
- Framework: React + Vite.
- Styling: Tailwind CSS (atau CSS modular jika setup Tailwind memperlambat).
- Sumber seluruh konten: file JSON di `public/data/`.
- Deployment: Cloudflare Pages atau GitHub Pages.
- Bahasa antarmuka: Bahasa Indonesia.
- Mobile-first dan responsif.

## Isi paket
- `docs/PRD.md` — Product Requirements Document.
- `docs/SRS.md` — kebutuhan fungsional dan nonfungsional.
- `docs/ARCHITECTURE.md` — arsitektur dan aturan implementasi.
- `docs/DATA_DICTIONARY.md` — struktur dan aturan JSON.
- `docs/CONTENT_CHECKLIST.md` — daftar data yang harus diminta ke desa.
- `docs/DEVELOPMENT_PLAN.md` — rencana pengerjaan 7 hari.
- `docs/ACCEPTANCE_CRITERIA.md` — kriteria selesai dan pengujian.
- `docs/VIBE_CODING_PROMPT.md` — prompt utama untuk AI coding assistant.
- `public/data/*.json` — template data awal yang harus diisi.

## Cara menggunakan
1. Isi file JSON dengan data desa yang sudah diverifikasi.
2. Letakkan foto/logo di `public/images/`, lalu sesuaikan path pada JSON.
3. Berikan `docs/PRD.md`, `docs/ARCHITECTURE.md`, `docs/DATA_DICTIONARY.md`, dan `docs/VIBE_CODING_PROMPT.md` kepada AI coding assistant.
4. Minta AI membangun aplikasi bertahap sesuai `DEVELOPMENT_PLAN.md`.
5. Jalankan pemeriksaan sesuai `ACCEPTANCE_CRITERIA.md`.

## Aturan penting data
**Jangan menulis konten spesifik desa langsung di komponen React.** Nama desa, alamat, narasi, angka statistik, perangkat desa, daftar potensi, fasilitas, galeri, kontak, navigasi, dan metadata SEO harus berasal dari JSON. Teks UI generik seperti “Baca Selengkapnya” boleh menjadi konstanta antarmuka.

Data penduduk hanya dalam bentuk agregat. Jangan masukkan NIK, nomor KK, tanggal lahir lengkap, nomor telepon pribadi, atau data pribadi warga.
