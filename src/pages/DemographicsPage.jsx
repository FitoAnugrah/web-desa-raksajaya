import { useState, useEffect, useRef } from 'react';
import { Link } from 'react-router-dom';
import {
  PieChart, Pie, Cell, Tooltip, ResponsiveContainer,
  BarChart, Bar, XAxis, YAxis, CartesianGrid,
} from 'recharts';
import { useVillageData } from '../hooks/useVillageData';
import { LoadingSpinner } from '../components/common/LoadingSpinner';
import { ErrorMessage } from '../components/common/ErrorMessage';
import { formatNumber } from '../utils/formatters';

/* ── Animated counter hook ───────────────────────────── */
function useCountUp(target, duration = 1200, started = false) {
  const [value, setValue] = useState(0);
  useEffect(() => {
    if (!started) return;
    let start = null;
    const step = (ts) => {
      if (!start) start = ts;
      const pct = Math.min((ts - start) / duration, 1);
      const ease = 1 - Math.pow(1 - pct, 3);
      setValue(Math.round(ease * target));
      if (pct < 1) requestAnimationFrame(step);
    };
    requestAnimationFrame(step);
  }, [target, duration, started]);
  return value;
}

function HeroFactValue({ value, started }) {
  const count = useCountUp(value, 1200, started);
  return <>{formatNumber(count)}</>;
}

/* ── Custom bar label ────────────────────────────────── */
function BarLabel(props) {
  const { x, y, width, value } = props;
  return (
    <text x={x + width / 2} y={y - 8} textAnchor="middle" fontSize={13}
      fontWeight="700" fill="var(--forest)">
      {formatNumber(value)}
    </text>
  );
}

/* ── Tabs ────────────────────────────────────────────── */
const TABS = [
  { id: 'penduduk', label: 'Penduduk' },
  { id: 'usia',     label: 'Kelompok Usia' },
  { id: 'wilayah',  label: 'Wilayah' },
];

/* ═══════════════════════════════════════════════════════
   Main Page
═══════════════════════════════════════════════════════ */
export function DemographicsPage() {
  const { data, loading, error } = useVillageData('demographics.json');
  const [activeTab, setActiveTab] = useState('penduduk');

  const heroRef = useRef(null);
  const [heroVisible, setHeroVisible] = useState(false);
  useEffect(() => {
    const el = heroRef.current;
    if (!el) return;
    const obs = new IntersectionObserver(([e]) => { if (e.isIntersecting) setHeroVisible(true); }, { threshold: 0.1 });
    obs.observe(el);
    return () => obs.disconnect();
  }, [data]);

  if (loading) return <LoadingSpinner />;
  if (error)   return <ErrorMessage error={error} />;
  if (!data)   return null;

  const total     = data.summary.totalPopulation;
  const malePct   = ((data.summary.maleCount   / total) * 100).toFixed(1);
  const femalePct = ((data.summary.femaleCount / total) * 100).toFixed(1);

  /* Recharts data — satu palet brand forest/sage/gold */
  const genderData = [
    { name: 'Laki-laki', value: data.summary.maleCount,   pct: malePct },
    { name: 'Perempuan', value: data.summary.femaleCount, pct: femalePct },
  ];
  const GENDER_COLORS = ['var(--forest)', 'var(--gold)'];

  const ageData = data.ageGroups.map(g => ({
    name: g.range.replace(' tahun', '').replace(' ke atas', '+'),
    jiwa: g.count,
    pct:  g.percentage,
  }));
  const AGE_COLORS = ['var(--sage)', 'var(--forest)', 'var(--gold)'];

  const adminData = [
    { name: 'Dusun', value: data.administrativeDivisions.hamlets, color: 'var(--forest)' },
    { name: 'RW',    value: data.administrativeDivisions.rw,      color: 'var(--sage)' },
    { name: 'RT',    value: data.administrativeDivisions.rt,      color: 'var(--gold)' },
  ];

  return (
    <div>
      {/* ══ HEADER — full-bleed foto jernih + bar fakta animasi ══ */}
      <section ref={heroRef} className="profile-hero">
        <img
          src="/img/photo-f197578047.jpg"
          sizes="100vw"
          alt="Hamparan sawah hijau Desa Raksajaya"
          fetchPriority="high"
          decoding="async"
          className="hero-image"
        />
        <div className="profile-hero-scrim"></div>
        <div className="profile-hero-content">
          <div className="wrap">
            <div className="hero-enter">
              <p className="hero-eyebrow">Demografi · Data {data.meta.dataYear}</p>
              <h1 className="profile-hero-title">Desa dalam Angka</h1>
              <p className="profile-hero-lead">
                Statistik kependudukan Desa Raksajaya · Sumber: {data.meta.source}
              </p>

              <div className="profile-facts-bar">
                <div className="profile-fact">
                  <span className="profile-fact-label">Jiwa penduduk</span>
                  <span className="profile-fact-value">
                    <HeroFactValue value={total} started={heroVisible} />
                  </span>
                </div>
                <div className="profile-fact">
                  <span className="profile-fact-label">Kepala keluarga</span>
                  <span className="profile-fact-value">
                    <HeroFactValue value={data.summary.totalHouseholds} started={heroVisible} />
                  </span>
                </div>
                <div className="profile-fact">
                  <span className="profile-fact-label">Laki-laki</span>
                  <span className="profile-fact-value">
                    <HeroFactValue value={data.summary.maleCount} started={heroVisible} />
                  </span>
                </div>
                <div className="profile-fact">
                  <span className="profile-fact-label">Perempuan</span>
                  <span className="profile-fact-value">
                    <HeroFactValue value={data.summary.femaleCount} started={heroVisible} />
                  </span>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* ── MINIMALIST PILL TAB BAR ──────────────────── */}
      <div className="demo-tabbar-shell">
        <div className="wrap">
          <div className="demo-tab-pills" role="tablist" aria-label="Kategori data demografi">
            {TABS.map(t => (
              <button
                key={t.id}
                role="tab"
                aria-selected={activeTab === t.id}
                onClick={() => setActiveTab(t.id)}
                className={`demo-tab-pill ${activeTab === t.id ? 'demo-tab-pill-active' : ''}`}
              >
                {t.label}
              </button>
            ))}
          </div>
        </div>
      </div>

      {/* ── TAB: PENDUDUK ────────────────────────────── */}
      {activeTab === 'penduduk' && (
        <section className="content-section-white profile-section-tight">
          <div className="wrap">
            <div className="text-center mb-12">
              <p className="section-eyebrow-dark">Komposisi</p>
              <h2 className="section-heading-center" style={{ marginBottom: '0.75rem' }}>
                Komposisi Penduduk
              </h2>
              <p className="fac-sub">Sebaran gender dari {formatNumber(total)} jiwa penduduk Desa Raksajaya</p>
            </div>
            <div className="demo-gender-layout">
              {/* Donut chart */}
              <div className="demo-chart-card-minimal">
                <h3 className="demo-chart-title">Rasio Gender</h3>
                <div style={{ height: 280, position: 'relative' }}>
                  <ResponsiveContainer width="100%" height="100%">
                    <PieChart>
                      <Pie
                        data={genderData}
                        cx="50%"
                        cy="50%"
                        innerRadius={78}
                        outerRadius={106}
                        paddingAngle={3}
                        dataKey="value"
                        startAngle={90}
                        endAngle={-270}
                      >
                        {genderData.map((_, i) => (
                          <Cell key={i} fill={GENDER_COLORS[i]} />
                        ))}
                      </Pie>
                      <Tooltip formatter={(v) => formatNumber(v) + ' jiwa'} />
                    </PieChart>
                  </ResponsiveContainer>
                  <div className="demo-donut-center">
                    <p className="demo-donut-total">{formatNumber(total)}</p>
                    <p className="demo-donut-sub">Total jiwa</p>
                  </div>
                </div>
                <div className="demo-gender-legend">
                  {genderData.map((d, i) => (
                    <div key={i} className="demo-legend-item">
                      <span className="demo-legend-dot" style={{ background: GENDER_COLORS[i] }}></span>
                      <span className="demo-legend-name">{d.name}</span>
                      <span className="demo-legend-pct">{d.pct}%</span>
                      <span className="demo-legend-count">{formatNumber(d.value)} jiwa</span>
                    </div>
                  ))}
                </div>
              </div>

              {/* Detail cards — satu palet forest/gold */}
              <div className="demo-gender-detail">
                <div className="demo-detail-card">
                  <p className="demo-detail-eyebrow">Laki-laki</p>
                  <p className="demo-detail-num">{formatNumber(data.summary.maleCount)}</p>
                  <div className="demo-detail-track">
                    <div className="demo-detail-fill" style={{ width: `${malePct}%`, background: 'var(--forest)' }}></div>
                  </div>
                  <p className="demo-detail-meta">{malePct}% dari total penduduk</p>
                </div>
                <div className="demo-detail-card">
                  <p className="demo-detail-eyebrow">Perempuan</p>
                  <p className="demo-detail-num">{formatNumber(data.summary.femaleCount)}</p>
                  <div className="demo-detail-track">
                    <div className="demo-detail-fill" style={{ width: `${femalePct}%`, background: 'var(--gold)' }}></div>
                  </div>
                  <p className="demo-detail-meta">{femalePct}% dari total penduduk</p>
                </div>
              </div>
            </div>
          </div>
        </section>
      )}

      {/* ── TAB: KELOMPOK USIA ───────────────────────── */}
      {activeTab === 'usia' && (
        <section className="content-section-white profile-section-tight">
          <div className="wrap">
            <div className="text-center mb-12">
              <p className="section-eyebrow-dark">Distribusi</p>
              <h2 className="section-heading-center" style={{ marginBottom: '0.75rem' }}>
                Kelompok Usia
              </h2>
              <p className="fac-sub">Distribusi umur {formatNumber(total)} penduduk Desa Raksajaya</p>
            </div>
            <div className="demo-age-layout">
              <div className="demo-chart-card-minimal demo-chart-card-wide">
                <h3 className="demo-chart-title">Jumlah Penduduk per Kelompok Usia</h3>
                <div style={{ height: 300 }}>
                  <ResponsiveContainer width="100%" height="100%">
                    <BarChart data={ageData} margin={{ top: 28, right: 20, left: 10, bottom: 8 }} barCategoryGap="36%">
                      <CartesianGrid strokeDasharray="3 3" stroke="rgba(20,83,45,0.08)" vertical={false} />
                      <XAxis dataKey="name" tick={{ fontSize: 13, fill: 'var(--color-text-secondary)' }} axisLine={false} tickLine={false} />
                      <YAxis tick={{ fontSize: 12, fill: 'var(--color-text-muted)' }} axisLine={false} tickLine={false} tickFormatter={v => formatNumber(v)} />
                      <Tooltip
                        formatter={(v) => [formatNumber(v) + ' jiwa', 'Jumlah']}
                        contentStyle={{ borderRadius: 12, border: '1px solid rgba(20,83,45,0.1)', boxShadow: '0 8px 24px rgba(20,83,45,0.08)', fontSize: 13 }}
                      />
                      <Bar dataKey="jiwa" radius={[8, 8, 0, 0]} label={<BarLabel />}>
                        {ageData.map((_, i) => (
                          <Cell key={i} fill={AGE_COLORS[i % AGE_COLORS.length]} />
                        ))}
                      </Bar>
                    </BarChart>
                  </ResponsiveContainer>
                </div>
              </div>

              <div className="demo-age-cards">
                {data.ageGroups.map((g, i) => {
                  const accent = AGE_COLORS[i % AGE_COLORS.length];
                  return (
                    <div key={i} className="demo-detail-card">
                      <div className="flex items-center justify-between gap-2 mb-3">
                        <p className="demo-detail-eyebrow" style={{ marginBottom: 0 }}>{g.range}</p>
                        <span className="timeline-year" style={{ marginBottom: 0 }}>{g.percentage}%</span>
                      </div>
                      <p className="demo-detail-num">{formatNumber(g.count)}</p>
                      <div className="demo-detail-track">
                        <div className="demo-detail-fill" style={{ width: `${g.percentage}%`, background: accent }}></div>
                      </div>
                      <p className="demo-detail-meta">jiwa penduduk</p>
                    </div>
                  );
                })}
              </div>
            </div>
          </div>
        </section>
      )}

      {/* ── TAB: WILAYAH ─────────────────────────────── */}
      {activeTab === 'wilayah' && (
        <section className="content-section-white profile-section-tight">
          <div className="wrap">
            <div className="text-center mb-12">
              <p className="section-eyebrow-dark">Administrasi</p>
              <h2 className="section-heading-center" style={{ marginBottom: '0.75rem' }}>
                Pembagian Wilayah
              </h2>
              <p className="fac-sub">Struktur administrasi Desa Raksajaya</p>
            </div>
            <div className="demo-wilayah-layout">
              <div className="demo-wilayah-bar">
                {adminData.map((d, i) => (
                  <div key={i} className="demo-wilayah-cell">
                    <p className="demo-wilayah-val">{d.value}</p>
                    <p className="demo-wilayah-lbl">{d.name}</p>
                  </div>
                ))}
              </div>

              <div className="demo-chart-card-minimal">
                <h3 className="demo-chart-title">Unit Administrasi</h3>
                <div style={{ height: 220 }}>
                  <ResponsiveContainer width="100%" height="100%">
                    <BarChart data={adminData} layout="vertical" margin={{ top: 8, right: 48, left: 20, bottom: 8 }}>
                      <CartesianGrid strokeDasharray="3 3" stroke="rgba(20,83,45,0.08)" horizontal={false} />
                      <XAxis type="number" tick={{ fontSize: 12, fill: 'var(--color-text-muted)' }} axisLine={false} tickLine={false} />
                      <YAxis type="category" dataKey="name" tick={{ fontSize: 14, fontWeight: 600, fill: 'var(--color-text-primary)' }} axisLine={false} tickLine={false} width={52} />
                      <Tooltip
                        formatter={(v) => [v + ' unit', '']}
                        contentStyle={{ borderRadius: 12, border: '1px solid rgba(20,83,45,0.1)', boxShadow: '0 8px 24px rgba(20,83,45,0.08)', fontSize: 13 }}
                      />
                      <Bar dataKey="value" radius={[0, 8, 8, 0]} label={{ position: 'right', fontSize: 14, fontWeight: 700, fill: 'var(--forest)' }}>
                        {adminData.map((d, i) => (
                          <Cell key={i} fill={d.color} />
                        ))}
                      </Bar>
                    </BarChart>
                  </ResponsiveContainer>
                </div>
              </div>

              <div className="demo-density-strip">
                <div className="demo-density-cell">
                  <p className="demo-wilayah-val">{(total / data.administrativeDivisions.hamlets).toFixed(0)}</p>
                  <p className="demo-wilayah-lbl">Rata-rata jiwa per dusun</p>
                </div>
                <div className="demo-density-cell">
                  <p className="demo-wilayah-val">{(total / data.administrativeDivisions.rt).toFixed(0)}</p>
                  <p className="demo-wilayah-lbl">Rata-rata jiwa per RT</p>
                </div>
              </div>
            </div>
          </div>
        </section>
      )}

      {/* ── FOOTER META + CTA PENUTUP ────────────────── */}
      <section className="content-section-cream" style={{ padding: '48px 0' }}>
        <div className="wrap text-center">
          <div className="flex flex-wrap gap-3.5 justify-center mb-6">
            <Link to="/fasilitas" className="btn btn-secondary">
              Lihat Fasilitas Desa
              <svg className="btn-arrow w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24" aria-hidden="true">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M17 8l4 4m0 0l-4 4m4-4H3" />
              </svg>
            </Link>
            <Link to="/kontak" className="btn" style={{ borderColor: 'rgba(20,83,45,0.25)', color: 'var(--forest)', background: 'transparent' }}>
              Hubungi Kantor Desa
            </Link>
          </div>
          <p style={{ fontSize: 13, color: 'var(--color-text-muted)' }}>
            Data diperbarui {data.meta.lastUpdated} · Sumber: {data.meta.source}
          </p>
        </div>
      </section>
    </div>
  );
}
