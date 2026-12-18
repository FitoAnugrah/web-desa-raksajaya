# Architecture & Implementation Guide

## 1. Arsitektur
Static frontend:
Browser → React UI → data service/fetch → JSON files in `/data` → rendered pages.

Tidak ada:
- server API;
- database;
- login;
- dashboard;
- proses tulis data dari browser.

## 2. Struktur Folder yang Disarankan
```text
village-website/
├── public/
│   ├── data/
│   │   ├── site.json
│   │   ├── village.json
│   │   ├── government.json
│   │   ├── demographics.json
│   │   ├── potentials.json
│   │   ├── tourism-culture.json
│   │   ├── facilities.json
│   │   ├── gallery.json
│   │   └── contact.json
│   └── images/
├── src/
│   ├── components/
│   ├── layouts/
│   ├── pages/
│   ├── services/
│   │   └── content.js
│   ├── hooks/
│   ├── styles/
│   ├── utils/
│   ├── App.jsx
│   └── main.jsx
├── docs/
└── package.json
```

## 3. Aturan Sumber Data
- Semua data khusus desa wajib di `public/data/*.json`.
- Aset gambar disimpan di `public/images/`; JSON hanya menyimpan path gambar.
- Tidak boleh menyalin nama desa, nama pejabat, statistik, alamat, narasi, daftar UMKM, atau kontak ke komponen.
- Label UI generik (misalnya “Selengkapnya”, “Kembali”, “Memuat…”) boleh menjadi teks antarmuka.
- Data navigasi, footer, SEO, dan identitas situs juga harus dibaca dari `site.json`.
- Buat satu modul `content.js` untuk memuat JSON dan menangani error.
- Gunakan satu format penamaan field yang konsisten (camelCase).

## 4. Contoh Data Service
```js
const DATA_BASE = `${import.meta.env.BASE_URL}data`;

export async function loadJson(fileName) {
  const response = await fetch(`${DATA_BASE}/${fileName}`);
  if (!response.ok) {
    throw new Error(`Gagal memuat ${fileName}: ${response.status}`);
  }
  return response.json();
}
```

Muat beberapa file secara paralel jika sesuai:
```js
const [site, village, government] = await Promise.all([
  loadJson("site.json"),
  loadJson("village.json"),
  loadJson("government.json"),
]);
```

## 5. Rute
Rute yang disarankan:
- `/` — Beranda
- `/profil` — Profil Desa
- `/pemerintahan` — Pemerintahan
- `/demografi` — Demografi
- `/potensi` — Potensi Desa
- `/wisata-budaya` — Wisata & Budaya
- `/fasilitas` — Fasilitas Umum
- `/galeri` — Galeri
- `/kontak` — Kontak

Pastikan konfigurasi hosting mendukung fallback SPA ke `index.html`, atau gunakan strategi routing yang sesuai dengan host.

## 6. Komponen yang Disarankan
- `SiteHeader`, `SiteFooter`, `PageHero`, `SectionHeading`
- `StatCard`, `GovernmentCard`, `PotentialCard`, `FacilityCard`
- `GalleryGrid`, `ImageLightbox`, `MapEmbed`
- `LoadingState`, `ErrorState`, `EmptyState`

## 7. Keamanan dan Privasi
- Jangan menyimpan data pribadi warga.
- Hanya publikasikan nomor kontak resmi yang disetujui.
- Validasi URL eksternal sebelum ditampilkan.
- Jangan memasukkan credential/API key ke JSON publik.
- Ingat bahwa semua JSON dalam `public/` dapat diakses siapa pun.

## 8. Deployment
Build static dan deploy folder hasil build (`dist/`). Untuk GitHub Pages, atur `base` pada Vite sesuai nama repository bila diperlukan. Untuk Cloudflare Pages, gunakan build command `npm run build` dan output directory `dist`.
