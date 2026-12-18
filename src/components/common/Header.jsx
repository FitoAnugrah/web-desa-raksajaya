import { useState } from 'react';
import { Link, useLocation } from 'react-router-dom';

export function Header({ siteData }) {
  const [isOpen, setIsOpen] = useState(false);
  const location = useLocation();
  const isActive = (path) => location.pathname === path;
  const navItems = siteData?.navigation?.filter(n => n.enabled) || [];

  return (
    <header className="sticky top-0 z-50 py-3" style={{ background: 'rgba(246,244,238,0.92)', backdropFilter: 'blur(8px)', borderBottom: '1px solid rgba(31,42,32,0.08)' }}>
      <div className="wrap">
        <div className="flex items-center justify-between">
          {/* Brand */}
          <Link
            to="/"
            className="inline-flex items-center gap-3 min-h-[44px]"
            aria-label="Beranda Desa Raksajaya"
          >
            <span className="w-10 h-10 rounded-full flex items-center justify-center font-display text-lg shrink-0" style={{ background: '#16a34a', color: '#ffffff' }}>
              R
            </span>
            <span className="leading-tight">
              <span className="block font-display text-xl" style={{ color: '#1f2a20' }}>Raksajaya</span>
              <span className="block text-[11px] tracking-wide" style={{ color: '#5f6b60' }}>Sodonghilir · Tasikmalaya</span>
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
                  background: isActive(nav.path) ? '#dcfce7' : 'transparent',
                  color: isActive(nav.path) ? '#14532d' : '#37423a',
                }}
                onMouseEnter={(e) => { if (!isActive(nav.path)) e.currentTarget.style.background = 'rgba(31,42,32,0.06)'; }}
                onMouseLeave={(e) => { if (!isActive(nav.path)) e.currentTarget.style.background = 'transparent'; }}
              >
                {nav.label}
              </Link>
            ))}
          </nav>

          {/* Mobile button */}
          <button
            onClick={() => setIsOpen(!isOpen)}
            className="md:hidden inline-flex items-center justify-center w-11 h-11 rounded-full"
            style={{ background: 'rgba(31,42,32,0.06)', color: '#1f2a20' }}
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
                  background: isActive(nav.path) ? '#dcfce7' : 'transparent',
                  color: isActive(nav.path) ? '#14532d' : '#37423a',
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
