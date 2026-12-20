import { useState, useEffect, useRef } from 'react';
import { Link, useLocation } from 'react-router-dom';

const POTENSI_ITEMS = [
  {
    id: 'petani-aren',
    label: 'Petani Aren',
    path: '/petani-aren',
    desc: 'Komoditas unggulan desa',
  },
  {
    id: 'umkm',
    label: 'UMKM Desa',
    path: '/umkm',
    desc: 'Direktori usaha warga',
  },
];

export function Header({ siteData }) {
  const [isOpen, setIsOpen] = useState(false);
  const [isScrolled, setIsScrolled] = useState(false);
  const [potensiOpen, setPotensiOpen] = useState(false);
  const dropdownRef = useRef(null);
  const location = useLocation();

  const isActive = (path) => location.pathname === path;
  const isPotensiActive = location.pathname === '/petani-aren' || location.pathname === '/umkm';

  const allNavItems = siteData?.navigation?.filter(n => n.enabled) || [];
  const primaryNavItems = allNavItems.filter(
    n => n.path !== '/petani-aren' && n.path !== '/umkm' && n.path !== '/kontak'
  );
  const contactItem = allNavItems.find(n => n.path === '/kontak') || { label: 'Kontak', path: '/kontak' };

  const hasTransparentHero =
    location.pathname === '/' ||
    location.pathname === '/profil' ||
    location.pathname === '/pemerintahan' ||
    location.pathname === '/demografi' ||
    location.pathname === '/fasilitas' ||
    location.pathname === '/petani-aren' ||
    location.pathname === '/umkm' ||
    location.pathname === '/kontak';

  const isOverlay = hasTransparentHero && !isScrolled;

  useEffect(() => {
    const handleScroll = () => setIsScrolled(window.scrollY > 40);
    handleScroll();
    window.addEventListener('scroll', handleScroll, { passive: true });
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  useEffect(() => {
    const handleClickOutside = (e) => {
      if (dropdownRef.current && !dropdownRef.current.contains(e.target)) {
        setPotensiOpen(false);
      }
    };
    const handleKey = (e) => {
      if (e.key === 'Escape') {
        setPotensiOpen(false);
        setIsOpen(false);
      }
    };
    document.addEventListener('mousedown', handleClickOutside);
    document.addEventListener('keydown', handleKey);
    return () => {
      document.removeEventListener('mousedown', handleClickOutside);
      document.removeEventListener('keydown', handleKey);
    };
  }, []);

  const closeAll = () => {
    setIsOpen(false);
    setPotensiOpen(false);
  };

  return (
    <header className={`site-header ${isOverlay ? 'is-overlay' : 'is-solid'}`}>
      <div className="wrap">
        <div className="site-header-inner">
          {/* Brand */}
          <Link
            to="/"
            onClick={closeAll}
            className="site-brand"
            aria-label="Beranda Desa Raksajaya"
          >
            <span className="site-brand-mark">R</span>
            <span className="site-brand-text">
              <span className="site-brand-name">Raksajaya</span>
              <span className="site-brand-sub">Sodonghilir · Tasikmalaya</span>
            </span>
          </Link>

          {/* Desktop nav — floating pill dock + dropdown Potensi */}
          <nav className="site-nav-desktop" aria-label="Navigasi utama">
            <div className="site-nav-dock">
              {primaryNavItems.map((nav) => (
                <Link
                  key={nav.id}
                  to={nav.path}
                  onClick={closeAll}
                  className={`site-nav-link ${isActive(nav.path) ? 'is-active' : ''}`}
                >
                  {nav.label}
                </Link>
              ))}

              {/* Dropdown Potensi (Petani Aren & UMKM) */}
              <div className="site-nav-dropdown" ref={dropdownRef}>
                <button
                  type="button"
                  onClick={() => setPotensiOpen(v => !v)}
                  className={`site-nav-link site-nav-trigger ${isPotensiActive || potensiOpen ? 'is-active' : ''}`}
                  aria-expanded={potensiOpen}
                  aria-haspopup="menu"
                >
                  <span>Potensi</span>
                  <svg
                    className={`site-nav-chevron ${potensiOpen ? 'is-open' : ''}`}
                    viewBox="0 0 20 20"
                    fill="currentColor"
                    aria-hidden="true"
                  >
                    <path
                      fillRule="evenodd"
                      d="M5.23 7.21a.75.75 0 011.06.02L10 11.168l3.71-3.938a.75.75 0 111.08 1.04l-4.25 4.5a.75.75 0 01-1.08 0l-4.25-4.5a.75.75 0 01.02-1.06z"
                      clipRule="evenodd"
                    />
                  </svg>
                </button>

                {potensiOpen && (
                  <div className="site-nav-menu" role="menu">
                    {POTENSI_ITEMS.map((item) => (
                      <Link
                        key={item.id}
                        to={item.path}
                        role="menuitem"
                        onClick={closeAll}
                        className={`site-nav-menu-item ${isActive(item.path) ? 'is-active' : ''}`}
                      >
                        <span className="site-nav-menu-title">{item.label}</span>
                        <span className="site-nav-menu-desc">{item.desc}</span>
                      </Link>
                    ))}
                  </div>
                )}
              </div>
            </div>

            <Link
              to={contactItem.path}
              onClick={closeAll}
              className={`site-nav-cta ${isActive(contactItem.path) ? 'is-active' : ''}`}
            >
              <span>{contactItem.label}</span>
              <svg className="w-3.5 h-3.5" fill="none" stroke="currentColor" viewBox="0 0 24 24" aria-hidden="true">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2.2} d="M17 8l4 4m0 0l-4 4m4-4H3" />
              </svg>
            </Link>
          </nav>

          {/* Mobile button */}
          <button
            type="button"
            onClick={() => setIsOpen(v => !v)}
            className="site-mobile-toggle"
            aria-label={isOpen ? 'Tutup menu' : 'Buka menu'}
            aria-expanded={isOpen}
          >
            <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24" aria-hidden="true">
              {isOpen
                ? <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.75} d="M6 18L18 6M6 6l12 12" />
                : <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.75} d="M4 8h16M4 16h12" />}
            </svg>
          </button>
        </div>

        {/* Mobile nav — floating editorial sheet */}
        {isOpen && (
          <nav className="site-mobile-sheet" aria-label="Navigasi mobile">
            <div className="site-mobile-group">
              {primaryNavItems.map((nav, idx) => (
                <Link
                  key={nav.id}
                  to={nav.path}
                  onClick={closeAll}
                  className={`site-mobile-link ${isActive(nav.path) ? 'is-active' : ''}`}
                >
                  <span className="site-mobile-idx">{String(idx + 1).padStart(2, '0')}</span>
                  <span>{nav.label}</span>
                </Link>
              ))}
            </div>

            <div className="site-mobile-potensi">
              <p className="site-mobile-label">Potensi Desa</p>
              <div className="site-mobile-potensi-grid">
                {POTENSI_ITEMS.map((item) => (
                  <Link
                    key={item.id}
                    to={item.path}
                    onClick={closeAll}
                    className={`site-mobile-potensi-card ${isActive(item.path) ? 'is-active' : ''}`}
                  >
                    <span className="site-mobile-potensi-title">{item.label}</span>
                    <span className="site-mobile-potensi-desc">{item.desc}</span>
                  </Link>
                ))}
              </div>
            </div>

            <Link
              to={contactItem.path}
              onClick={closeAll}
              className="btn btn-secondary site-mobile-cta"
            >
              <span>Hubungi Kantor Desa</span>
              <svg className="btn-arrow w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24" aria-hidden="true">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M17 8l4 4m0 0l-4 4m4-4H3" />
              </svg>
            </Link>
          </nav>
        )}
      </div>
    </header>
  );
}
