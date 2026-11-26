import { useState } from 'react';
import { CartProvider } from './context/CartContext';
import Navbar from './components/Navbar';
import Hero from './components/Hero';
import ProductCollection from './components/ProductCollection';
import ProductDetailsPage from './components/ProductDetailsPage';
import CartDrawer from './components/CartDrawer';
import CheckoutPage from './components/CheckoutPage';
import OrderSuccessPage from './components/OrderSuccessPage';
import {
  HighlightsSection,
  SpecialOffersSection,
  WhyShopWithUsSection,
  ReviewsAndFaqSection,
  ContactAndFooter,
} from './components/StoreSections';

export default function App() {
  const [view, setView] = useState('home'); // 'home' | 'pdp' | 'checkout' | 'success'
  const [selectedProductId, setSelectedProductId] = useState('iphone-17-pro-max');
  const [searchQuery, setSearchQuery] = useState('');
  const [completedOrder, setCompletedOrder] = useState(null);

  const navigateHome = (hashTarget) => {
    setView('home');
    if (hashTarget) {
      setTimeout(() => {
        const el = document.querySelector(hashTarget);
        if (el) el.scrollIntoView({ behavior: 'smooth' });
      }, 60);
    } else {
      window.scrollTo({ top: 0, behavior: 'smooth' });
    }
  };

  const openProductDetails = (productId) => {
    setSelectedProductId(productId);
    setView('pdp');
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const openCheckout = () => {
    setView('checkout');
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const handleOrderSuccess = (order) => {
    setCompletedOrder(order);
    setView('success');
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  return (
    <CartProvider>
      <div className="page-enter">
        <Navbar
          onNavigateHome={navigateHome}
          searchQuery={searchQuery}
          onSearchQuery={setSearchQuery}
        />

        <main>
          {view === 'home' && (
            <>
              <Hero onShopNow={() => navigateHome('#iphone')} />
              <ProductCollection
                searchQuery={searchQuery}
                onClearSearch={() => setSearchQuery('')}
                onViewDetails={openProductDetails}
                onBuyNow={openCheckout}
              />
              <HighlightsSection onViewDetails={openProductDetails} />
              <SpecialOffersSection />
              <WhyShopWithUsSection />
              <ReviewsAndFaqSection />
              <ContactAndFooter />
            </>
          )}

          {view === 'pdp' && (
            <ProductDetailsPage
              productId={selectedProductId}
              onBack={() => navigateHome('#iphone')}
              onBuyNow={openCheckout}
            />
          )}

          {view === 'checkout' && (
            <CheckoutPage
              onBack={() => navigateHome('#iphone')}
              onOrderSuccess={handleOrderSuccess}
            />
          )}

          {view === 'success' && (
            <OrderSuccessPage
              order={completedOrder}
              onContinueShopping={() => navigateHome('#home')}
            />
          )}
        </main>

        <CartDrawer
          onCheckout={openCheckout}
          onExplore={() => navigateHome('#iphone')}
        />
      </div>
    </CartProvider>
  );
}
