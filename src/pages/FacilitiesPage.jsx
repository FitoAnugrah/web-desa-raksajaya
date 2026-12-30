import { useState } from 'react';
import { Link } from 'react-router-dom';
import { useVillageData } from '../hooks/useVillageData';
import { LoadingSpinner } from '../components/common/LoadingSpinner';
import { ErrorMessage } from '../components/common/ErrorMessage';

/* ── Ikon tiap kategori ─────────────────────────────── */
const ICONS = {
  education: (
    <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24" aria-hidden="true">
      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.75}
        d="M12 6.253v13m0-13C10.832 5.477 9.246 5 7.5 5S4.168 5.477 3 6.253v13C4.168 18.477 5.754 18 7.5 18s3.332.477 4.5 1.253m0-13C13.168 5.477 14.754 5 16.5 5c1.747 0 3.332.477 4.5 1.253v13C19.832 18.477 18.247 18 16.5 18c-1.746 0-3.332.477-4.5 1.253" />
    </svg>
  ),
  health: (
    <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24" aria-hidden="true">
      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.75}
        d="M4.318 6.318a4.5 4.5 0 000 6.364L12 20.364l7.682-7.682a4.5 4.5 0 00-6.364-6.364L12 7.636l-1.318-1.318a4.5 4.5 0 00-6.364 0z" />
    </svg>
  ),
  worship: (
    <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24" aria-hidden="true">
      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.75}
        d="M8 14v3m4-3v3m4-3v3M3 21h18M3 10h18M3 7l9-4 9 4M4 10h16v11H4V10z" />
    </svg>
  ),
  sports: (
    <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24" aria-hidden="true">
      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.75}
        d="M13 10V3L4 14h7v7l9-11h-7z" />
    </svg>
  ),
  government: (
    <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24" aria-hidden="true">
      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.75}
        d="M19 21V5a2 2 0 00-2-2H7a2 2 0 00-2 2v16m14 0h2m-2 0h-5m-9 0H3m2 0h5M9 7h1m-1 4h1m4-4h1m-1 4h1m-5 10v-5a1 1 0 011-1h2a1 1 0 011 1v5m-4 0h4" />
    </svg>
  ),
};

const CATEGORIES = [
  { key: 'education', label: 'Pendidikan', desc: 'Sarana belajar dari PAUD hingga SMP' },
  { key: 'worship', label: 'Ibadah', desc: 'Masjid dan tempat beribadah warga' },
  { key: 'health', label: 'Kesehatan', desc: 'Layanan kesehatan dasar masyarakat' },
  { key: 'sports', label: 'Olahraga', desc: 'Lapangan dan arena olahraga desa' },
  { key: 'government', label: 'Pemerintahan', desc: 'Kantor dan balai pelayanan desa' },
];

const ALL_KEY = 'all';

function resolvePhotoSrc(photo) {
  if (!photo) return null;
  if (photo.startsWith('http://') || photo.startsWith('https://') || photo.startsWith('/')) {
    return photo;
  }
  return `/img/${photo}`;
}

function FacilityPhotoSlot({ facility, categoryKey }) {
  const [failed, setFailed] = useState(false);
  const [activeIdx, setActiveIdx] = useState(0);
  const rawList = Array.isArray(facility.photos) && facility.photos.length > 0
    ? facility.photos
    : (facility.photo || facility.image ? [facility.photo || facility.image] : []);
  const photoList = rawList.map(resolvePhotoSrc).filter(Boolean);
  const hasMultiple = photoList.length > 1;
  const src = photoList[activeIdx] || null;

  const handlePrev = (e) => {
    e.stopPropagation();
    setFailed(false);
    setActiveIdx((prev) => (prev - 1 + photoList.length) % photoList.length);
  };

  const handleNext = (e) => {
    e.stopPropagation();
    setFailed(false);
    setActiveIdx((prev) => (prev + 1) % photoList.length);
  };

  return (
    <div className="fac-photo-slot">
      {src && !failed ? (
        <img
          src={src}
          alt={hasMultiple ? `${facility.name} (${activeIdx + 1}/${photoList.length})` : facility.name}
          loading="lazy"
          className="fac-photo-img"
          onError={() => setFailed(true)}
        />
      ) : (
        <div className="fac-photo-placeholder">
          <div className="fac-photo-placeholder-icon">
            {ICONS[categoryKey]}
          </div>
          <span className="fac-photo-placeholder-label">Foto {facility.type || 'fasilitas'}</span>
        </div>
      )}
      {facility.count != null && (
        <span className="fac-photo-count">{facility.count} unit</span>
      )}
      {hasMultiple && !failed && (
        <>
          <button
            type="button"
            className="fac-photo-nav fac-photo-prev"
            onClick={handlePrev}
            aria-label={`Foto sebelumnya untuk ${facility.name}`}
          >
            ‹
          </button>
          <button
            type="button"
            className="fac-photo-nav fac-photo-next"
            onClick={handleNext}
            aria-label={`Foto berikutnya untuk ${facility.name}`}
          >
            ›
          </button>
          <div className="fac-photo-dots" aria-label="Pilih foto">
            {photoList.map((_, idx) => (
              <button
                key={idx}
                type="button"
                className={`fac-photo-dot ${idx === activeIdx ? 'is-active' : ''}`}
                onClick={(e) => {
                  e.stopPropagation();
                  setFailed(false);
                  setActiveIdx(idx);
                }}
                aria-label={`Tampilkan foto ${idx + 1}`}
              />
            ))}
          </div>
        </>
      )}
    </div>
  );
}

export function FacilitiesPage() {
  const { data, loading, error } = useVillageData('facilities.json');
  const [active, setActive] = useState(ALL_KEY);

  if (loading) return <LoadingSpinner />;
  if (error) return <ErrorMessage error={error} />;
  if (!data) return null;

  const total = Object.values(data).reduce((sum, c) => sum + (c?.totalCount || 0), 0);
  const visibleCats = active === ALL_KEY ? CATEGORIES : CATEGORIES.filter(c => c.key === active);

  return (
    <div>
      {/* ══ HEADER — full-bleed foto jernih + bar fakta garis tipis ══ */}
      <section className="profile-hero">
        <img
          src="/img/desa/balai-desa.jpeg"
          alt="Balai Desa Raksajaya"
          fetchPriority="high"
          className="hero-image"
        />
        <div className="profile-hero-scrim"></div>
        <div className="profile-hero-content">
          <div className="wrap">
            <div className="hero-enter">
              <p className="hero-eyebrow">Fasilitas Umum</p>
              <h1 className="profile-hero-title">{total} Unit Fasilitas</h1>
              <p className="profile-hero-lead">
                Pendidikan, ibadah, kesehatan, olahraga, dan kantor pelayanan publik untuk warga Desa Raksajaya.
              </p>

              <div className="profile-facts-bar">
                <div className="profile-fact">
                  <span className="profile-fact-label">Pendidikan</span>
                  <span className="profile-fact-value">{data.education?.totalCount ?? 0} unit</span>
                </div>
                <div className="profile-fact">
                  <span className="profile-fact-label">Ibadah</span>
                  <span className="profile-fact-value">{data.worship?.totalCount ?? 0} unit</span>
                </div>
                <div className="profile-fact">
                  <span className="profile-fact-label">Olahraga</span>
                  <span className="profile-fact-value">{data.sports?.totalCount ?? 0} unit</span>
                </div>
                <div className="profile-fact">
                  <span className="profile-fact-label">Kesehatan &amp; Desa</span>
                  <span className="profile-fact-value">{(data.health?.totalCount ?? 0) + (data.government?.totalCount ?? 0)} unit</span>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* ── MINIMALIST PILL FILTER BAR ───────────────── */}
      <div className="demo-tabbar-shell">
        <div className="wrap">
          <div className="demo-tab-pills" role="tablist" aria-label="Filter kategori fasilitas">
            <button
              role="tab"
              aria-selected={active === ALL_KEY}
              onClick={() => setActive(ALL_KEY)}
              className={`demo-tab-pill ${active === ALL_KEY ? 'demo-tab-pill-active' : ''}`}
            >
              Semua ({total})
            </button>
            {CATEGORIES.map(cat => {
              const count = data[cat.key]?.totalCount ?? 0;
              const isActive = active === cat.key;
              return (
                <button
                  key={cat.key}
                  role="tab"
                  aria-selected={isActive}
                  onClick={() => setActive(isActive ? ALL_KEY : cat.key)}
                  className={`demo-tab-pill ${isActive ? 'demo-tab-pill-active' : ''}`}
                >
                  {cat.label} ({count})
                </button>
              );
            })}
          </div>
        </div>
      </div>

      {/* ── DAFTAR FASILITAS + SLOT FOTO 16:10 ───────── */}
      <section className="content-section-white profile-section-tight">
        <div className="wrap">
          {visibleCats.map(cat => {
            const catData = data[cat.key];
            if (!catData) return null;
            return (
              <div key={cat.key} className="fac-category-block">
                <div className="fac-category-head">
                  <div>
                    <p className="section-eyebrow-dark" style={{ marginBottom: '6px' }}>{cat.label}</p>
                    <h2 className="section-heading" style={{ fontSize: 'clamp(1.6rem, 3vw, 2.1rem)', marginBottom: '4px' }}>
                      Fasilitas {cat.label}
                    </h2>
                    <p className="fac-category-desc">{cat.desc}</p>
                  </div>
                  <span className="timeline-year" style={{ marginBottom: 0 }}>
                    {catData.totalCount} unit
                  </span>
                </div>

                <div className="fac-cards-grid">
                  {(catData.facilities || []).map((f, i) => (
                    <article key={i} className="fac-card-modern">
                      <FacilityPhotoSlot facility={f} categoryKey={cat.key} />
                      <div className="fac-card-content">
                        <p className="fac-card-type">{f.type}</p>
                        <h3 className="fac-card-name">{f.name}</h3>
                        {f.address && (
                          <p className="fac-card-addr">
                            <svg className="w-4 h-4 shrink-0" fill="none" stroke="currentColor" viewBox="0 0 24 24" aria-hidden="true">
                              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.75}
                                d="M17.657 16.657L13.414 20.9a1.998 1.998 0 01-2.827 0l-4.244-4.243a8 8 0 1111.314 0z" />
                              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.75}
                                d="M15 11a3 3 0 11-6 0 3 3 0 016 0z" />
                            </svg>
                            <span>{f.address}</span>
                          </p>
                        )}
                      </div>
                    </article>
                  ))}
                </div>
              </div>
            );
          })}
        </div>
      </section>

      {/* ── CTA PENUTUP ──────────────────────────────── */}
      <section className="content-section-cream" style={{ padding: '56px 0' }}>
        <div className="wrap text-center">
          <p className="fac-sub" style={{ marginBottom: '24px' }}>
          </p>
          <div className="flex flex-wrap gap-3.5 justify-center">
            <Link to="/kontak" className="btn btn-secondary">
              Hubungi Kantor Desa
              <svg className="btn-arrow w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24" aria-hidden="true">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M17 8l4 4m0 0l-4 4m4-4H3" />
              </svg>
            </Link>
            <Link to="/profil" className="btn" style={{ borderColor: 'rgba(20,83,45,0.25)', color: 'var(--forest)', background: 'transparent' }}>
              Lihat Profil Desa
            </Link>
          </div>
        </div>
      </section>
    </div>
  );
}
