import { useEffect, useState } from 'react';

import { CartProvider } from '@/hooks/useCart';
import { ToastProvider, useToast } from '@/components/Toast';
import Navigation from '@/components/Navigation';
import CartDrawer from '@/components/CartDrawer';
import ProductModal from '@/components/ProductModal';
import LoginModal from '@/components/LoginModal';

import HeroSection from '@/sections/HeroSection';
import DailyDropsSection from '@/sections/DailyDropsSection';
import ShopVibeSection from '@/sections/ShopVibeSection';
import EditorialSection from '@/sections/EditorialSection';
import ArtPrintsSection from '@/sections/ArtPrintsSection';
import MagRackSection from '@/sections/MagRackSection';
import CommunitySection from '@/sections/CommunitySection';
import MembershipSection from '@/sections/MembershipSection';
import FooterSection from '@/sections/FooterSection';

import type { Product } from '@/types';
import './App.css';

function AppContent() {
  const [theme, setTheme] = useState<'dark' | 'light'>(() => {
    if (typeof window === 'undefined') return 'dark';

    try {
      return window.localStorage.getItem('mummysTheme') === 'light' ? 'light' : 'dark';
    } catch {
      return 'dark';
    }
  });
  const [userName, setUserName] = useState(() => {
    if (typeof window === 'undefined') return '';

    try {
      return window.localStorage.getItem('mummyUser') ?? '';
    } catch {
      return '';
    }
  });
  const [selectedProduct, setSelectedProduct] = useState<Product | null>(null);
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [isLoginOpen, setIsLoginOpen] = useState(false);
  const { showToast } = useToast();
  const isLoggedIn = userName.length > 0;

  useEffect(() => {
    document.documentElement.classList.toggle('dark', theme === 'dark');

    try {
      window.localStorage.setItem('mummysTheme', theme);
    } catch {
      // Ignore storage failures in restricted browser contexts.
    }
  }, [theme]);

  const handleProductClick = (product: Product) => {
    setSelectedProduct(product);
    setIsModalOpen(true);
  };

  const handleLogin = (name: string) => {
    const normalizedName = name.trim();
    setUserName(normalizedName);

    try {
      window.localStorage.setItem('mummyUser', normalizedName);
    } catch {
      // Ignore storage failures in restricted browser contexts.
    }

    showToast(`Welcome, ${normalizedName}!`, 'success');
  };

  const handleLogout = () => {
    setUserName('');

    try {
      window.localStorage.removeItem('mummyUser');
    } catch {
      // Ignore storage failures in restricted browser contexts.
    }

    showToast('Logged out successfully', 'info');
  };

  return (
    <div className="relative min-h-screen overflow-x-hidden bg-transparent text-[color:var(--text-primary)]">
      {/* Navigation */}
      <Navigation 
        onLoginClick={() => setIsLoginOpen(true)} 
        isLoggedIn={isLoggedIn}
        userName={userName}
        theme={theme}
        onToggleTheme={() => setTheme((currentTheme) => (currentTheme === 'dark' ? 'light' : 'dark'))}
      />

      {/* Cart Drawer */}
      <CartDrawer />

      {/* Product Modal */}
      <ProductModal
        key={selectedProduct?.id ?? 'product-modal'}
        product={selectedProduct}
        isOpen={isModalOpen}
        onClose={() => setIsModalOpen(false)}
      />

      {/* Login Modal */}
      <LoginModal
        key={isLoginOpen ? 'login-modal-open' : 'login-modal-closed'}
        isOpen={isLoginOpen}
        onClose={() => setIsLoginOpen(false)}
        onLogin={handleLogin}
      />

      {/* Main Content - Normal Scroll */}
      <main className="relative">
        <HeroSection onProductClick={handleProductClick} />
        <DailyDropsSection onProductClick={handleProductClick} />
        <ShopVibeSection onProductClick={handleProductClick} />
        <EditorialSection />
        <ArtPrintsSection onProductClick={handleProductClick} />
        <MagRackSection />
        <CommunitySection />
        <MembershipSection />
        <FooterSection />
      </main>

      {/* Logged In Indicator */}
      {isLoggedIn && (
        <div className="fixed bottom-6 right-6 z-40">
          <div className="panel-surface-strong flex items-center gap-3 px-4 py-3">
            <div className="h-2 w-2 animate-pulse rounded-full bg-[color:var(--accent-strong)]" />
            <span className="font-tech text-sm tracking-wide text-[color:var(--text-secondary)]">
              Welcome, {userName}
            </span>
            <button
              onClick={handleLogout}
              className="ml-2 text-xs text-[color:var(--text-muted)] hover:text-[#ff8f56]"
            >
              Logout
            </button>
          </div>
        </div>
      )}
    </div>
  );
}

function App() {
  return (
    <CartProvider>
      <ToastProvider>
        <AppContent />
      </ToastProvider>
    </CartProvider>
  );
}

export default App;
