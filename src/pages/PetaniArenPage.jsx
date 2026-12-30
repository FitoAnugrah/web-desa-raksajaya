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

export function PetaniArenPage() {
  const { data, loading, error } = useVillageData('economy.json');

  if (loading) return <LoadingSpinner />;
  if (error) return <ErrorMessage error={error} />;

  const aren = data?.featured;
  if (!aren) return null;

  const heroSrc = resolvePhoto(aren.heroPhoto) || '/img/desa/petani-aren-hero.jpg';

  return (
    <div>
      {/* ══ HERO FULL-BLEED ══ */}
      <section className="profile-hero">
        <img
          src={heroSrc}
          sizes="100vw"
          alt={aren.title}
          fetchPriority="high"
          decoding="async"
          className="hero-image"
        />
        <div className="profile-hero-scrim"></div>
        <div className="profile-hero-content">
          <div className="wrap">
            <div className="hero-enter">
              <p className="hero-eyebrow">{aren.badge || 'Potensi Unggulan'} · Desa Raksajaya</p>
              <h1 className="profile-hero-title">{aren.title}</h1>
              <p className="profile-hero-lead">{aren.subtitle}</p>

              {aren.facts?.length > 0 && (
                <div className="profile-facts-bar">
                  {aren.facts.slice(0, 4).map((fact, idx) => (
                    <div key={idx} className="profile-fact">
                      <span className="profile-fact-label">{fact.label}</span>
                      <span className="profile-fact-value">{fact.value}</span>
                    </div>
                  ))}
                </div>
              )}
            </div>
          </div>
        </div>
      </section>

      {/* ══ CERITA & PENJELASAN EDITORIAL ══ */}
      <section className="content-section-cream profile-section-tight">
        <div className="wrap">
          <div className="editorial-split">
            <Reveal className="editorial-split-aside">
              <p className="section-eyebrow-dark">Komoditas Utama</p>
              <h2 className="section-heading" style={{ marginBottom: '1rem' }}>
                Mengenal Aren Raksajaya
              </h2>
              <p className="editorial-aside-copy">
                {aren.description}
              </p>
              {aren.highlights?.length > 0 && (
                <div className="potensi-tags" style={{ marginTop: '20px', paddingTop: 0 }}>
                  {aren.highlights.map((tag, i) => (
                    <span key={i} className="potensi-tag">{tag}</span>
                  ))}
                </div>
              )}
            </Reveal>

            <Reveal delay={100} className="aren-story-col">
              {(aren.story || []).map((paragraph, i) => (
                <p key={i} className="narrative-text" style={{ marginBottom: i < aren.story.length - 1 ? '20px' : 0 }}>
                  {paragraph}
                </p>
              ))}
            </Reveal>
          </div>
        </div>
      </section>

      {/* ══ TAHAPAN PENGOLAHAN ══ */}
      {aren.processSteps?.length > 0 && (
        <section className="content-section-white profile-section-tight">
          <div className="wrap">
            <Reveal className="text-center mb-12">
              <p className="section-eyebrow-dark">Dari Kebun ke Kemasan</p>
              <h2 className="section-heading-center" style={{ marginBottom: '0.75rem' }}>
                Proses Pengolahan Aren
              </h2>
              <p className="fac-sub">
                Tahapan sederhana yang dijaga warga untuk menghasilkan produk aren berkualitas.
              </p>
            </Reveal>

            <div className="aren-steps-grid">
              {aren.processSteps.map((item, idx) => (
                <Reveal key={item.step || idx} delay={idx * 70} className="aren-step-card interactive-card">
                  <span className="aren-step-num">{item.step}</span>
                  <h3 className="aren-step-title">{item.title}</h3>
                  <p className="aren-step-desc">{item.description}</p>
                </Reveal>
              ))}
            </div>
          </div>
        </section>
      )}

      {/* ══ GALERI SLOT FOTO ══ */}
      {aren.gallery?.length > 0 && (
        <section className="content-section-cream profile-section-tight">
          <div className="wrap">
            <Reveal className="text-center mb-12">
              <p className="section-eyebrow-dark">Dokumentasi</p>
              <h2 className="section-heading-center" style={{ marginBottom: 0 }}>
                Galeri Petani Aren
              </h2>
            </Reveal>

            <div className="aren-gallery-grid aren-gallery-two">
              {aren.gallery.map((g, idx) => {
                const src = resolvePhoto(g.photo);
                return (
                  <Reveal key={idx} delay={idx * 80} className="aren-gallery-card">
                    <div className="fac-photo-slot aren-gallery-slot">
                      {src ? (
                        <img
                          src={src}
                          alt={g.caption}
                          loading="lazy"
                          className="fac-photo-img"
                          style={{ objectPosition: 'center 25%' }}
                        />
                      ) : (
                        <div className="fac-photo-placeholder">
                          <div className="fac-photo-placeholder-icon">
                            <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24" aria-hidden="true">
                              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.75} d="M4 16l4.586-4.586a2 2 0 012.828 0L16 16m-2-2l1.586-1.586a2 2 0 012.828 0L20 14m-6-6h.01M6 20h12a2 2 0 002-2V6a2 2 0 00-2-2H6a2 2 0 00-2 2v12a2 2 0 002 2z" />
                            </svg>
                          </div>
                          <span className="fac-photo-placeholder-label">Slot foto {idx + 1}</span>
                        </div>
                      )}
                    </div>
                    <p className="aren-gallery-caption">{g.caption}</p>
                  </Reveal>
                );
              })}
            </div>
          </div>
        </section>
      )}

      {/* ══ CTA PENUTUP ══ */}
      <section className="content-section-white" style={{ padding: '64px 0' }}>
        <div className="wrap text-center">
          <h2 className="section-heading-center" style={{ fontSize: 'clamp(1.6rem, 3vw, 2.2rem)', marginBottom: '0.75rem' }}>
            Tertarik dengan Produk Aren Desa?
          </h2>
          <p className="fac-sub" style={{ marginBottom: '28px' }}>
            Hubungi kantor desa untuk informasi ketersediaan atau lihat juga daftar UMKM warga kami.
          </p>
          <div className="flex flex-wrap gap-3.5 justify-center">
            <Link to="/kontak#form-surat" className="btn btn-secondary">
              Hubungi Kantor Desa
              <svg className="btn-arrow w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24" aria-hidden="true">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M17 8l4 4m0 0l-4 4m4-4H3" />
              </svg>
            </Link>
            <Link
              to="/umkm"
              className="btn"
              style={{ borderColor: 'rgba(20,83,45,0.25)', color: 'var(--forest)', background: 'transparent' }}
            >
              Lihat UMKM Desa
            </Link>
          </div>
        </div>
      </section>
    </div>
  );
}
