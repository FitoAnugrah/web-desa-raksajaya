import { useVillageData } from '../../hooks/useVillageData';
import { Header } from './Header';
import { Footer } from './Footer';

export function MainLayout({ children }) {
  const { data: siteData } = useVillageData('site.json');
  const { data: contactData } = useVillageData('contact.json');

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
