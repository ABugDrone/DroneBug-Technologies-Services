import { useState, useEffect } from 'react';
import { Routes, Route, useNavigate } from 'react-router-dom';
import { Toaster } from 'sonner';
import Navbar from './components/Navbar';
import ScrollToTop from './components/ScrollToTop';
import PartnersMarquee from './components/PartnersMarquee';
import SmedanTrustAndFooter from './components/SmedanTrustAndFooter';
import PaymentModal from './components/PaymentModal';
import Home from './pages/Home';
import Products from './pages/Products';
import Dirms from './pages/Dirms';
import Dsms from './pages/Dsms';
import MyPettyTrading from './pages/MyPettyTrading';
import PrivacyPolicy from './pages/PrivacyPolicy';
import Partners from './pages/Partners';
import Documentation from './pages/Documentation';
import ContentPage from './pages/ContentPage';
import { CONTENT_PAGES } from './data/siteContent';
import type { PricingTier } from './types';

function App() {
  const [darkMode, setDarkMode] = useState(false);
  const [showSMEDAN, setShowSMEDAN] = useState(false);
  const [selectedTier, setSelectedTier] = useState<PricingTier | null>(null);
  const navigate = useNavigate();

  useEffect(() => {
    if (darkMode) {
      document.documentElement.classList.add('dark');
    } else {
      document.documentElement.classList.remove('dark');
    }
  }, [darkMode]);

  const openPricing = () => navigate('/#pricing');

  return (
    <div className="min-h-screen bg-zinc-50 dark:bg-slate-950 text-zinc-900 dark:text-zinc-100 transition-colors duration-300">
      <Toaster position="top-center" richColors />
      <ScrollToTop />

      {/* SMEDAN Modal */}
      {showSMEDAN && (
        <div className="fixed inset-0 z-[100] flex items-center justify-center p-4">
          <div
            className="absolute inset-0 bg-black/40 backdrop-blur-sm"
            onClick={() => setShowSMEDAN(false)}
          />
          <div className="relative w-full max-w-2xl backdrop-blur-xl bg-white/90 dark:bg-slate-900/90 border border-white/30 dark:border-white/10 rounded-2xl shadow-2xl overflow-hidden">
            <div className="flex items-center justify-between p-5 border-b border-zinc-200 dark:border-zinc-800">
              <h3 className="text-lg font-bold text-zinc-900 dark:text-white">SMEDAN Certificate</h3>
              <button
                onClick={() => setShowSMEDAN(false)}
                className="p-2 rounded-full hover:bg-zinc-100 dark:hover:bg-zinc-800 transition-colors"
              >
                <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                  <line x1="18" y1="6" x2="6" y2="18" />
                  <line x1="6" y1="6" x2="18" y2="18" />
                </svg>
              </button>
            </div>
            <iframe
              src="https://storage.googleapis.com/dala-prod-public-storage/attachments/0c4da263-4d37-4170-af3f-87521929e9a2/1787687601669_DroneBug_SMEDAN_CERTIFICATE.pdf"
              className="w-full h-[60vh]"
              title="SMEDAN Certificate"
            />
          </div>
        </div>
      )}

      <Navbar
        onOpenSMEDAN={() => setShowSMEDAN(true)}
        onOpenPricing={openPricing}
        darkMode={darkMode}
        toggleDark={() => setDarkMode(!darkMode)}
      />

      <main>
        <Routes>
          <Route path="/" element={<Home onOpenPayment={openPricing} onOpenBooking={setSelectedTier} />} />
          <Route path="/products" element={<Products />} />
          <Route path="/products/dirms" element={<Dirms />} />
          <Route path="/products/dsms" element={<Dsms />} />
          <Route path="/products/mypettytrading" element={<MyPettyTrading />} />
          <Route path="/privacy-policy" element={<PrivacyPolicy />} />
          <Route path="/partners" element={<Partners />} />
          <Route path="/documentation" element={<Documentation />} />
          {CONTENT_PAGES.map((page) => (
            <Route key={page.route} path={page.route} element={<ContentPage page={page} />} />
          ))}
          <Route path="*" element={<Home onOpenPayment={openPricing} onOpenBooking={setSelectedTier} />} />
        </Routes>
        <PartnersMarquee />
        <SmedanTrustAndFooter onOpenSMEDAN={() => setShowSMEDAN(true)} />
      </main>

      {selectedTier && <PaymentModal tier={selectedTier} onClose={() => setSelectedTier(null)} />}
    </div>
  );
}

export default App;
