import { useState } from 'react';
import { Link } from 'react-router-dom';
import { useVillageData } from '../hooks/useVillageData';
import { LoadingSpinner } from '../components/common/LoadingSpinner';
import { ErrorMessage } from '../components/common/ErrorMessage';

const REQUEST_TYPES = [
  'Surat Keterangan Domisili',
  'Surat Keterangan Usaha (SKU)',
  'Surat Keterangan Tidak Mampu (SKTM)',
  'Surat Pengantar KTP / KK',
  'Surat Pengantar Nikah',
  'Pengaduan / Aspirasi',
  'Lainnya',
];

/* Format nomor WhatsApp: hilangkan 0 depan → +62 */
function toWaNumber(phone) {
  if (!phone) return '';
  const digits = phone.replace(/\D/g, '');
  return digits.startsWith('0') ? '62' + digits.slice(1) : digits;
}

/* Ikon duotone kustom bergaya editorial — tidak monoton */
const ContactIcons = {
  compass: (
    <svg className="w-6 h-6" viewBox="0 0 24 24" fill="none" aria-hidden="true">
      <circle cx="12" cy="12" r="9.5" fill="rgba(22,163,74,0.12)" stroke="var(--forest)" strokeWidth="1.5" />
      <path d="M15.8 8.2l-2.3 5.3-5.3 2.3 2.3-5.3 5.3-2.3z" fill="var(--gold)" stroke="var(--forest)" strokeWidth="1.35" strokeLinejoin="round" />
      <circle cx="12" cy="12" r="1.2" fill="var(--forest)" />
    </svg>
  ),
  phone: (
    <svg className="w-6 h-6" viewBox="0 0 24 24" fill="none" aria-hidden="true">
      <path d="M14.5 4.5a5 5 0 015 5" stroke="var(--gold-dark)" strokeWidth="1.6" strokeLinecap="round" />
      <path d="M14.5 7.5a2 2 0 012 2" stroke="var(--sage-dark)" strokeWidth="1.6" strokeLinecap="round" />
      <path d="M5.4 4.2h3.1l1.5 3.8-2.1 1.7a12.5 12.5 0 006.4 6.4l1.7-2.1 3.8 1.5v3.1c0 1-0.8 1.8-1.8 1.8C10 20.4 3.6 14 3.6 6c0-1 0.8-1.8 1.8-1.8z" fill="rgba(22,163,74,0.14)" stroke="var(--forest)" strokeWidth="1.5" strokeLinejoin="round" />
    </svg>
  ),
  mail: (
    <svg className="w-6 h-6" viewBox="0 0 24 24" fill="none" aria-hidden="true">
      <rect x="2.75" y="5.5" width="18.5" height="13" rx="3" fill="rgba(22,163,74,0.12)" stroke="var(--forest)" strokeWidth="1.5" />
      <path d="M3.5 7l7.1 5.3a2.4 2.4 0 002.8 0L20.5 7" stroke="var(--forest)" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" />
      <circle cx="19" cy="6.5" r="2.5" fill="var(--gold)" stroke="#ffffff" strokeWidth="1.2" />
    </svg>
  ),
  clock: (
    <svg className="w-6 h-6" viewBox="0 0 24 24" fill="none" aria-hidden="true">
      <circle cx="12" cy="12" r="9.5" fill="rgba(233,185,73,0.16)" stroke="var(--forest)" strokeWidth="1.5" />
      <path d="M12 7v5l3.5 2" stroke="var(--forest)" strokeWidth="1.65" strokeLinecap="round" strokeLinejoin="round" />
      <path d="M12 4.2v1M12 18.8v1M4.2 12h1M18.8 12h1" stroke="var(--sage-dark)" strokeWidth="1.4" strokeLinecap="round" />
    </svg>
  ),
  whatsapp: (
    <svg className="w-4 h-4" viewBox="0 0 24 24" fill="currentColor" aria-hidden="true">
      <path d="M17.472 14.382c-.297-.149-1.758-.867-2.03-.967-.273-.099-.471-.148-.67.15-.197.297-.767.966-.94 1.164-.173.199-.347.223-.644.075-.297-.15-1.255-.463-2.39-1.475-.883-.788-1.48-1.761-1.653-2.059-.173-.297-.018-.458.13-.606.134-.133.298-.347.446-.52.149-.174.198-.298.298-.497.099-.198.05-.371-.025-.52-.075-.149-.669-1.612-.916-2.207-.242-.579-.487-.5-.669-.51-.173-.008-.371-.01-.57-.01-.198 0-.52.074-.792.372-.272.297-1.04 1.016-1.04 2.479 0 1.462 1.065 2.875 1.213 3.074.149.198 2.096 3.2 5.077 4.487.709.306 1.262.489 1.694.625.712.227 1.36.195 1.871.118.571-.085 1.758-.719 2.006-1.413.248-.694.248-1.289.173-1.413-.074-.124-.272-.198-.57-.347m-5.421 7.403h-.004a9.87 9.87 0 01-5.031-1.378l-.361-.214-3.741.982.998-3.648-.235-.374a9.86 9.86 0 01-1.51-5.26c.001-5.45 4.436-9.884 9.888-9.884 2.64 0 5.122 1.03 6.988 2.898a9.825 9.825 0 012.893 6.994c-.003 5.45-4.437 9.884-9.885 9.884m8.413-18.297A11.815 11.815 0 0012.05 0C5.495 0 .16 5.335.157 11.892c0 2.096.547 4.142 1.588 5.945L.057 24l6.305-1.654a11.882 11.882 0 005.683 1.448h.005c6.554 0 11.89-5.335 11.893-11.893a11.821 11.821 0 00-3.48-8.413z" />
    </svg>
  ),
};

export function ContactPage() {
  const { data, loading, error } = useVillageData('contact.json');
  const [form, setForm] = useState({
    name: '',
    phone: '',
    email: '',
    type: REQUEST_TYPES[0],
    message: '',
  });
  const [formError, setFormError] = useState('');
  const [submitted, setSubmitted] = useState(null);
  const [copied, setCopied] = useState(false);

  if (loading) return <LoadingSpinner />;
  if (error)   return <ErrorMessage error={error} />;
  if (!data)   return null;

  const { office, operationalHours, coordinates } = data;
  const lat = coordinates?.latitude;
  const lng = coordinates?.longitude;

  const mapEmbed = lat && lng
    ? `https://www.openstreetmap.org/export/embed.html?bbox=${lng - 0.015},${lat - 0.015},${lng + 0.015},${lat + 0.015}&layer=mapnik&marker=${lat},${lng}`
    : null;

  const mapsUrl = lat && lng
    ? `https://www.google.com/maps/search/?api=1&query=${lat},${lng}`
    : null;

  const waUrl = office.phone
    ? `https://wa.me/${toWaNumber(office.phone)}?text=${encodeURIComponent('Halo, saya ingin menghubungi Kantor Desa Raksajaya.')}`
    : null;

  const hours = [
    { day: 'Senin – Kamis',  time: operationalHours?.weekdays, open: true },
    { day: 'Jumat',          time: operationalHours?.friday || operationalHours?.weekdays, open: true },
    { day: 'Sabtu – Minggu', time: operationalHours?.weekend || 'Tutup', open: false },
  ];

  const handleChange = (e) => {
    const { name, value } = e.target;
    setForm((prev) => ({ ...prev, [name]: value }));
    if (formError) setFormError('');
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    const name = form.name.trim();
    const phone = form.phone.trim();
    const message = form.message.trim();

    if (!name || !phone || !message) {
      setFormError('Mohon lengkapi nama lengkap, nomor HP/WhatsApp, dan keperluan.');
      return;
    }

    const subject = `[Permohonan] ${form.type} — ${name}`;
    const body = [
      'Halo Kantor Desa Raksajaya,',
      '',
      `Jenis permohonan : ${form.type}`,
      `Nama lengkap     : ${name}`,
      `No. HP/WhatsApp  : ${phone}`,
      form.email.trim() ? `Email balasan    : ${form.email.trim()}` : null,
      '',
      'Keperluan / Pesan:',
      message,
    ]
      .filter((line) => line !== null)
      .join('\n');

    const mailtoUrl = `mailto:${office.email}?subject=${encodeURIComponent(subject)}&body=${encodeURIComponent(body)}`;
    const waRequestUrl = office.phone
      ? `https://wa.me/${toWaNumber(office.phone)}?text=${encodeURIComponent(body)}`
      : null;

    setSubmitted({ subject, body, mailtoUrl, waRequestUrl });
    setCopied(false);

    if (office.email) {
      window.location.href = mailtoUrl;
    }
  };

  const handleCopy = async () => {
    if (!submitted) return;
    try {
      await navigator.clipboard.writeText(`${submitted.subject}\n\n${submitted.body}`);
      setCopied(true);
    } catch {
      setCopied(false);
    }
  };

  return (
    <div>
      {/* ══ HEADER — full-bleed foto jernih + bar fakta garis tipis ══ */}
      <section className="profile-hero">
        <img
          src="/img/photo-f163902486.jpg"
          srcSet="/img/photo-f163902486-500.jpg 500w, /img/photo-f163902486-960.jpg 960w, /img/photo-f163902486-1280.jpg 1280w, /img/photo-f163902486.jpg 1600w"
          sizes="100vw"
          alt="Pemandangan pagi Desa Raksajaya"
          fetchPriority="high"
          decoding="async"
          className="hero-image"
        />
        <div className="profile-hero-scrim"></div>
        <div className="profile-hero-content">
          <div className="wrap">
            <div className="hero-enter">
              <p className="hero-eyebrow">Kontak &amp; Lokasi</p>
              <h1 className="profile-hero-title">Hubungi Kantor Desa</h1>
              <p className="profile-hero-lead">
                Kami siap menyambut dan melayani warga setiap hari kerja di Kampung Gembor.
              </p>

              <div className="profile-facts-bar">
                <div className="profile-fact">
                  <span className="profile-fact-label">Jam layanan</span>
                  <span className="profile-fact-value">{operationalHours?.weekdays || 'Hari kerja'}</span>
                </div>
                <div className="profile-fact">
                  <span className="profile-fact-label">Telepon</span>
                  <span className="profile-fact-value">{office.phone}</span>
                </div>
                <div className="profile-fact">
                  <span className="profile-fact-label">Kecamatan</span>
                  <span className="profile-fact-value">{office.address.district}</span>
                </div>
                <div className="profile-fact">
                  <span className="profile-fact-label">Kode pos</span>
                  <span className="profile-fact-value">{office.address.postalCode}</span>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* ── SALURAN KONTAK EDITORIAL (ikon duotone + nomor urut) ── */}
      <section className="content-section-cream profile-section-tight">
        <div className="wrap">
          <div className="contact-channels-grid">
            {/* 01 Alamat */}
            <article className="contact-channel-card">
              <div className="contact-channel-top">
                <span className="contact-channel-glyph">{ContactIcons.compass}</span>
                <span className="contact-channel-index">01</span>
              </div>
              <p className="contact-channel-label">Alamat Kantor</p>
              <h2 className="contact-channel-value">{office.name}</h2>
              <p className="contact-channel-sub">
                {office.address.street}<br />
                Kec. {office.address.district}, Kab. {office.address.regency}<br />
                {office.address.province} {office.address.postalCode}
              </p>
            </article>

            {/* 02 Telepon & WhatsApp */}
            <article className="contact-channel-card">
              <div className="contact-channel-top">
                <span className="contact-channel-glyph">{ContactIcons.phone}</span>
                <span className="contact-channel-index">02</span>
              </div>
              <p className="contact-channel-label">Telepon &amp; WhatsApp</p>
              <a href={`tel:${office.phone}`} className="contact-channel-value contact-channel-link">
                {office.phone}
              </a>
              <p className="contact-channel-sub">Senin – Jumat, {operationalHours?.weekdays}</p>
              {waUrl && (
                <a href={waUrl} target="_blank" rel="noopener noreferrer" className="contact-wa-pill">
                  {ContactIcons.whatsapp}
                  <span>Chat WhatsApp</span>
                </a>
              )}
            </article>

            {/* 03 Surel */}
            <article className="contact-channel-card">
              <div className="contact-channel-top">
                <span className="contact-channel-glyph">{ContactIcons.mail}</span>
                <span className="contact-channel-index">03</span>
              </div>
              <p className="contact-channel-label">Surel Resmi</p>
              <a
                href={`mailto:${office.email}`}
                rel="noopener noreferrer"
                className="contact-channel-value contact-channel-link break-all"
              >
                {office.email}
              </a>
              <p className="contact-channel-sub">Balasan dalam 1–2 hari kerja</p>
            </article>

            {/* 04 Jam Layanan */}
            <article className="contact-channel-card">
              <div className="contact-channel-top">
                <span className="contact-channel-glyph">{ContactIcons.clock}</span>
                <span className="contact-channel-index">04</span>
              </div>
              <p className="contact-channel-label">Jam Layanan</p>
              <div className="contact-hours-minimal">
                {hours.map((h, i) => (
                  <div key={i} className="contact-hours-item">
                    <span className="contact-hours-day">{h.day}</span>
                    <span className={`contact-hours-time ${h.open ? '' : 'is-closed'}`}>
                      {h.time}
                    </span>
                  </div>
                ))}
              </div>
            </article>
          </div>
        </div>
      </section>

      {/* ── FORM PENGAJUAN SURAT & PESAN (direct mailto) ── */}
      <section className="content-section-white profile-section-tight" id="form-surat">
        <div className="wrap">
          <div className="contact-form-layout">
            <div className="contact-form-aside">
              <p className="section-eyebrow-dark">Layanan Warga</p>
              <h2 className="section-heading" style={{ marginBottom: '1rem' }}>
                Ajukan Surat &amp; Pesan
              </h2>
              <p className="editorial-aside-copy" style={{ maxWidth: '40ch', marginBottom: '20px' }}>
                Isi formulir ini untuk permohonan surat keterangan, pengantar, maupun aspirasi.
                Pesan akan langsung disiapkan ke alamat surel resmi desa.
              </p>
              <div className="contact-form-target">
                <span className="contact-form-target-label">Tujuan surel</span>
                <a href={`mailto:${office.email}`} className="contact-form-target-email">
                  {office.email}
                </a>
              </div>
              <p className="contact-form-note">
                Saat menekan kirim, aplikasi email perangkat Anda akan terbuka otomatis dengan draf yang sudah terisi.
              </p>
            </div>

            <div className="contact-form-card">
              {submitted ? (
                <div className="contact-form-success">
                  <p className="contact-channel-label" style={{ marginBottom: '8px' }}>Draf Siap Dikirim</p>
                  <h3 className="contact-form-success-title">
                    Aplikasi email dibuka ke {office.email}
                  </h3>
                  <p className="contact-channel-sub" style={{ marginBottom: '20px' }}>
                    Jika aplikasi email tidak terbuka otomatis, gunakan tombol salin pesan di bawah atau kirim lewat WhatsApp.
                  </p>
                  <div className="flex flex-wrap gap-3">
                    <a href={submitted.mailtoUrl} className="btn btn-secondary">
                      Buka Email Lagi
                    </a>
                    <button
                      type="button"
                      onClick={handleCopy}
                      className="btn"
                      style={{ borderColor: 'rgba(20,83,45,0.22)', color: 'var(--forest)', background: '#ffffff' }}
                    >
                      {copied ? 'Pesan Tersalin ✓' : 'Salin Pesan'}
                    </button>
                    {submitted.waRequestUrl && (
                      <a
                        href={submitted.waRequestUrl}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="btn"
                        style={{ borderColor: 'rgba(20,83,45,0.22)', color: 'var(--forest)', background: '#ffffff' }}
                      >
                        {ContactIcons.whatsapp}
                        <span>Kirim via WA</span>
                      </a>
                    )}
                  </div>
                  <button
                    type="button"
                    onClick={() => { setSubmitted(null); setForm({ name: '', phone: '', email: '', type: REQUEST_TYPES[0], message: '' }); }}
                    className="contact-back-link"
                    style={{ marginTop: '20px', background: 'none', border: 'none', cursor: 'pointer', padding: 0 }}
                  >
                    ← Buat permohonan lain
                  </button>
                </div>
              ) : (
                <form onSubmit={handleSubmit} className="contact-form" noValidate>
                  <div className="contact-form-row">
                    <div className="contact-field">
                      <label htmlFor="cf-name" className="contact-label">Nama lengkap <span aria-hidden="true">*</span></label>
                      <input
                        id="cf-name"
                        name="name"
                        type="text"
                        required
                        value={form.name}
                        onChange={handleChange}
                        placeholder="Contoh: Siti Aminah"
                        className="contact-input"
                      />
                    </div>
                    <div className="contact-field">
                      <label htmlFor="cf-phone" className="contact-label">No. HP / WhatsApp <span aria-hidden="true">*</span></label>
                      <input
                        id="cf-phone"
                        name="phone"
                        type="tel"
                        required
                        value={form.phone}
                        onChange={handleChange}
                        placeholder="Contoh: 0812xxxxxxxx"
                        className="contact-input"
                      />
                    </div>
                  </div>

                  <div className="contact-form-row">
                    <div className="contact-field">
                      <label htmlFor="cf-type" className="contact-label">Jenis permohonan</label>
                      <select
                        id="cf-type"
                        name="type"
                        value={form.type}
                        onChange={handleChange}
                        className="contact-input"
                      >
                        {REQUEST_TYPES.map((t) => (
                          <option key={t} value={t}>{t}</option>
                        ))}
                      </select>
                    </div>
                    <div className="contact-field">
                      <label htmlFor="cf-email" className="contact-label">Email balasan (opsional)</label>
                      <input
                        id="cf-email"
                        name="email"
                        type="email"
                        value={form.email}
                        onChange={handleChange}
                        placeholder="nama@email.com"
                        className="contact-input"
                      />
                    </div>
                  </div>

                  <div className="contact-field">
                    <label htmlFor="cf-message" className="contact-label">Keperluan / pesan <span aria-hidden="true">*</span></label>
                    <textarea
                      id="cf-message"
                      name="message"
                      required
                      rows={4}
                      value={form.message}
                      onChange={handleChange}
                      placeholder="Tuliskan keperluan surat atau pesan Anda secara singkat dan jelas..."
                      className="contact-input contact-textarea"
                    />
                  </div>

                  {formError && (
                    <p className="contact-form-error" role="alert">{formError}</p>
                  )}

                  <div className="contact-form-actions">
                    <button type="submit" className="btn btn-secondary">
                      Kirim ke Email Desa
                      <svg className="btn-arrow w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24" aria-hidden="true">
                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M17 8l4 4m0 0l-4 4m4-4H3" />
                      </svg>
                    </button>
                  </div>
                </form>
              )}
            </div>
          </div>
        </div>
      </section>

      {/* ── PETA + AKSI CEPAT ────────────────────────── */}
      <section className="content-section-cream profile-section-tight">
        <div className="wrap">
          <div className="contact-map-layout-minimal">
            <div className="contact-map-aside">
              <p className="section-eyebrow-dark">Lokasi Kantor</p>
              <h2 className="section-heading" style={{ marginBottom: '1rem' }}>
                Temukan Kami di Kampung Gembor
              </h2>
              <p className="editorial-aside-copy" style={{ maxWidth: '42ch', marginBottom: '24px' }}>
                Kantor desa dapat dijangkau melalui ruas Jalan Cirukem dari pusat Kecamatan Sodonghilir.
              </p>

              {lat && lng && (
                <div className="contact-coord-chip">
                  {lat}°, {lng}°
                </div>
              )}

              <div className="contact-cta-stack">
                {waUrl && (
                  <a href={waUrl} target="_blank" rel="noopener noreferrer" className="btn btn-secondary">
                    {ContactIcons.whatsapp}
                    <span>Chat WhatsApp Sekarang</span>
                  </a>
                )}
                {mapsUrl && (
                  <a
                    href={mapsUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="btn"
                    style={{ borderColor: 'rgba(20,83,45,0.22)', color: 'var(--forest)', background: 'transparent' }}
                  >
                    Buka di Google Maps
                    <svg className="btn-arrow w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24" aria-hidden="true">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M17 8l4 4m0 0l-4 4m4-4H3" />
                    </svg>
                  </a>
                )}
                <Link to="/profil" className="contact-back-link">
                  ← Kembali ke Profil Desa
                </Link>
              </div>
            </div>

            {mapEmbed && (
              <div className="contact-map-frame">
                <iframe
                  src={mapEmbed}
                  title="Peta lokasi Kantor Desa Raksajaya"
                  className="contact-map-iframe"
                  loading="lazy"
                  allowFullScreen
                />
                <div className="contact-map-caption">
                  <span>Peta dari <a href="https://www.openstreetmap.org" target="_blank" rel="noopener noreferrer" style={{ color: 'var(--forest)', fontWeight: 600 }}>OpenStreetMap</a></span>
                  <span style={{ fontVariantNumeric: 'tabular-nums' }}>{lat}°, {lng}°</span>
                </div>
              </div>
            )}
          </div>
        </div>
      </section>
    </div>
  );
}
