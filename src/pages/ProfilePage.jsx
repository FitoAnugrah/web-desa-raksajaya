import { Link } from 'react-router-dom';
import { useVillageData } from '../hooks/useVillageData';
import { LoadingSpinner } from '../components/common/LoadingSpinner';
import { ErrorMessage } from '../components/common/ErrorMessage';

export function ProfilePage() {
  const { data, loading, error } = useVillageData('village.json');

  if (loading) return <LoadingSpinner />;
  if (error) return <ErrorMessage error={error} />;
  if (!data) return null;

  const lat = data.geography.coordinates.latitude;
  const lng = data.geography.coordinates.longitude;
  const mapUrl = `https://www.openstreetmap.org/export/embed.html?bbox=${lng - 0.02},${lat - 0.02},${lng + 0.02},${lat + 0.02}&layer=mapnik&marker=${lat},${lng}`;
  const mapExternalUrl = `https://www.openstreetmap.org/?mlat=${lat}&mlon=${lng}#map=15/${lat}/${lng}`;

  const identityItems = [
    { label: 'Nama Desa', value: data.identity.fullName, icon: 'home' },
    { label: 'Kode Wilayah', value: data.identity.administrativeCode, icon: 'code' },
    { label: 'Kecamatan', value: data.identity.address.district, icon: 'pin' },
    { label: 'Kabupaten', value: data.identity.address.regency, icon: 'map' },
    { label: 'Provinsi', value: data.identity.address.province, icon: 'flag' },
    { label: 'Kode Pos', value: data.identity.address.postalCode, icon: 'mail' },
    { label: 'Tahun Berdiri', value: data.identity.establishmentYear, icon: 'calendar' },
    { label: 'Tokoh Pendiri', value: data.identity.founder, icon: 'user' },
  ];

  return (
    <div>
      {/* ══ HEADER — full-bleed foto jernih + scrim tipis di bawah ══ */}
      <section className="profile-hero">
        <img
          src="/img/photo-f163902486.jpg"
          srcSet="/img/photo-f163902486-500.jpg 500w, /img/photo-f163902486-960.jpg 960w, /img/photo-f163902486-1280.jpg 1280w, /img/photo-f163902486.jpg 1600w"
          sizes="100vw"
          width="1600"
          height="899"
          alt="Pemandangan sawah dan perbukitan Desa Raksajaya"
          fetchPriority="high"
          decoding="async"
          className="hero-image"
        />
        <div className="profile-hero-scrim"></div>
        <div className="profile-hero-content">
          <div className="wrap">
            <div className="hero-enter">
              <p className="hero-eyebrow">Profil · Identitas dan sejarah</p>
              <h1 className="profile-hero-title">{data.identity.fullName}</h1>
              <p className="profile-hero-lead">
                Kec. {data.identity.address.district}, Kab. {data.identity.address.regency}, {data.identity.address.province}
              </p>

              <div className="profile-facts-bar">
                <div className="profile-fact">
                  <span className="profile-fact-label">Berdiri</span>
                  <span className="profile-fact-value">{data.identity.establishmentYear}</span>
                </div>
                <div className="profile-fact">
                  <span className="profile-fact-label">Luas wilayah</span>
                  <span className="profile-fact-value">{data.geography.area.value} ha</span>
                </div>
                <div className="profile-fact">
                  <span className="profile-fact-label">Kode wilayah</span>
                  <span className="profile-fact-value">{data.identity.administrativeCode}</span>
                </div>
                <div className="profile-fact">
                  <span className="profile-fact-label">Tokoh pendiri</span>
                  <span className="profile-fact-value">{data.identity.founder}</span>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* ══ IDENTITAS — editorial 2 kolom minimalis dengan garis tipis ══ */}
      <section className="content-section-cream profile-section-tight">
        <div className="wrap">
          <div className="editorial-split">
            <div className="editorial-split-aside">
              <p className="section-eyebrow-dark">Data Dasar</p>
              <h2 className="section-heading" style={{ marginBottom: '0.875rem' }}>
                Identitas Desa
              </h2>
              <p className="editorial-aside-copy">
                Ringkasan administrasi resmi Pemerintah {data.identity.fullName} di lereng Kecamatan {data.identity.address.district}.
              </p>
            </div>
            <dl className="identity-dl">
              {identityItems.map((item, i) => (
                <div key={i} className="identity-row">
                  <dt className="identity-row-label">{item.label}</dt>
                  <dd className="identity-row-value">{item.value}</dd>
                </div>
              ))}
            </dl>
          </div>
        </div>
      </section>

      {/* ══ GEOGRAFI — foto sawah background + grid 2 kolom bersih ══ */}
      <section
        className="photo-section geo-photo"
        style={{ backgroundImage: "url('/img/photo-f197578047.jpg')" }}
      >
        <div className="photo-overlay-forest"></div>
        <div className="wrap geo-grid">
          {/* Kolom kiri: luas + batas wilayah */}
          <div className="geo-left">
            <p className="section-eyebrow-light">Geografi</p>
            <h2 className="glass-heading" style={{ color: '#ffffff' }}>Geografi Wilayah</h2>
            <div className="area-glass">
              <p className="area-num">
                {data.geography.area.value}
                <span className="area-unit">ha</span>
              </p>
              <p className="area-lbl">Luas Wilayah Administrasi</p>
            </div>
            <div className="boundaries-grid">
              {[
                { dir: 'Utara', val: data.geography.boundaries.north, arrow: '↑' },
                { dir: 'Selatan', val: data.geography.boundaries.south, arrow: '↓' },
                { dir: 'Timur', val: data.geography.boundaries.east, arrow: '→' },
                { dir: 'Barat', val: data.geography.boundaries.west, arrow: '←' },
              ].map((b, i) => (
                <div key={i} className="bound-card">
                  <span className="bound-arrow" aria-hidden="true">{b.arrow}</span>
                  <div>
                    <p className="bound-dir">{b.dir}</p>
                    <p className="bound-val">{b.val}</p>
                  </div>
                </div>
              ))}
            </div>
          </div>
          {/* Kolom kanan: peta */}
          <div className="glass-card map-card">
            <div className="map-header-dark">
              <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24" aria-hidden="true">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.75} d="M17.657 16.657L13.414 20.9a1.998 1.998 0 01-2.827 0l-4.244-4.243a8 8 0 1111.314 0z" />
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.75} d="M15 11a3 3 0 11-6 0 3 3 0 016 0z" />
              </svg>
              <span>Lokasi Kantor Desa</span>
            </div>
            <iframe
              src={mapUrl}
              className="map-iframe"
              title="Peta lokasi Desa Raksajaya"
              loading="lazy"
            ></iframe>
            <div className="map-footer-bar">
              <span className="map-coord">{lat}°, {lng}°</span>
              <a
                href={mapExternalUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="map-external-link"
              >
                Buka peta penuh →
              </a>
            </div>
          </div>
        </div>
      </section>

      {/* ══ SEJARAH NARASI — layout editorial 2 kolom ══ */}
      <section className="content-section-cream">
        <div className="wrap">
          <div className="history-editorial-grid">
            <div className="history-editorial-aside">
              <p className="section-eyebrow-dark">Sejarah Desa</p>
              <h2 className="section-heading" style={{ marginBottom: '1rem' }}>
                Dari Kampung Gembor hingga Hari Ini
              </h2>
              <div className="history-aside-meta">
                <div>
                  <p className="history-aside-label">Berdiri sejak</p>
                  <p className="history-aside-value">{data.identity.establishmentYear}</p>
                </div>
                <div>
                  <p className="history-aside-label">Tokoh pendiri</p>
                  <p className="history-aside-value">{data.identity.founder}</p>
                </div>
              </div>
            </div>
            <div className="history-editorial-body">
              <p className="narrative-text">
                {data.history?.narrative}
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* ══ TIMELINE — background putih, kartu bersih kontras tinggi ══ */}
      {data.history?.timeline?.length > 0 && (
        <section className="content-section-white">
          <div className="wrap">
            <div className="text-center mb-14">
              <p className="section-eyebrow-dark">Jejak Langkah</p>
              <h2 className="section-heading-center" style={{ marginBottom: 0 }}>
                Perkembangan Desa
              </h2>
            </div>
            <div className="timeline-zigzag">
              {data.history.timeline.map((t, i) => (
                <div key={i} className={`timeline-item ${i % 2 === 0 ? 'left' : 'right'}`}>
                  <div className="timeline-content">
                    <span className="timeline-year">{t.year}</span>
                    <h3 className="timeline-title">{t.event}</h3>
                    <p className="timeline-description">{t.description}</p>
                  </div>
                  <div className="timeline-dot"></div>
                </div>
              ))}
            </div>
          </div>
        </section>
      )}

      {/* ══ PERISTIWA PENTING — foto terasering + grid kartu glass modern ══ */}
      {data.history?.importantEvents?.length > 0 && (
        <section
          className="photo-section events-photo"
          style={{ backgroundImage: "url('/img/photo-f152722165-500.jpg')" }}
        >
          <div className="photo-overlay-deep"></div>
          <div className="wrap" style={{ position: 'relative', zIndex: 2 }}>
            <div className="text-center mb-12">
              <p className="section-eyebrow-light">Arsip Perjalanan</p>
              <h2 className="section-heading-center" style={{ color: '#ffffff', marginBottom: 0 }}>
                Peristiwa Penting
              </h2>
            </div>
            <div className="events-grid">
              {data.history.importantEvents.map((ev, i) => (
                <div key={i} className="event-card-glass">
                  <span className="event-date">{ev.date}</span>
                  <h3 className="event-title">{ev.title}</h3>
                  <p className="event-description">{ev.description}</p>
                </div>
              ))}
            </div>
            <div className="flex flex-wrap gap-3.5 justify-center mt-14">
              <Link to="/pemerintahan" className="btn btn-sand">
                Lihat Pemerintahan
                <svg className="btn-arrow w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24" aria-hidden="true">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M17 8l4 4m0 0l-4 4m4-4H3" />
                </svg>
              </Link>
              <Link to="/demografi" className="btn btn-outline-cream">
                Jelajahi Data Warga
              </Link>
            </div>
          </div>
        </section>
      )}
    </div>
  );
}
