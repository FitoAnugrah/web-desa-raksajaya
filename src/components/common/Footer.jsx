import { Link } from 'react-router-dom';

export function Footer({ siteData, contactData }) {
  const navItems = siteData?.navigation?.filter(n => n.enabled) || [];
  const year = new Date().getFullYear();

  return (
    <footer style={{ background: '#14532d', color: '#f0fdf4' }}>
      <div className="wrap py-14">
        <div className="grid grid-cols-1 md:grid-cols-3 gap-10">
          {/* Brand */}
          <div>
            <div className="flex items-center gap-3 mb-4">
              <span className="w-9 h-9 rounded-full flex items-center justify-center font-display text-base" style={{ background: '#22c55e', color: '#14532d' }}>
                R
              </span>
              <span className="font-display text-xl">Desa Raksajaya</span>
            </div>
            <p className="text-sm leading-relaxed" style={{ color: '#bbf7d0' }}>
              Kecamatan Sodonghilir, Kabupaten Tasikmalaya, Jawa Barat.
            </p>
          </div>

          {/* Nav */}
          <div>
            <p className="text-xs uppercase tracking-widest mb-2" style={{ color: '#86efac' }}>Halaman</p>
            <nav className="flex flex-col">
              {navItems.map((nav) => (
                <Link key={nav.id} to={nav.path} className="flink text-sm hover:underline underline-offset-4" style={{ color: '#f0fdf4' }}>
                  {nav.label}
                </Link>
              ))}
            </nav>
          </div>

          {/* Contact */}
          <div>
            <p className="text-xs uppercase tracking-widest mb-2" style={{ color: '#86efac' }}>Kantor Desa</p>
            {contactData ? (
              <nav className="text-sm leading-relaxed" style={{ color: '#f0fdf4' }} aria-label="Kontak kantor desa">
                <p>{contactData.office?.address?.street}</p>
                <p className="mb-1">Kec. {contactData.office?.address?.district}, Kab. {contactData.office?.address?.regency}</p>
                {contactData.office?.phone && (
                  <a href={`tel:${contactData.office.phone}`} className="flink underline underline-offset-4" style={{ color: '#f0fdf4' }}>
                    {contactData.office.phone}
                  </a>
                )}
                {contactData.office?.email && (
                  <a href={`mailto:${contactData.office.email}`} className="flink underline underline-offset-4" rel="noopener noreferrer" style={{ color: '#f0fdf4' }}>
                    {contactData.office.email}
                  </a>
                )}
              </nav>
            ) : null}
          </div>
        </div>

        {/* Legal row */}
        <div className="mt-12 pt-6 flex flex-col sm:flex-row justify-between items-start sm:items-center gap-2 text-xs" style={{ borderTop: '1px solid rgba(240,253,244,0.18)', color: '#bbf7d0' }}>
          <p>© {year} Pemerintah Desa Raksajaya</p>
          <p className="flink">
            <a
              href="https://commons.wikimedia.org/"
              target="_blank"
              rel="noopener noreferrer"
              className="underline underline-offset-2"
              style={{ color: '#bbf7d0' }}
            >
              Foto melalui Wikimedia Commons
            </a>
          </p>
        </div>
      </div>
    </footer>
  );
}
