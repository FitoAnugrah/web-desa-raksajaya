import { useState, useEffect } from 'react';
import { Link, useLocation } from 'react-router-dom';

export function Header({ siteData }) {
  const [isOpen, setIsOpen] = useState(false);
  const [isScrolled, setIsScrolled] = useState(false);
  const location = useLocation();
  const isActive = (path) => location.pathname === path;
  const navItems = siteData?.navigation?.filter(n => n.enabled) || [];
  const hasTransparentHero =
    location.pathname === '/' ||
    location.pathname === '/profil' ||
    location.pathname === '/pemerintahan' ||
    location.pathname === '/demografi' ||
    location.pathname === '/fasilitas' ||
    location.pathname === '/petani-aren' ||
    location.pathname === '/umkm' ||
    location.pathname === '/kontak';

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 50);
    };
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const headerBg = hasTransparentHero && !isScrolled 
    ? 'rgba(20, 83, 45, 0)' 
    : 'rgba(250,247,240,0.95)';
  
  const textColor = hasTransparentHero && !isScrolled ? '#ffffff' : 'var(--color-text-primary)';
  const textColorMuted = hasTransparentHero && !isScrolled ? 'rgba(255,255,255,0.82)' : 'var(--color-text-secondary)';
  const logoColor = hasTransparentHero && !isScrolled ? '#ffffff' : 'var(--sage)';
  const logoTextColor = hasTransparentHero && !isScrolled ? 'var(--forest)' : '#ffffff';

  return (
    <header 
      className="fixed top-0 left-0 right-0 z-50 py-3 transition-all duration-300" 
      style={{ 
        background: headerBg, 
        backdropFilter: isScrolled || !hasTransparentHero ? 'blur(8px)' : 'none',
        borderBottom: isScrolled || !hasTransparentHero ? '1px solid rgba(31,42,32,0.08)' : 'none'
      }}
    >
      <div className="wrap">
        <div className="flex items-center justify-between">
          {/* Brand */}
          <Link
            to="/"
            className="inline-flex items-center gap-3 min-h-[44px]"
            aria-label="Beranda Desa Raksajaya"
          >
            <span 
              className="w-10 h-10 rounded-full flex items-center justify-center font-display text-lg shrink-0 transition-colors" 
              style={{ background: logoColor, color: logoTextColor }}
            >
              R
            </span>
            <span className="leading-tight">
              <span className="block font-display text-xl transition-colors" style={{ color: textColor }}>Raksajaya</span>
              <span 
                className="block text-[11px] tracking-wide transition-colors" 
                style={{ color: textColorMuted }}
              >
                Sodonghilir · Tasikmalaya
              </span>
            </span>
          </Link>

          {/* Desktop nav — pill links */}
          <nav className="hidden md:flex items-center gap-1.5" aria-label="Navigasi utama">
            {navItems.map((nav) => (
              <Link
                key={nav.id}
                to={nav.path}
                className="inline-flex items-center min-h-[44px] px-4 rounded-full text-sm font-medium transition-colors whitespace-nowrap"
                style={{
                  background: isActive(nav.path) ? 'rgba(22, 163, 74, 0.2)' : 'transparent',
                  color: isActive(nav.path) ? (hasTransparentHero && !isScrolled ? '#ffffff' : 'var(--forest)') : textColor,
                }}
                onMouseEnter={(e) => { 
                  if (!isActive(nav.path)) {
                    e.currentTarget.style.background = hasTransparentHero && !isScrolled 
                      ? 'rgba(255,255,255,0.1)' 
                      : 'rgba(31,42,32,0.06)';
                  }
                }}
                onMouseLeave={(e) => { 
                  if (!isActive(nav.path)) {
                    e.currentTarget.style.background = 'transparent';
                  }
                }}
              >
                {nav.label}
              </Link>
            ))}
          </nav>

          {/* Mobile button */}
          <button
            onClick={() => setIsOpen(!isOpen)}
            className="md:hidden inline-flex items-center justify-center w-11 h-11 rounded-full transition-colors"
            style={{ 
              background: hasTransparentHero && !isScrolled ? 'rgba(255,255,255,0.1)' : 'rgba(31,42,32,0.06)', 
              color: textColor 
            }}
            aria-label={isOpen ? 'Tutup menu' : 'Buka menu'}
            aria-expanded={isOpen}
          >
            <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24" aria-hidden="true">
              {isOpen
                ? <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M6 18L18 6M6 6l12 12" />
                : <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M4 7h16M4 12h16M4 17h16" />}
            </svg>
          </button>
        </div>

        {/* Mobile nav — rounded rows */}
        {isOpen && (
          <nav className="md:hidden mt-3 p-2 rounded-2xl flex flex-col" style={{ background: '#ffffff' }} aria-label="Navigasi mobile">
            {navItems.map((nav) => (
              <Link
                key={nav.id}
                to={nav.path}
                onClick={() => setIsOpen(false)}
                className="flink px-4 rounded-xl text-base font-medium"
                style={{
                  background: isActive(nav.path) ? 'var(--sage-light)' : 'transparent',
                  color: isActive(nav.path) ? 'var(--forest)' : 'var(--color-text-primary)',
                }}
              >
                {nav.label}
              </Link>
            ))}
          </nav>
        )}
      </div>
    </header>
  );
}
