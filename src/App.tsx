import { useEffect } from 'react';
import { BrowserRouter, Navigate, Route, Routes, useLocation } from 'react-router-dom';
import { ShowcaseProvider, useShowcase } from './context/ShowcaseContext';
import { UnifiedDock } from './components/UnifiedDock';
import { SupermarketHome } from './pages/supermarket/SupermarketHome';
import { SupermarketAbout } from './pages/supermarket/SupermarketAbout';
import { SupermarketExperience } from './pages/supermarket/SupermarketExperience';
import { SupermarketGallery } from './pages/supermarket/SupermarketGallery';
import { SupermarketStores } from './pages/supermarket/SupermarketStores';
import { SupermarketPrivacy } from './pages/supermarket/SupermarketPrivacy';
import { ChitFundsHome } from './pages/chitfunds/ChitFundsHome';
import { ChitFundsAbout } from './pages/chitfunds/ChitFundsAbout';
import { ChitFundsHowItWorks } from './pages/chitfunds/ChitFundsHowItWorks';
import { ChitFundsOffice } from './pages/chitfunds/ChitFundsOffice';
import { ChitFundsBranches } from './pages/chitfunds/ChitFundsBranches';
import { ChitFundsDisclosures } from './pages/chitfunds/ChitFundsDisclosures';

function RouteScrollManager() {
  const { pathname, hash } = useLocation();

  useEffect(() => {
    if (hash) {
      const targetId = hash.slice(1);
      const el = document.getElementById(targetId);
      if (el) {
        el.scrollIntoView({ behavior: 'smooth' });
        return;
      }
    }
    window.scrollTo({ top: 0, behavior: 'auto' });
  }, [pathname, hash]);

  return null;
}

function ShowcaseViewport() {
  const { activeBusiness, previousBusiness, revealKey, isRevealing } = useShowcase();

  const backdropColor =
    previousBusiness === 'chit-funds'
      ? '#132C46'
      : previousBusiness === 'supermarket'
        ? '#14583F'
        : activeBusiness === 'chit-funds'
          ? '#132C46'
          : '#FFFAEF';

  return (
    <div
      className="showcase-viewport"
      style={{ backgroundColor: backdropColor }}
    >
      <div
        key={revealKey}
        className={`showcase-shell ${isRevealing ? 'showcase-shell--reveal' : ''}`}
      >
        <Routes>
          <Route path="/" element={<SupermarketHome />} />
          <Route path="/supermarket" element={<SupermarketHome />} />
          <Route path="/supermarket/about" element={<SupermarketAbout />} />
          <Route path="/supermarket/experience" element={<SupermarketExperience />} />
          <Route path="/supermarket/gallery" element={<SupermarketGallery />} />
          <Route path="/supermarket/stores" element={<SupermarketStores />} />
          <Route path="/supermarket/privacy" element={<SupermarketPrivacy />} />

          <Route path="/chit-funds" element={<ChitFundsHome />} />
          <Route path="/chit-funds/about" element={<ChitFundsAbout />} />
          <Route path="/chit-funds/how-it-works" element={<ChitFundsHowItWorks />} />
          <Route path="/chit-funds/office" element={<ChitFundsOffice />} />
          <Route path="/chit-funds/branches" element={<ChitFundsBranches />} />
          <Route path="/chit-funds/disclosures" element={<ChitFundsDisclosures />} />

          <Route path="*" element={<Navigate to="/supermarket" replace />} />
        </Routes>
      </div>

      <UnifiedDock />
    </div>
  );
}

export default function App() {
  return (
    <BrowserRouter>
      <ShowcaseProvider>
        <RouteScrollManager />
        <ShowcaseViewport />
      </ShowcaseProvider>
    </BrowserRouter>
  );
}
