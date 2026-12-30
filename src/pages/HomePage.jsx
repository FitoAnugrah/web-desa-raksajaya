import { Link } from 'react-router-dom';
import { useVillageData } from '../hooks/useVillageData';
import { LoadingSpinner } from '../components/common/LoadingSpinner';
import { ErrorMessage } from '../components/common/ErrorMessage';
import { Reveal } from '../components/common/Reveal';
import { formatNumber } from '../utils/formatters';

export function HomePage() {
  const { data: siteData, loading: l1, error: e1 } = useVillageData('site.json');
  const { data: villageData, loading: l2, error: e2 } = useVillageData('village.json');
  const { data: demoData, loading: l3, error: e3 } = useVillageData('demographics.json');
  const { data: facilitiesData, loading: l4, error: e4 } = useVillageData('facilities.json');
  const { data: economyData } = useVillageData('economy.json');

  if (l1 || l2 || l3 || l4) return <LoadingSpinner />;
  if (e1 || e2 || e3 || e4) return <ErrorMessage error={e1 || e2 || e3 || e4} />;

  const facilityTotal = facilitiesData
    ? Object.values(facilitiesData).reduce((sum, c) => sum + (c?.totalCount || 0), 0)
    : null;

  const total = demoData?.summary?.totalPopulation || 0;
  const male = demoData?.summary?.maleCount || 0;
  const female = demoData?.summary?.femaleCount || 0;
  const CIRC = 2 * Math.PI * 80; // keliling donut r=80

  const ageRows = [0, 1, 2].map((i) => {
    const g = demoData?.ageGroups?.[i];
    return {
      label: ['0–17 tahun', '18–55 tahun', '55+ tahun'][i],
      count: g?.count || 0,
      pct: total ? ((g?.count || 0) / total) * 100 : 0,
      color: ['var(--gold)', 'var(--sage-light)', 'var(--cream)'][i],
    };
  });

  return (
    <>
      {/* ══ 1. HERO — foto sawah+gunung, overlay hijau hutan ══ */}
      <section className="hero-fullscreen">
        <img
          src="/img/photo-f163902486.jpg"
          srcSet="/img/photo-f163902486-500.jpg 500w, /img/photo-f163902486-960.jpg 960w, /img/photo-f163902486-1280.jpg 1280w, /img/photo-f163902486.jpg 1600w"
          sizes="100vw"
          width="1600"
          height="899"
          alt="Sawah dan perbukitan Desa Raksajaya pada pagi hari"
          fetchPriority="high"
          decoding="async"
          className="hero-image"
        />
        <div className="hero-overlay hero-overlay-forest"></div>
        <div className="hero-content">
          <div className="wrap">
            <div className="hero-enter max-w-3xl">
              <p className="hero-eyebrow">
                Kecamatan Sodonghilir · Kabupaten Tasikmalaya · Jawa Barat
              </p>
              <h1 className="hero-title-cream">Desa Raksajaya</h1>
              <p className="hero-lead">
                Rumah bagi {formatNumber(total)} warga yang menghidupi sawah dan kebun
                di {villageData?.geography?.area?.value} hektare lereng Sodonghilir.
              </p>
              <div className="flex flex-wrap items-center gap-3.5">
                <Link to="/profil" className="btn btn-sand">
                  Kenali Desa Kami
                  <svg className="btn-arrow w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24" aria-hidden="true">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M17 8l4 4m0 0l-4 4m4-4H3" />
                  </svg>
                </Link>
                <Link to="/kontak" className="btn btn-outline-cream">
                  Hubungi Kantor Desa
                </Link>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* ══ 2. STATISTIK — strip kartu krem menimpa batas hero ══ */}
      <section className="stats-strip">
        <div className="wrap">
          <Reveal className="stats-container">
            <div className="stat-card">
              <div className="stat-icon stat-icon-sage">
                <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M17 20h5v-2a3 3 0 00-5.356-1.857M17 20H7m10 0v-2c0-.656-.126-1.283-.356-1.857M7 20H2v-2a3 3 0 015.356-1.857M7 20v-2c0-.656.126-1.283.356-1.857m0 0a5.002 5.002 0 019.288 0M15 7a3 3 0 11-6 0 3 3 0 016 0zm6 3a2 2 0 11-4 0 2 2 0 014 0zM7 10a2 2 0 11-4 0 2 2 0 014 0z" />
                </svg>
              </div>
              <p className="stat-number">{formatNumber(total)}</p>
              <p className="stat-label">Penduduk</p>
            </div>
            <div className="stat-card">
              <div className="stat-icon stat-icon-sage">
                <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M3 12l2-2m0 0l7-7 7 7M5 10v10a1 1 0 001 1h3m10-11l2 2m-2-2v10a1 1 0 01-1 1h-3m-6 0a1 1 0 001-1v-4a1 1 0 011-1h2a1 1 0 011 1v4a1 1 0 001 1m-6 0h6" />
                </svg>
              </div>
              <p className="stat-number">{formatNumber(demoData?.summary?.totalHouseholds)}</p>
              <p className="stat-label">Keluarga</p>
            </div>
            <div className="stat-card">
              <div className="stat-icon stat-icon-sage">
                <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 20l-5.447-2.724A1 1 0 013 16.382V5.618a1 1 0 011.447-.894L9 7m0 13l6-3m-6 3V7m6 10l4.553 2.276A1 1 0 0021 18.382V7.618a1 1 0 00-.553-.894L15 4m0 13V4m0 0L9 7" />
                </svg>
              </div>
              <p className="stat-number">{villageData?.geography?.area?.value}</p>
              <p className="stat-label">Ha Wilayah</p>
            </div>
            <div className="stat-card">
              <div className="stat-icon stat-icon-sage">
                <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 21V5a2 2 0 00-2-2H7a2 2 0 00-2 2v16m14 0h2m-2 0h-5m-9 0H3m2 0h5M9 7h1m-1 4h1m4-4h1m-1 4h1m-5 10v-5a1 1 0 011-1h2a1 1 0 011 1v5m-4 0h4" />
                </svg>
              </div>
              <p className="stat-number">{demoData?.administrativeDivisions?.hamlets}</p>
              <p className="stat-label">Dusun</p>
            </div>
          </Reveal>
        </div>
      </section>

      {/* ══ 3. SEJARAH — foto sawah full-res + overlay halus, kartu glass ══ */}
      <section
        className="photo-section sejarah-section"
        style={{ backgroundImage: "url('/img/photo-f197578047.jpg')" }}
      >
        <div className="photo-overlay-forest"></div>
        <div className="wrap sejarah-grid">
          {/* Kolom kiri: tahun besar + kode wilayah */}
          <Reveal className="sejarah-left">
            <p className="section-eyebrow-light">Sejarah Desa</p>
            <p className="year-huge">{villageData?.identity?.establishmentYear}</p>
            <p className="year-caption">Tahun berdiri desa</p>
            <div className="code-pill-glass">
              Kode wilayah&nbsp;·&nbsp;{villageData?.identity?.administrativeCode}
            </div>
          </Reveal>
          {/* Kolom kanan: kartu teks glass */}
          <Reveal delay={120} className="glass-card interactive-card">
            <h2 className="glass-heading">Dari Kampung Gembor hingga Hari Ini</h2>
            <p className="lead-quote">
              Kampung Gembor jadi pusat desa sejak {villageData?.identity?.establishmentYear}.
              Dari ladang ke lembaga — Raksajaya tumbuh bersama warganya.
            </p>
            <p className="narrative">{villageData?.history?.narrative}</p>
            <Link to="/profil" className="btn btn-sand">
              Baca Selengkapnya
              <svg className="btn-arrow w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24" aria-hidden="true">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M17 8l4 4m0 0l-4 4m4-4H3" />
              </svg>
            </Link>
          </Reveal>
        </div>
      </section>

      {/* ══ 4. FASILITAS — background krem, grid kartu ikon sage ══ */}
      <section className="fac-section">
        <div className="wrap">
          <Reveal className="text-center mb-12">
            <p className="section-eyebrow-dark">Fasilitas Umum</p>
            <h2 className="section-heading-center" style={{ marginBottom: '0.75rem' }}>
              Sarana yang Ada untuk Warga
            </h2>
            <p className="fac-sub">
              {facilityTotal} unit menjangkau {formatNumber(demoData?.summary?.totalHouseholds)} keluarga di lima dusun
            </p>
          </Reveal>
          <div className="facilities-grid">
            {[
              { key: 'education', label: 'Pendidikan', detail: 'RA, PAUD, SD, MI, SMP', count: facilitiesData?.education?.totalCount },
              { key: 'worship', label: 'Ibadah', detail: 'Masjid & mushola', count: facilitiesData?.worship?.totalCount },
              { key: 'health', label: 'Kesehatan', detail: 'Puskesdes', count: facilitiesData?.health?.totalCount },
              { key: 'sports', label: 'Olahraga', detail: 'Lapangan & arena', count: facilitiesData?.sports?.totalCount },
            ].map((f, idx) => (
              <Reveal key={f.key} delay={idx * 75} className="facility-card facility-card-cream interactive-card">
                <div className="facility-icon facility-icon-sage">
                  {f.key === 'education' && (
                    <svg className="w-8 h-8" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 6.253v13m0-13C10.832 5.477 9.246 5 7.5 5S4.168 5.477 3 6.253v13C4.168 18.477 5.754 18 7.5 18s3.332.477 4.5 1.253m0-13C13.168 5.477 14.754 5 16.5 5c1.747 0 3.332.477 4.5 1.253v13C19.832 18.477 18.247 18 16.5 18c-1.746 0-3.332.477-4.5 1.253" />
                    </svg>
                  )}
                  {f.key === 'worship' && (
                    <svg className="w-8 h-8" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M8 14v3m4-3v3m4-3v3M3 21h18M3 10h18M3 7l9-4 9 4M4 10h16v11H4V10z" />
                    </svg>
                  )}
                  {f.key === 'health' && (
                    <svg className="w-8 h-8" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M4.318 6.318a4.5 4.5 0 000 6.364L12 20.364l7.682-7.682a4.5 4.5 0 00-6.364-6.364L12 7.636l-1.318-1.318a4.5 4.5 0 00-6.364 0z" />
                    </svg>
                  )}
                  {f.key === 'sports' && (
                    <svg className="w-8 h-8" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M13 10V3L4 14h7v7l9-11h-7z" />
                    </svg>
                  )}
                </div>
                <p className="facility-number">{f.count || 0}</p>
                <p className="facility-label">{f.label}</p>
                <p className="facility-detail">{f.detail}</p>
              </Reveal>
            ))}
          </div>
          <Reveal delay={180} className="text-center mt-12">
            <Link to="/fasilitas" className="btn btn-secondary">
              Lihat Semua Layanan
              <svg className="btn-arrow w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24" aria-hidden="true">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M17 8l4 4m0 0l-4 4m4-4H3" />
              </svg>
            </Link>
          </Reveal>
        </div>
      </section>

      {/* ══ 4B. POTENSI & UMKM — bento asimetris (1 unggulan + 2 UMKM) ══ */}
      {economyData && (
        <section className="potensi-section">
          <div className="wrap">
            <Reveal className="potensi-header">
              <div>
                <p className="section-eyebrow-dark">Potensi &amp; Ekonomi Lokal</p>
                <h2 className="section-heading" style={{ marginBottom: '0.5rem' }}>
                  Petani Aren &amp; UMKM Desa
                </h2>
                <p className="fac-sub" style={{ textAlign: 'left', margin: 0 }}>
                  Komoditas unggulan dan usaha warga yang menggerakkan ekonomi Raksajaya.
                </p>
              </div>
              <Link to="/petani-aren" className="btn btn-secondary">
                Jelajahi Petani Aren
                <svg className="btn-arrow w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24" aria-hidden="true">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M17 8l4 4m0 0l-4 4m4-4H3" />
                </svg>
              </Link>
            </Reveal>

            <div className="potensi-bento">
              {/* Unggulan: Petani Aren */}
              <Reveal className="potensi-featured interactive-card">
                <div className="potensi-photo-slot potensi-photo-featured">
                  {economyData.featured?.photo ? (
                    <img
                      src={economyData.featured.photo.startsWith('/') ? economyData.featured.photo : `/img/${economyData.featured.photo}`}
                      alt={economyData.featured.title}
                      loading="lazy"
                      className="fac-photo-img"
                      style={{ objectPosition: 'center 35%' }}
                    />
                  ) : (
                    <div className="fac-photo-placeholder">
                      <div className="fac-photo-placeholder-icon">
                        <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24" aria-hidden="true">
                          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.75} d="M12 3v18m0-12c-3 0-5.5 2-6.5 5 3 0 5.5-2 6.5-5zm0 4c3 0 5.5 2 6.5 5-3 0-5.5-2-6.5-5z" />
                        </svg>
                      </div>
                      <span className="fac-photo-placeholder-label">Foto Petani Aren</span>
                    </div>
                  )}
                  <span className="potensi-badge">{economyData.featured?.badge || 'Potensi Unggulan'}</span>
                </div>
                <div className="potensi-featured-body">
                  <h3 className="potensi-featured-title">{economyData.featured?.title}</h3>
                  <p className="potensi-featured-sub">{economyData.featured?.subtitle}</p>
                  <p className="potensi-desc">{economyData.featured?.description}</p>
                  {economyData.featured?.highlights?.length > 0 && (
                    <div className="potensi-tags">
                      {economyData.featured.highlights.map((tag, i) => (
                        <span key={i} className="potensi-tag">{tag}</span>
                      ))}
                    </div>
                  )}
                  <Link to="/petani-aren" className="potensi-inline-link">
                    Selengkapnya tentang Petani Aren →
                  </Link>
                </div>
              </Reveal>

              {/* UMKM — Coming Soon jika data belum tersedia */}
              {economyData.umkmStatus === 'coming_soon' || !(economyData.umkm || []).length ? (
                <Reveal delay={100} className="potensi-coming-card">
                  <span className="umkm-coming-badge">Coming Soon</span>
                  <h3 className="potensi-coming-title">UMKM Desa Segera Hadir</h3>
                  <p className="potensi-desc">
                    Direktori usaha mikro, kecil, dan menengah warga Desa Raksajaya sedang dalam tahap pendataan dan akan segera ditampilkan.
                  </p>
                  <div className="flex flex-wrap gap-3 mt-2">
                    <Link to="/umkm" className="potensi-inline-link" style={{ marginTop: 0 }}>
                      Lihat halaman UMKM →
                    </Link>
                  </div>
                </Reveal>
              ) : (
                <div className="potensi-umkm-stack">
                  {(economyData.umkm || []).slice(0, 2).map((u, idx) => (
                    <Reveal key={u.id || idx} delay={(idx + 1) * 90} className="potensi-umkm-card interactive-card">
                      <div className="potensi-umkm-thumb">
                        {u.photo ? (
                          <img
                            src={u.photo.startsWith('/') ? u.photo : `/img/${u.photo}`}
                            alt={u.name}
                            loading="lazy"
                            className="fac-photo-img"
                          />
                        ) : (
                          <div className="fac-photo-placeholder">
                            <div className="fac-photo-placeholder-icon">
                              <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24" aria-hidden="true">
                                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.75} d="M3 7h18l-1.5 11.5A2 2 0 0117.5 20h-11a2 2 0 01-2-1.5L3 7zm3-3h12l1 3H5l1-3z" />
                              </svg>
                            </div>
                            <span className="fac-photo-placeholder-label">Foto UMKM</span>
                          </div>
                        )}
                      </div>
                      <div className="potensi-umkm-body">
                        <p className="fac-card-type">{u.category}</p>
                        <h3 className="potensi-umkm-title">{u.name}</h3>
                        <p className="potensi-desc-sm">{u.description}</p>
                        {u.location && (
                          <p className="potensi-umkm-loc">{u.location}</p>
                        )}
                        <Link to="/umkm" className="potensi-inline-link" style={{ marginTop: '6px' }}>
                          Lihat detail UMKM →
                        </Link>
                      </div>
                    </Reveal>
                  ))}
                </div>
              )}
            </div>
          </div>
        </section>
      )}

      {/* ══ 5. DEMOGRAFI — surface modern deep-forest editorial + cahaya halus ══ */}
      <section className="demo-modern-section">
        <div className="demo-modern-glow" aria-hidden="true"></div>
        <div className="demo-modern-grid-lines" aria-hidden="true"></div>
        <div className="wrap demo-grid">
          {/* Kolom kiri: angka besar, gender ratio, wilayah & tombol CTA */}
          <Reveal className="demo-left">
            <p className="section-eyebrow-light">
              Data Penduduk{demoData?.meta?.dataYear ? ` · ${demoData.meta.dataYear}` : ''}
            </p>
            <p className="demo-big-num">{formatNumber(total)}</p>
            <p className="demo-big-label">Jiwa Tinggal di Raksajaya</p>

            <div className="glass-mini-row">
              <div className="glass-mini">
                <p className="num">{formatNumber(male)}</p>
                <p className="lbl">Laki-laki · {total ? ((male / total) * 100).toFixed(1) : '0'}%</p>
              </div>
              <div className="glass-mini">
                <p className="num">{formatNumber(female)}</p>
                <p className="lbl">Perempuan · {total ? ((female / total) * 100).toFixed(1) : '0'}%</p>
              </div>
            </div>

            <div className="demo-admin-strip">
              <div className="demo-admin-item">
                <span className="demo-admin-val">{demoData?.administrativeDivisions?.hamlets}</span>
                <span className="demo-admin-lbl">Dusun</span>
              </div>
              <div className="demo-admin-item">
                <span className="demo-admin-val">{demoData?.administrativeDivisions?.rw}</span>
                <span className="demo-admin-lbl">RW</span>
              </div>
              <div className="demo-admin-item">
                <span className="demo-admin-val">{demoData?.administrativeDivisions?.rt}</span>
                <span className="demo-admin-lbl">RT</span>
              </div>
            </div>

            <Link to="/demografi" className="btn btn-sand" style={{ marginTop: '28px' }}>
              Jelajahi Data Warga
              <svg className="btn-arrow w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24" aria-hidden="true">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M17 8l4 4m0 0l-4 4m4-4H3" />
              </svg>
            </Link>
          </Reveal>

          {/* Kolom kanan: kartu glass berisi donut + bar usia */}
          <Reveal delay={120} className="glass-card interactive-card">
            <h2 className="chart-title-dark">Siapa Warga Raksajaya?</h2>
            <div className="donut-wrap">
              <svg viewBox="0 0 200 200" className="donut-svg">
                <circle cx="100" cy="100" r="80" fill="none" stroke="rgba(250,247,240,0.12)" strokeWidth="22" />
                <circle
                  cx="100" cy="100" r="80" fill="none"
                  stroke="var(--gold)" strokeWidth="22"
                  strokeDasharray={`${((male / total) * CIRC).toFixed(2)} ${CIRC.toFixed(2)}`}
                  transform="rotate(-90 100 100)"
                  className="donut-segment"
                />
                <circle
                  cx="100" cy="100" r="80" fill="none"
                  stroke="var(--cream)" strokeWidth="22"
                  strokeDasharray={`${((female / total) * CIRC).toFixed(2)} ${CIRC.toFixed(2)}`}
                  strokeDashoffset={`-${((male / total) * CIRC).toFixed(2)}`}
                  transform="rotate(-90 100 100)"
                  className="donut-segment"
                />
              </svg>
              <div className="donut-center">
                <p className="n">{formatNumber(total)}</p>
                <p className="l">total jiwa</p>
              </div>
            </div>
            <div className="legend-row">
              <span className="legend-dot" style={{ background: 'var(--gold)' }}></span>
              <span className="legend-text-dark">Laki-laki {total ? ((male / total) * 100).toFixed(1) : '0'}%</span>
              <span className="legend-dot" style={{ background: 'var(--cream)', marginLeft: '18px' }}></span>
              <span className="legend-text-dark">Perempuan {total ? ((female / total) * 100).toFixed(1) : '0'}%</span>
            </div>
            <p className="age-title-dark">Sebaran Usia</p>
            {ageRows.map((a, i) => (
              <div key={i} className="age-row-dark age-row-compact">
                <span className="lbl">{a.label}</span>
                <div className="age-track-dark">
                  <div className="age-fill-dark" style={{ width: `${a.pct.toFixed(1)}%`, background: a.color }}></div>
                </div>
                <span className="val">
                  {formatNumber(a.count)}
                  <span className="pct"> · {a.pct.toFixed(1)}%</span>
                </span>
              </div>
            ))}
          </Reveal>
        </div>
      </section>

      {/* ══ 6. CTA PENUTUP — kartu foto mengambang di atas krem ══ */}
      <section className="cta-cream-band">
        <div className="wrap">
          <Reveal className="cta-float-card">
            <img
              src="/img/desa/gerbang-desa.jpeg"
              alt="Gerbang Desa Raksajaya"
              loading="lazy"
              className="cta-float-img"
            />
            <div className="cta-float-scrim"></div>
            <div className="cta-float-content">
              <p className="cta-eyebrow">Kunjungan &amp; Layanan</p>
              <h2 className="cta-h2">Sampai Jumpa di Raksajaya</h2>
              <p className="cta-p">
                Kami siap menyambut Anda di Kampung Gembor, Kecamatan Sodonghilir.
              </p>
              <div className="flex flex-wrap gap-3.5 justify-center">
                <Link to="/kontak" className="btn btn-sand">
                  Hubungi Kantor Desa
                  <svg className="btn-arrow w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24" aria-hidden="true">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M17 8l4 4m0 0l-4 4m4-4H3" />
                  </svg>
                </Link>
                <Link to="/kontak#form-surat" className="btn btn-outline-cream">
                  Ajukan Surat Online
                </Link>
              </div>
            </div>
          </Reveal>
        </div>
      </section>
    </>
  );
}
