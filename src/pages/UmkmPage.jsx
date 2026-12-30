import { Link } from 'react-router-dom';
import { useVillageData } from '../hooks/useVillageData';
import { LoadingSpinner } from '../components/common/LoadingSpinner';
import { ErrorMessage } from '../components/common/ErrorMessage';
import { Reveal } from '../components/common/Reveal';

function resolvePhoto(photo) {
  if (!photo) return null;
  if (photo.startsWith('http://') || photo.startsWith('https://') || photo.startsWith('/')) {
    return photo;
  }
  return `/img/${photo}`;
}

export function UmkmPage() {
  const { data, loading, error } = useVillageData('economy.json');

  if (loading) return <LoadingSpinner />;
  if (error) return <ErrorMessage error={error} />;

  const items = data?.umkm || [];
  const isComingSoon = data?.umkmStatus === 'coming_soon' || items.length === 0;

  return (
    <div>
      {/* ══ HERO FULL-BLEED ══ */}
      <section className="profile-hero">
        <img
          src="/img/desa/gerbang-desa.jpeg"
          alt="Gerbang Desa Raksajaya"
          fetchPriority="high"
          className="hero-image"
        />
        <div className="profile-hero-scrim"></div>
        <div className="profile-hero-content">
          <div className="wrap">
            <div className="hero-enter">
              <p className="hero-eyebrow">Ekonomi Lokal · Usaha Warga</p>
              <h1 className="profile-hero-title">UMKM Desa Raksajaya</h1>
              <p className="profile-hero-lead">
                {isComingSoon
                  ? 'Direktori usaha mikro, kecil, dan menengah warga Desa Raksajaya sedang dalam tahap pendataan.'
                  : `Mengenal ${items.length} usaha mikro, kecil, dan menengah yang dikelola langsung oleh warga desa.`}
              </p>

              <div className="profile-facts-bar">
                <div className="profile-fact">
                  <span className="profile-fact-label">Status</span>
                  <span className="profile-fact-value">{isComingSoon ? 'Segera Hadir' : `${items.length} usaha`}</span>
                </div>
                <div className="profile-fact">
                  <span className="profile-fact-label">Lokasi</span>
                  <span className="profile-fact-value">Desa Raksajaya</span>
                </div>
                <div className="profile-fact">
                  <span className="profile-fact-label">Kecamatan</span>
                  <span className="profile-fact-value">Sodonghilir</span>
                </div>
                <div className="profile-fact">
                  <span className="profile-fact-label">Potensi utama</span>
                  <span className="profile-fact-value">Petani Aren</span>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* ══ DAFTAR UMKM ATAU STATUS COMING SOON ══ */}
      <section className="content-section-cream profile-section-tight">
        <div className="wrap">
          {isComingSoon ? (
            <Reveal className="umkm-coming-card">
              <span className="umkm-coming-badge">Coming Soon</span>
              <h2 className="umkm-coming-title">Data UMKM Sedang Disiapkan</h2>
              <p className="umkm-coming-desc">
                Kami sedang mengumpulkan profil usaha, foto produk, serta informasi kontak dari pelaku UMKM warga Desa Raksajaya agar tampil lengkap dan akurat.
              </p>
              <div className="flex flex-wrap gap-3.5 justify-center">
                <Link to="/petani-aren" className="btn btn-secondary">
                  Jelajahi Petani Aren
                  <svg className="btn-arrow w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24" aria-hidden="true">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M17 8l4 4m0 0l-4 4m4-4H3" />
                  </svg>
                </Link>
                <Link
                  to="/kontak#form-surat"
                  className="btn"
                  style={{ borderColor: 'rgba(20,83,45,0.25)', color: 'var(--forest)', background: '#ffffff' }}
                >
                  Daftarkan Usaha Anda
                </Link>
              </div>
            </Reveal>
          ) : (
            <>
              <Reveal className="text-center mb-12">
                <p className="section-eyebrow-dark">Direktori Usaha</p>
                <h2 className="section-heading-center" style={{ marginBottom: '0.75rem' }}>
                  Usaha Warga Desa
                </h2>
                <p className="fac-sub">
                  Setiap usaha dikelola oleh warga lokal dan dapat diperbarui melalui file <code>public/data/economy.json</code>.
                </p>
              </Reveal>

              <div className="umkm-showcase-list">
                {items.map((u, idx) => {
                  const src = resolvePhoto(u.photo);
                  const isReversed = idx % 2 === 1;
                  return (
                    <Reveal
                      key={u.id || idx}
                      delay={idx * 100}
                      className={`umkm-showcase-card interactive-card ${isReversed ? 'is-reversed' : ''}`}
                    >
                      <div className="umkm-showcase-media">
                        {src ? (
                          <img src={src} alt={u.name} loading="lazy" className="fac-photo-img" />
                        ) : (
                          <div className="fac-photo-placeholder">
                            <div className="fac-photo-placeholder-icon">
                              <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24" aria-hidden="true">
                                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.75} d="M3 7h18l-1.5 11.5A2 2 0 0117.5 20h-11a2 2 0 01-2-1.5L3 7zm3-3h12l1 3H5l1-3z" />
                              </svg>
                            </div>
                            <span className="fac-photo-placeholder-label">Foto {u.name}</span>
                          </div>
                        )}
                        <span className="potensi-badge">UMKM {String(idx + 1).padStart(2, '0')}</span>
                      </div>

                      <div className="umkm-showcase-body">
                        <p className="section-eyebrow-dark" style={{ marginBottom: '8px' }}>
                          {u.category}
                        </p>
                        <h3 className="umkm-showcase-title">{u.name}</h3>
                        <p className="narrative-text" style={{ fontSize: '15.5px', lineHeight: 1.75 }}>
                          {u.description}
                        </p>

                        <dl className="umkm-meta-dl">
                          {u.owner && (
                            <div>
                              <dt>Pemilik</dt>
                              <dd>{u.owner}</dd>
                            </div>
                          )}
                          {u.location && (
                            <div>
                              <dt>Lokasi</dt>
                              <dd>{u.location}</dd>
                            </div>
                          )}
                          {u.contact && (
                            <div>
                              <dt>Kontak</dt>
                              <dd>{u.contact}</dd>
                            </div>
                          )}
                        </dl>

                        {u.products?.length > 0 && (
                          <div className="potensi-tags" style={{ paddingTop: '12px', marginTop: 0 }}>
                            {u.products.map((prod, i) => (
                              <span key={i} className="potensi-tag">{prod}</span>
                            ))}
                          </div>
                        )}
                      </div>
                    </Reveal>
                  );
                })}
              </div>
            </>
          )}
        </div>
      </section>

      {/* ══ CTA PENUTUP ══ */}
      {!isComingSoon && (
        <section className="content-section-white" style={{ padding: '64px 0' }}>
          <div className="wrap text-center">
            <h2 className="section-heading-center" style={{ fontSize: 'clamp(1.6rem, 3vw, 2.2rem)', marginBottom: '0.75rem' }}>
              Lihat Juga Potensi Utama Desa
            </h2>
            <p className="fac-sub" style={{ marginBottom: '28px' }}>
              Selain UMKM warga, Desa Raksajaya memiliki komoditas unggulan petani aren.
            </p>
            <div className="flex flex-wrap gap-3.5 justify-center">
              <Link to="/petani-aren" className="btn btn-secondary">
                Jelajahi Petani Aren
                <svg className="btn-arrow w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24" aria-hidden="true">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M17 8l4 4m0 0l-4 4m4-4H3" />
                </svg>
              </Link>
              <Link
                to="/kontak#form-surat"
                className="btn"
                style={{ borderColor: 'rgba(20,83,45,0.25)', color: 'var(--forest)', background: 'transparent' }}
              >
                Hubungi Kantor Desa
              </Link>
            </div>
          </div>
        </section>
      )}
    </div>
  );
}
