import { Suspense, lazy } from 'react';
import { BrowserRouter, Routes, Route } from 'react-router-dom';
import { Navbar } from '@/components/Navbar';
import { Footer } from '@/components/Footer';
import { CartDrawer } from '@/components/CartDrawer';
import { ScrollToTop } from '@/components/ScrollToTop';

const Home = lazy(() => import('@/pages/Home').then(module => ({ default: module.Home })));
const Collection = lazy(() => import('@/pages/Collection').then(module => ({ default: module.Collection })));
const ProductDetails = lazy(() => import('@/pages/ProductDetails').then(module => ({ default: module.ProductDetails })));
const Checkout = lazy(() => import('@/pages/Checkout').then(module => ({ default: module.Checkout })));
const OrderConfirmation = lazy(() => import('@/pages/OrderConfirmation').then(module => ({ default: module.OrderConfirmation })));

const LoadingFallback = () => (
  <div style={{ height: '100vh', display: 'flex', alignItems: 'center', justifyContent: 'center', backgroundColor: '#0d0d0d', color: '#fff' }}>
    <div style={{ fontFamily: '"Space Grotesk", sans-serif', fontWeight: 'bold', letterSpacing: '0.1em' }}>CARREGANDO...</div>
  </div>
);

export default function App() {
  return (
    <BrowserRouter>
      <ScrollToTop />
      <Navbar />
      <CartDrawer />
      <Suspense fallback={<LoadingFallback />}>
        <Routes>
          <Route path="/" element={<Home />} />
          <Route path="/collection" element={<Collection />} />
          <Route path="/product/:id" element={<ProductDetails />} />
          <Route path="/checkout" element={<Checkout />} />
          <Route path="/order-confirmation" element={<OrderConfirmation />} />
        </Routes>
      </Suspense>
      <Footer />
    </BrowserRouter>
  );
}