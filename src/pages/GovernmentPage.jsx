import { Link } from 'react-router-dom';
import { useVillageData } from '../hooks/useVillageData';
import { LoadingSpinner } from '../components/common/LoadingSpinner';
import { ErrorMessage } from '../components/common/ErrorMessage';
import { OfficialCard } from '../components/sections/OfficialCard';

export function GovernmentPage() {
  const { data, loading, error } = useVillageData('government.json');

  if (loading) return <LoadingSpinner />;
  if (error) return <ErrorMessage error={error} />;
  if (!data) return null;

  const head = data.villageHead;
  const sekdes = data.apparatus.find(a => a.id === 'sekdes');
  const kaurs = data.apparatus.filter(a => a.id.startsWith('kaur'));
  const kasis = data.apparatus.filter(a => a.id.startsWith('kasi'));
  const headInitials = head.name?.split(' ').map(w => w[0]).join('').slice(0, 2).toUpperCase();

  return (
    <div>
      {/* ══ HEADER — full-bleed foto jernih + bar fakta garis tipis ══ */}
      <section className="profile-hero">
        <img
          src="/img/photo-f114405882-960.jpg"
          sizes="100vw"
          alt="Hamparan persawahan Desa Raksajaya"
          fetchPriority="high"
          decoding="async"
          className="hero-image"
        />
        <div className="profile-hero-scrim"></div>
        <div className="profile-hero-content">
          <div className="wrap">
            <div className="hero-enter">
              <p className="hero-eyebrow">Pemerintahan · Struktur dan perangkat</p>
              <h1 className="profile-hero-title">Pemerintah Desa Raksajaya</h1>
              <p className="profile-hero-lead">
                Susunan pimpinan, perangkat desa, dan kepala dusun yang melayani warga setiap hari.
              </p>

              <div className="profile-facts-bar">
                <div className="profile-fact">
                  <span className="profile-fact-label">Periode</span>
                  <span className="profile-fact-value">{head.periodStart}–{head.periodEnd}</span>
                </div>
                <div className="profile-fact">
                  <span className="profile-fact-label">Kepala Desa</span>
                  <span className="profile-fact-value">{head.name}</span>
                </div>
                <div className="profile-fact">
                  <span className="profile-fact-label">Perangkat desa</span>
                  <span className="profile-fact-value">{data.apparatus.length} orang</span>
                </div>
                <div className="profile-fact">
                  <span className="profile-fact-label">Kepala dusun</span>
                  <span className="profile-fact-value">{data.hamlets?.length || 0} dusun</span>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* ══ KEPALA DESA — layout editorial 2 kolom di krem hangat ══ */}
      <section className="content-section-cream profile-section-tight">
        <div className="wrap">
          <div className="gov-head-split">
            <div className="gov-head-portrait">
              {head.photo ? (
                <img
                  src={`/img/${head.photo}`}
                  alt={head.name}
                  className="w-full h-full object-cover"
                  onError={e => { e.currentTarget.style.display = 'none'; e.currentTarget.nextSibling.style.display = 'flex'; }}
                />
              ) : null}
              <span className="gov-head-initials" style={{ display: head.photo ? 'none' : 'flex' }}>
                {headInitials}
              </span>
            </div>
            <div className="gov-head-body">
              <p className="section-eyebrow-dark">Kepala Desa · {head.periodStart}–{head.periodEnd}</p>
              <h2 className="section-heading" style={{ marginBottom: '1rem' }}>
                {head.name}
              </h2>
              {head.quote && (
                <blockquote className="gov-head-quote">
                  {head.quote}
                </blockquote>
              )}
              <div className="history-aside-meta">
                <div>
                  <p className="history-aside-label">Mulai menjabat</p>
                  <p className="history-aside-value">{head.periodStart}</p>
                </div>
                <div>
                  <p className="history-aside-label">Wilayah tugas</p>
                  <p className="history-aside-value">Desa Raksajaya, Sodonghilir</p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* ══ STRUKTUR ORGANISASI — bagan minimalis satu palet forest/sage/gold ══ */}
      <section className="content-section-white profile-section-tight">
        <div className="wrap">
          <div className="text-center mb-10">
            <p className="section-eyebrow-dark">Bagan Resmi</p>
            <h2 className="section-heading-center" style={{ marginBottom: '0.75rem' }}>
              Struktur Organisasi
            </h2>
            <p className="fac-sub">
              Susunan pemerintahan Desa Raksajaya masa jabatan {head.periodStart}–{head.periodEnd}
            </p>
          </div>
          <div className="org-chart">
            {/* Level 1: Kepala Desa */}
            <div className="org-level">
              <div className="org-node org-node-head">
                <div className="org-node-icon" style={{ background: 'var(--forest)', color: '#ffffff' }}>
                  <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24" aria-hidden="true">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.75} d="M16 7a4 4 0 11-8 0 4 4 0 018 0zM12 14a7 7 0 00-7 7h14a7 7 0 00-7-7z" />
                  </svg>
                </div>
                <p className="org-node-name">{head.name}</p>
                <p className="org-node-title">Kepala Desa</p>
              </div>
            </div>
            <div className="org-connector-v"></div>
            {/* Level 2: Sekretaris Desa */}
            <div className="org-level">
              <div className="org-node org-node-sekdes">
                <div className="org-node-icon" style={{ background: 'var(--sage-dark)', color: '#ffffff' }}>
                  <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24" aria-hidden="true">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.75} d="M9 5H7a2 2 0 00-2 2v12a2 2 0 002 2h10a2 2 0 002-2V7a2 2 0 00-2-2h-2M9 5a2 2 0 002 2h2a2 2 0 002-2M9 5a2 2 0 012-2h2a2 2 0 012 2" />
                  </svg>
                </div>
                <p className="org-node-name">{sekdes?.name}</p>
                <p className="org-node-title">Sekretaris Desa</p>
              </div>
            </div>
            <div className="org-connector-v"></div>
            {/* Level 3: Kaur & Kasi */}
            <div className="org-branch-label">
              <span>Kaur (Kepala Urusan)</span>
              <span>Kasi (Kepala Seksi)</span>
            </div>
            <div className="org-level org-level-bottom">
              {kaurs.map(kaur => (
                <div key={kaur.id} className="org-node org-node-kaur">
                  <div className="org-node-icon" style={{ background: 'var(--sage-light)', color: 'var(--forest)' }}>
                    <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24" aria-hidden="true">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.75} d="M9 12h6m-6 4h6m2 5H7a2 2 0 01-2-2V5a2 2 0 012-2h5.586a1 1 0 01.707.293l5.414 5.414a1 1 0 01.293.707V19a2 2 0 01-2 2z" />
                    </svg>
                  </div>
                  <p className="org-node-name">{kaur.name}</p>
                  <p className="org-node-title">{kaur.position}</p>
                </div>
              ))}
              {kasis.map(kasi => (
                <div key={kasi.id} className="org-node org-node-kasi">
                  <div className="org-node-icon" style={{ background: 'rgba(233,185,73,0.22)', color: 'var(--forest)' }}>
                    <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24" aria-hidden="true">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.75} d="M17 20h5v-2a3 3 0 00-5.356-1.857M17 20H7m10 0v-2c0-.656-.126-1.283-.356-1.857M7 20H2v-2a3 3 0 015.356-1.857M7 20v-2c0-.656.126-1.283.356-1.857m0 0a5.002 5.002 0 019.288 0M15 7a3 3 0 11-6 0 3 3 0 016 0z" />
                    </svg>
                  </div>
                  <p className="org-node-name">{kasi.name}</p>
                  <p className="org-node-title">{kasi.position}</p>
                </div>
              ))}
            </div>
          </div>
          {/* Legend */}
          <div className="org-legend">
            <div className="org-legend-item">
              <span className="org-legend-dot" style={{ background: 'var(--forest)' }}></span>
              <span>Kepala Desa</span>
            </div>
            <div className="org-legend-item">
              <span className="org-legend-dot" style={{ background: 'var(--sage-dark)' }}></span>
              <span>Sekretaris Desa</span>
            </div>
            <div className="org-legend-item">
              <span className="org-legend-dot" style={{ background: 'var(--sage-light)', border: '1px solid var(--sage-dark)' }}></span>
              <span>Kepala Urusan</span>
            </div>
            <div className="org-legend-item">
              <span className="org-legend-dot" style={{ background: 'rgba(233,185,73,0.45)', border: '1px solid var(--gold-dark)' }}></span>
              <span>Kepala Seksi</span>
            </div>
          </div>
        </div>
      </section>

      {/* ══ PERANGKAT DESA — background krem, grid kartu bersih ══ */}
      <section className="content-section-cream profile-section-tight">
        <div className="wrap">
          <div className="text-center mb-10">
            <p className="section-eyebrow-dark">Tim Pelayanan</p>
            <h2 className="section-heading-center" style={{ marginBottom: '0.75rem' }}>
              Perangkat Desa
            </h2>
            <p className="fac-sub">Tim yang melayani warga setiap hari</p>
          </div>
          <div className="officials-grid">
            {data.apparatus.map(off => (
              <OfficialCard
                key={off.id}
                name={off.name}
                position={off.position}
                photo={off.photo}
              />
            ))}
          </div>
        </div>
      </section>

      {/* ══ KEPALA DUSUN — foto sawah + overlay ringan + grid kartu glass ══ */}
      {data.hamlets?.length > 0 && (
        <section
          className="photo-section hamlets-photo"
          style={{ backgroundImage: "url('/img/photo-f197578047.jpg')" }}
        >
          <div className="photo-overlay-forest"></div>
          <div className="wrap" style={{ position: 'relative', zIndex: 2 }}>
            <div className="text-center mb-12">
              <p className="section-eyebrow-light">Pimpinan Wilayah</p>
              <h2 className="section-heading-center" style={{ color: '#ffffff', marginBottom: '0.75rem' }}>
                Kepala Dusun
              </h2>
              <p className="fac-sub" style={{ color: 'rgba(250,247,240,0.86)' }}>
                {data.hamlets.length} dusun di bawah Desa Raksajaya
              </p>
            </div>
            <div className="hamlets-grid-glass">
              {data.hamlets.map(h => (
                <div key={h.id} className="hamlet-card-glass">
                  <div className="hamlet-avatar-glass">
                    {h.headName?.split(' ').map(w => w[0]).join('').slice(0, 2).toUpperCase()}
                  </div>
                  <p className="hamlet-name-glass">{h.headName}</p>
                  <p className="hamlet-dusun-glass">{h.name}</p>
                </div>
              ))}
            </div>
          </div>
        </section>
      )}

      {/* ══ STAF DESA — background putih + CTA penutup ══ */}
      {data.staff?.length > 0 && (
        <section className="content-section-white profile-section-tight">
          <div className="wrap">
            <div className="text-center mb-10">
              <p className="section-eyebrow-dark">Pendukung Operasional</p>
              <h2 className="section-heading-center" style={{ marginBottom: 0 }}>
                Staf Desa
              </h2>
            </div>
            <div className="staff-grid">
              {data.staff.map((s, i) => (
                <div key={i} className="staff-card">
                  <div className="staff-avatar">
                    {s.name?.split(' ').map(w => w[0]).join('').slice(0, 2).toUpperCase()}
                  </div>
                  <div>
                    <p className="staff-name">{s.name}</p>
                    <p className="staff-role">{s.role}</p>
                  </div>
                </div>
              ))}
            </div>

            <div className="flex flex-wrap gap-3.5 justify-center mt-14">
              <Link to="/demografi" className="btn btn-secondary">
                Jelajahi Data Warga
                <svg className="btn-arrow w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24" aria-hidden="true">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M17 8l4 4m0 0l-4 4m4-4H3" />
                </svg>
              </Link>
              <Link to="/kontak" className="btn" style={{ borderColor: 'rgba(20,83,45,0.25)', color: 'var(--forest)', background: 'transparent' }}>
                Hubungi Kantor Desa
              </Link>
            </div>
          </div>
        </section>
      )}
    </div>
  );
}
