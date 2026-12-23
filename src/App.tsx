import { useEffect } from 'react';
import { BrowserRouter, Route, Routes, useLocation } from 'react-router-dom';
import { StoreProvider } from './context/StoreContext';
import { Navbar } from './components/Navbar';
import { Footer } from './components/Footer';
import { CartDrawer } from './components/CartDrawer';
import { WishlistDrawer } from './components/WishlistDrawer';
import { SearchOverlay } from './components/SearchOverlay';
import { ProfileDrawer } from './components/ProfileDrawer';
import { QuickViewModal } from './components/QuickViewModal';
import { ToastBanner } from './components/ToastBanner';
import { HomePage } from './pages/HomePage';
import { ShopPage } from './pages/ShopPage';
import { CollectionsPage } from './pages/CollectionsPage';
import { AboutPage } from './pages/AboutPage';
import { ContactPage } from './pages/ContactPage';
import { ProductDetailPage } from './pages/ProductDetailPage';

function ScrollToTop() {
  const { pathname, hash } = useLocation();
  useEffect(() => {
    if (!hash) {
      window.scrollTo({ top: 0, behavior: 'auto' });
    }
  }, [pathname, hash]);
  return null;
}

export default function App() {
  return (
    <BrowserRouter>
      <StoreProvider>
        <ScrollToTop />
        <div className="min-h-screen flex flex-col bg-[#FBF9F5] text-[#1C1917]">
          <Navbar />

          <div className="flex-1">
            <Routes>
              <Route path="/" element={<HomePage />} />
              <Route
                path="/new-arrivals"
                element={
                  <ShopPage
                    presetCollection="new-arrivals"
                    title="New Arrivals"
                    subtitle="Freshly introduced pieces tailored in natural silks, Chanderi cotton, and washed linen."
                  />
                }
              />
              <Route
                path="/western-wear"
                element={
                  <ShopPage
                    presetCategory="western-wear"
                    title="Western Wear"
                    subtitle="Architectural blazers, waistcoats, fluid silk blouses, and modern wide-leg tailoring."
                  />
                }
              />
              <Route
                path="/ethnic-wear"
                element={
                  <ShopPage
                    presetCategory="ethnic-wear"
                    title="Ethnic Wear"
                    subtitle="Handwoven Banarasi sarees, embroidered Chanderi kurtis, and festive organza ensembles."
                  />
                }
              />
              <Route
                path="/dresses"
                element={
                  <ShopPage
                    presetCategory="dresses"
                    title="Dresses"
                    subtitle="Luminous bias-cut satin midis and effortless evening silhouettes."
                  />
                }
              />
              <Route path="/shop" element={<ShopPage />} />
              <Route path="/shop/:categorySlug" element={<ShopPage />} />
              <Route path="/collections" element={<CollectionsPage />} />
              <Route path="/about" element={<AboutPage />} />
              <Route path="/contact" element={<ContactPage />} />
              <Route path="/product/:id" element={<ProductDetailPage />} />
              <Route path="*" element={<HomePage />} />
            </Routes>
          </div>

          <Footer />
        </div>

        {/* Global Interactive Drawers & Overlays */}
        <CartDrawer />
        <WishlistDrawer />
        <SearchOverlay />
        <ProfileDrawer />
        <QuickViewModal />
        <ToastBanner />
      </StoreProvider>
    </BrowserRouter>
  );
}
