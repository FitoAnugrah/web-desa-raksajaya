import { Link } from 'react-router-dom';
import { useVillageData } from '../hooks/useVillageData';
import { LoadingSpinner } from '../components/common/LoadingSpinner';
import { ErrorMessage } from '../components/common/ErrorMessage';
import { formatNumber } from '../utils/formatters';

export function HomePage() {
  const { data: siteData, loading: l1, error: e1 } = useVillageData('site.json');
  const { data: villageData, loading: l2, error: e2 } = useVillageData('village.json');
  const { data: demoData, loading: l3, error: e3 } = useVillageData('demographics.json');
  const { data: facilitiesData, loading: l4, error: e4 } = useVillageData('facilities.json');

  if (l1 || l2 || l3 || l4) return <LoadingSpinner />;
  if (e1 || e2 || e3 || e4) return <ErrorMessage error={e1 || e2 || e3 || e4} />;

  const facilityTotal = facilitiesData
    ? Object.values(facilitiesData).reduce((sum, c) => sum + (c?.totalCount || 0), 0)
    : null;

  return (
    <>
      {/* HERO — place Recipe 3: the photograph fills the first screen */}
      <section className="hero-place" style={{ backgroundImage: "url('/img/photo-f163902486-1280.jpg')" }}>
        <img
          src="/img/photo-f163902486.jpg"
          srcSet="/img/photo-f163902486-500.jpg 500w, /img/photo-f163902486-960.jpg 960w, /img/photo-f163902486-1280.jpg 1280w, /img/photo-f163902486.jpg 1600w"
          sizes="(max-width: 639px) 223vw, 100vw"
          width="1600"
          height="899"
          alt="Sawah dan perbukitan Desa Raksajaya pada pagi hari"
          fetchPriority="high"
          decoding="async"
          data-phone-fill
          data-source="stand-in"
          data-subject="sawah desa"
          className="sr-only"
        />
        <div className="wrap">
          <div className="hero-enter inline-block pb-14 pt-24 pr-8 max-w-2xl">
            <div className="px-7 py-7" style={{ background: 'rgba(42,29,23,0.88)' }}>
              <p className="text-xs uppercase tracking-widest mb-4" style={{ color: '#e5e1d8' }}>
                Kecamatan Sodonghilir · Kabupaten Tasikmalaya · Jawa Barat
              </p>
              <h1 className="font-display text-4xl sm:text-5xl lg:text-6xl mb-6 leading-tight" style={{ color: '#ffffff' }}>
                Desa Raksajaya
              </h1>
              <p className="text-lg leading-relaxed mb-4" style={{ color: '#e5e1d8' }}>
                {formatNumber(demoData?.summary?.totalPopulation)} penduduk di {villageData?.geography?.area?.value} hektare
                lereng Sodonghilir: sawah, kebun rakyat, dan kampung yang tumbuh dari hasil bumi.
              </p>
              <div className="flex flex-wrap gap-4">
                <Link
                  to="/profil"
                  className="inline-flex items-center px-6 min-h-[44px] text-sm font-medium transition-transform hover:-translate-y-0.5 active:translate-y-0"
                  style={{ background: '#e5e1d8', color: '#2a1d17' }}
                >
                  Lihat profil desa
                </Link>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* SEJARAH & STATISTIK — split with numbers, one screen */}
      <section className="screen" style={{ background: '#2a1d17', color: '#e5e1d8' }}>
        <div className="wrap py-20 w-full">
          <div className="grid grid-cols-1 md:grid-cols-12 gap-8 items-start">
            <div className="md:col-span-6">
              <h2 className="font-display text-3xl mb-6" style={{ color: '#e5e1d8' }}>
                Sejarah desa Raksajaya
              </h2>
              <p className="leading-relaxed mb-5" style={{ color: '#e5e1d8' }}>
                {villageData?.history?.narrative}
              </p>
              <p className="leading-relaxed mb-8" style={{ color: '#e5e1d8' }}>
                Sejak {villageData?.identity?.establishmentYear}, Raksajaya berkembang dari kampung pertanian
                menjadi desa definitif dengan kode wilayah {villageData?.identity?.administrativeCode},
                berpusat di Kampung Gembor.
              </p>
              <div className="grid grid-cols-2 gap-x-6 gap-y-8 mb-8">
                <div>
                  <p className="font-display text-3xl mb-1">{formatNumber(demoData?.summary?.totalPopulation)}</p>
                  <p className="text-xs" style={{ color: '#a89f95' }}>Penduduk · {demoData?.meta?.dataYear}</p>
                </div>
                <div>
                  <p className="font-display text-3xl mb-1">{formatNumber(demoData?.summary?.totalHouseholds)}</p>
                  <p className="text-xs" style={{ color: '#a89f95' }}>Kepala keluarga</p>
                </div>
                <div>
                  <p className="font-display text-3xl mb-1">{villageData?.geography?.area?.value}</p>
                  <p className="text-xs" style={{ color: '#a89f95' }}>Hektare wilayah</p>
                </div>
                <div>
                  <p className="font-display text-3xl mb-1">{demoData?.administrativeDivisions?.hamlets}</p>
                  <p className="text-xs" style={{ color: '#a89f95' }}>Dusun · {demoData?.administrativeDivisions?.rw} RW · {demoData?.administrativeDivisions?.rt} RT</p>
                </div>
              </div>
              <Link
                to="/profil"
                className="inline-flex items-center px-6 min-h-[44px] text-sm font-medium transition-transform hover:-translate-y-0.5"
                style={{ background: '#e5e1d8', color: '#2a1d17' }}
              >
                Lihat profil desa
              </Link>
            </div>
            <div className="md:col-span-6">
              <Link to="/profil" className="photo-link block" aria-label="Lihat profil desa">
                <img
                  src="/img/photo-f197578047.jpg"
                  srcSet="/img/photo-f197578047-500.jpg 500w, /img/photo-f197578047-960.jpg 960w, /img/photo-f197578047.jpg 1280w"
                  sizes="(max-width: 767px) 100vw, 50vw"
                  width="1280"
                  height="719"
                  alt="Hamparan sawah hijau di wilayah desa"
                  loading="lazy"
                  decoding="async"
                  data-source="stand-in"
                  data-subject="sawah hijau"
                  className="w-full h-auto"
                />
              </Link>
            </div>
          </div>
        </div>
      </section>

      {/* FASILITAS — surface band with photo row */}
      <section className="screen" style={{ background: '#dad5ca' }}>
        <div className="wrap py-20 w-full">
          <div className="grid grid-cols-1 md:grid-cols-12 gap-8 items-start">
            <div className="md:col-span-5">
              <h2 className="font-display text-3xl mb-6" style={{ color: '#2a1d17' }}>
                Fasilitas umum desa
              </h2>
              <p className="leading-relaxed mb-8" style={{ color: '#3d2f27' }}>
                Dari {facilitiesData?.education?.totalCount} lembaga pendidikan hingga{' '}
                {facilitiesData?.worship?.totalCount} masjid: {facilityTotal} unit fasilitas
                melayani {formatNumber(demoData?.summary?.totalHouseholds)} kepala keluarga di lima dusun.
              </p>
              <Link
                to="/fasilitas"
                className="inline-flex items-center px-6 min-h-[44px] text-sm font-medium transition-transform hover:-translate-y-0.5"
                style={{ background: '#2a1d17', color: '#ffffff' }}
              >
                Lihat semua fasilitas
              </Link>
            </div>
            <div className="md:col-span-7">              <Link to="/fasilitas" className="photo-link block" aria-label="Lihat semua fasilitas">
                <img
                  src="/img/photo-f114405882-960.jpg"
                  srcSet="/img/photo-f114405882-500.jpg 500w, /img/photo-f114405882-960.jpg 960w"
                  sizes="(max-width: 767px) 100vw, 58vw"
                  width="960"
                  height="565"
                  alt="Persawahan desa dari udara"
                  loading="lazy"
                  decoding="async"
                  data-source="stand-in"
                  data-subject="persawahan"
                  className="w-full h-auto"
                />
              </Link>
            </div>
          </div>
        </div>
      </section>

      {/* DEMOGRAFI — closing split with the main action */}
      <section className="screen">
        <div className="wrap py-20 w-full">
          <div className="grid grid-cols-1 md:grid-cols-12 gap-8 items-start">
            <div className="md:col-span-6">
              <h2 className="font-display text-3xl mb-10" style={{ color: '#2a1d17' }}>
                Demografi desa Raksajaya
              </h2>
              <div className="grid grid-cols-2 gap-x-6 gap-y-8 mb-8">
                <div>
                  <p className="font-display text-3xl mb-1" style={{ color: '#2a1d17' }}>
                    {formatNumber(demoData?.summary?.maleCount)}
                  </p>
                  <p className="text-xs" style={{ color: '#5c4c42' }}>Penduduk laki-laki</p>
                </div>
                <div>
                  <p className="font-display text-3xl mb-1" style={{ color: '#2a1d17' }}>
                    {formatNumber(demoData?.summary?.femaleCount)}
                  </p>
                  <p className="text-xs" style={{ color: '#5c4c42' }}>Penduduk perempuan</p>
                </div>
                <div>
                  <p className="font-display text-3xl mb-1" style={{ color: '#2a1d17' }}>
                    {demoData?.ageGroups?.[0]?.count ? formatNumber(demoData.ageGroups[0].count) : '—'}
                  </p>
                  <p className="text-xs" style={{ color: '#5c4c42' }}>Penduduk usia 0–17 tahun</p>
                </div>
                <div>
                  <p className="font-display text-3xl mb-1" style={{ color: '#2a1d17' }}>
                    {demoData?.administrativeDivisions?.rw} RW · {demoData?.administrativeDivisions?.rt} RT
                  </p>
                  <p className="text-xs" style={{ color: '#5c4c42' }}>Wilayah administrasi</p>
                </div>
              </div>
              <Link
                to="/demografi"
                className="inline-flex items-center px-6 min-h-[44px] text-sm font-medium transition-transform hover:-translate-y-0.5"
                style={{ background: '#2a1d17', color: '#ffffff' }}
              >
                Lihat data demografi
              </Link>
            </div>
            <div className="md:col-span-6">
              <Link to="/demografi" className="photo-link block" aria-label="Lihat data demografi">
                <img
                  src="/img/photo-f152722165-500.jpg"
                  sizes="(max-width: 767px) 100vw, 50vw"
                  width="500"
                  height="333"
                  alt="Terasering sawah tropis di wilayah desa"
                  loading="lazy"
                  decoding="async"
                  data-source="stand-in"
                  data-subject="terasering"
                  className="w-full h-auto"
                />
              </Link>
            </div>
          </div>
        </div>
      </section>
    </>
  );
}
