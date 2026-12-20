import { useEffect } from 'react';
import { useLocation } from 'react-router-dom';
import { useVillageData } from '../../hooks/useVillageData';
import { Header } from './Header';
import { Footer } from './Footer';

export function MainLayout({ children }) {
  const { data: siteData } = useVillageData('site.json');
  const { data: contactData } = useVillageData('contact.json');
  const { pathname, hash } = useLocation();

  useEffect(() => {
    if (hash) {
      const target = document.getElementById(hash.slice(1));
      if (target) {
        target.scrollIntoView({ behavior: 'smooth' });
        return;
      }
    }
    window.scrollTo({ top: 0, left: 0, behavior: 'auto' });
  }, [pathname, hash]);

  return (
    <div className="min-h-screen flex flex-col">
      {/* Skip to content */}
      <a href="#top" className="skip-link">
        Langsung ke konten
      </a>

      <Header siteData={siteData} />

      <main id="top" className="flex-1 flex flex-col">
        {children}
      </main>

      <Footer siteData={siteData} contactData={contactData} />
    </div>
  );
}
