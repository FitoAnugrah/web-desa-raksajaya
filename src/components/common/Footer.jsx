import { Link } from 'react-router-dom';

export function Footer({ siteData, contactData }) {
  const navItems = siteData?.navigation?.filter(n => n.enabled) || [];
  const year = new Date().getFullYear();

  return (
    <footer style={{ background: 'var(--forest)', color: 'var(--color-text-on-dark)' }}>
      <div className="wrap py-16">
        <div className="grid grid-cols-1 md:grid-cols-3 gap-12">
          {/* Brand */}
          <div>
            <div className="flex items-center gap-3 mb-5">
              <span className="w-11 h-11 rounded-full flex items-center justify-center font-display text-lg" style={{ background: '#22c55e', color: 'var(--forest)' }}>
                R
              </span>
              <span className="font-display text-2xl font-semibold">Desa Raksajaya</span>
            </div>
            <p className="text-base leading-relaxed" style={{ color: '#bbf7d0' }}>
              Kecamatan Sodonghilir, Kabupaten Tasikmalaya, Jawa Barat.
            </p>
          </div>

          {/* Nav - Horizontal rapat */}
          <div>
            <p className="text-sm uppercase tracking-widest mb-4 font-semibold" style={{ color: '#86efac' }}>Halaman</p>
            <nav className="flex flex-wrap gap-x-6 gap-y-2">
              {navItems.map((nav) => (
                <Link
                  key={nav.id}
                  to={nav.path}
                  className="text-base hover:underline underline-offset-4 transition-colors hover:text-white"
                  style={{ color: 'var(--color-text-on-dark)' }}
                >
                  {nav.label}
                </Link>
              ))}
            </nav>
          </div>

          {/* Contact - dengan ikon dan pisah baris */}
          <div>
            <p className="text-sm uppercase tracking-widest mb-4 font-semibold" style={{ color: '#86efac' }}>Kantor Desa</p>
            {contactData ? (
              <div className="flex flex-col gap-3">
                <div className="flex items-start gap-3">
                  <svg className="w-5 h-5 mt-0.5 flex-shrink-0" fill="none" stroke="currentColor" viewBox="0 0 24 24" style={{ color: '#86efac' }}>
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M17.657 16.657L13.414 20.9a1.998 1.998 0 01-2.827 0l-4.244-4.243a8 8 0 1111.314 0z" />
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 11a3 3 0 11-6 0 3 3 0 016 0z" />
                  </svg>
                  <div className="text-base leading-relaxed" style={{ color: 'var(--color-text-on-dark)' }}>
                    <p>{contactData.office?.address?.street}</p>
                    <p>Kec. {contactData.office?.address?.district}, Kab. {contactData.office?.address?.regency}</p>
                  </div>
                </div>

                {contactData.office?.phone && (
                  <div className="flex items-center gap-3">
                    <svg className="w-5 h-5 flex-shrink-0" fill="none" stroke="currentColor" viewBox="0 0 24 24" style={{ color: '#86efac' }}>
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M3 5a2 2 0 012-2h3.28a1 1 0 01.948.684l1.498 4.493a1 1 0 01-.502 1.21l-2.257 1.13a11.042 11.042 0 005.516 5.516l1.13-2.257a1 1 0 011.21-.502l4.493 1.498a1 1 0 01.684.949V19a2 2 0 01-2 2h-1C9.716 21 3 14.284 3 6V5z" />
                    </svg>
                    <a
                      href={`tel:${contactData.office.phone}`}
                      className="text-base hover:underline underline-offset-4 transition-colors hover:text-white"
                      style={{ color: 'var(--color-text-on-dark)' }}
                    >
                      {contactData.office.phone}
                    </a>
                  </div>
                )}

                {contactData.office?.email && (
                  <div className="flex items-center gap-3">
                    <svg className="w-5 h-5 flex-shrink-0" fill="none" stroke="currentColor" viewBox="0 0 24 24" style={{ color: '#86efac' }}>
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M3 8l7.89 5.26a2 2 0 002.22 0L21 8M5 19h14a2 2 0 002-2V7a2 2 0 00-2-2H5a2 2 0 00-2 2v10a2 2 0 002 2z" />
                    </svg>
                    <a
                      href={`mailto:${contactData.office.email}`}
                      className="text-base hover:underline underline-offset-4 transition-colors hover:text-white break-all"
                      rel="noopener noreferrer"
                      style={{ color: 'var(--color-text-on-dark)' }}
                    >
                      {contactData.office.email}
                    </a>
                  </div>
                )}
              </div>
            ) : null}
          </div>
        </div>

        {/* Legal row */}
        <div className="mt-14 pt-6 flex flex-col sm:flex-row justify-between items-start sm:items-center gap-3 text-sm" style={{ borderTop: '1px solid rgba(240,253,244,0.18)', color: '#bbf7d0' }}>
          <p>© 2026 KKN 115 Universitas Siliwangi</p>
          <p>
            <a
              href="https://commons.wikimedia.org/"
              target="_blank"
              rel="noopener noreferrer"
              className="underline underline-offset-2 hover:text-white transition-colors"
              style={{ color: '#bbf7d0' }}
            >

            </a>
          </p>
        </div>
      </div>
    </footer>
  );
}
