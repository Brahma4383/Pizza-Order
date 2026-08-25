import { useEffect } from 'react';
import { Route, Routes, useLocation } from 'react-router-dom';

import { Footer } from './components/Footer.jsx';
import { Navbar } from './components/Navbar.jsx';
import { BuildPizza } from './pages/BuildPizza.jsx';
import { Cart } from './pages/Cart.jsx';
import { Checkout } from './pages/Checkout.jsx';
import { Home } from './pages/Home.jsx';
import { MyOrders } from './pages/MyOrders.jsx';
import { NotFound } from './pages/NotFound.jsx';
import { OrderConfirmed } from './pages/OrderConfirmed.jsx';
import { OrderPizza } from './pages/OrderPizza.jsx';

// react-router keeps the scroll position between routes, which feels broken
function ScrollToTop() {
  const { pathname } = useLocation();

  useEffect(() => {
    window.scrollTo({ top: 0, behavior: 'instant' in window ? 'instant' : 'auto' });
  }, [pathname]);

  return null;
}

export default function App() {
  return (
    <div className="app-shell">
      <a className="skip-link" href="#main-content">
        Skip to content
      </a>
      <ScrollToTop />
      <Navbar />

      <main id="main-content" className="app-main">
        <Routes>
          <Route path="/" element={<Home />} />
          <Route path="/order" element={<OrderPizza />} />
          <Route path="/build-pizza" element={<BuildPizza />} />
          <Route path="/my-orders" element={<MyOrders />} />
          <Route path="/cart" element={<Cart />} />
          <Route path="/checkout" element={<Checkout />} />
          <Route path="/order-confirmed" element={<OrderConfirmed />} />
          <Route path="*" element={<NotFound />} />
        </Routes>
      </main>

      <Footer />
    </div>
  );
}
