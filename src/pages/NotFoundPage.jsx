import { Link } from 'react-router-dom';

export function NotFoundPage() {
  return (
    <section className="flex-1">
      <div className="wrap py-16 md:py-24">
        <div className="grid grid-cols-1 md:grid-cols-2 gap-8 md:gap-12 items-center">
          <div>
            <h1 className="font-display text-4xl mb-4" style={{ color: '#2a1d17' }}>
              Halaman profil desa tidak ditemukan
            </h1>
            <p className="mb-8 max-w-md leading-relaxed" style={{ color: '#65564c' }}>
              Halaman ini tidak tersedia di website Desa Raksajaya, Kecamatan Sodonghilir,
              Kabupaten Tasikmalaya. Kembali ke beranda untuk menjelajah profil, pemerintahan,
              demografi, dan fasilitas desa.
            </p>
            <Link
              to="/"
              className="inline-flex items-center px-6 min-h-[44px] text-sm font-medium transition-transform hover:-translate-y-0.5"
              style={{ background: '#456f3a', color: '#ffffff' }}
            >
              Lihat beranda desa
            </Link>
          </div>
          <Link to="/" className="photo-link block" aria-label="Kembali ke beranda desa">
            <img
              src="/img/photo-f163902486-960.jpg"
              srcSet="/img/photo-f163902486-500.jpg 500w, /img/photo-f163902486-960.jpg 960w, /img/photo-f163902486-1280.jpg 1280w"
              sizes="(max-width: 767px) 100vw, 50vw"
              width="960"
              height="540"
              alt="Sawah dan perbukitan Desa Raksajaya pada pagi hari"
              loading="lazy"
              decoding="async"
              data-source="stand-in"
              data-subject="sawah desa"
              className="w-full h-auto"
            />
          </Link>
        </div>
      </div>
    </section>
  );
}
