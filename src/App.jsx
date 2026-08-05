import { BrowserRouter, Routes, Route } from 'react-router-dom';
import Navbar from './components/layout/Navbar';
import Footer from './components/layout/Footer';
import FallingBeads from './components/layout/FallingBeads';
import BackgroundPattern from './components/layout/BackgroundPattern';
import WhatsAppFloat from './components/layout/WhatsAppFloat';
import HomePage from './pages/HomePage';
import ShopPage from './pages/ShopPage';
import BestSellerPage from './pages/BestSellerPage';
import CustomPage from './pages/CustomPage';
import GalleryPage from './pages/GalleryPage';
import ReviewsPage from './pages/ReviewsPage';
import PackagingPage from './pages/PackagingPage';
import FAQPage from './pages/FAQPage';
import DashboardPage from './pages/DashboardPage';
import CartPage from './pages/CartPage';

export default function App() {
  return (
    <BrowserRouter>
      <div
        style={{
          fontFamily: 'var(--font-body)',
          background: 'var(--cr)',
          minHeight: '100vh',
          color: 'var(--tx)',
          cursor: `url('/cursor-pearl.svg') 12 12, auto`,
        }}
      >
        <BackgroundPattern />
        <FallingBeads />
        <Navbar />
        <main style={{ position: 'relative', zIndex: 1, animation: 'fadeUp .5s ease' }}>
          <Routes>
            <Route path="/" element={<HomePage />} />
            <Route path="/shop" element={<ShopPage />} />
            <Route path="/bestseller" element={<BestSellerPage />} />
            <Route path="/custom" element={<CustomPage />} />
            <Route path="/gallery" element={<GalleryPage />} />
            <Route path="/reviews" element={<ReviewsPage />} />
            <Route path="/packaging" element={<PackagingPage />} />
            <Route path="/faq" element={<FAQPage />} />
            <Route path="/dashboard" element={<DashboardPage />} />
            <Route path="/cart" element={<CartPage />} />
          </Routes>
        </main>
        <Footer />
        <WhatsAppFloat />
      </div>
    </BrowserRouter>
  );
}