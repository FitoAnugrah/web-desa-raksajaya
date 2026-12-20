import { BrowserRouter, Routes, Route } from 'react-router-dom';
import { HelmetProvider } from 'react-helmet-async';
import { MainLayout } from './components/common/MainLayout';
import { HomePage } from './pages/HomePage';
import { ProfilePage } from './pages/ProfilePage';
import { GovernmentPage } from './pages/GovernmentPage';
import { DemographicsPage } from './pages/DemographicsPage';
import { FacilitiesPage } from './pages/FacilitiesPage';
import { PetaniArenPage } from './pages/PetaniArenPage';
import { UmkmPage } from './pages/UmkmPage';
import { ContactPage } from './pages/ContactPage';
import { NotFoundPage } from './pages/NotFoundPage';

export default function App() {
  return (
    <HelmetProvider>
      <BrowserRouter>
        <MainLayout>
          <Routes>
            <Route path="/" element={<HomePage />} />
            <Route path="/index.html" element={<HomePage />} />
            <Route path="/profil" element={<ProfilePage />} />
            <Route path="/pemerintahan" element={<GovernmentPage />} />
            <Route path="/demografi" element={<DemographicsPage />} />
            <Route path="/fasilitas" element={<FacilitiesPage />} />
            <Route path="/petani-aren" element={<PetaniArenPage />} />
            <Route path="/umkm" element={<UmkmPage />} />
            <Route path="/kontak" element={<ContactPage />} />
            <Route path="*" element={<NotFoundPage />} />
          </Routes>
        </MainLayout>
      </BrowserRouter>
    </HelmetProvider>
  );
}
