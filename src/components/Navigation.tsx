import { useState, useEffect } from 'react';
import { Menu, X, ShoppingBag, User, Search } from 'lucide-react';
import { useCart } from '@/hooks/useCart';
import { useToast } from '@/components/Toast';

interface NavigationProps {
  onLoginClick: () => void;
  isLoggedIn: boolean;
  userName: string;
}

export default function Navigation({ onLoginClick, isLoggedIn, userName }: NavigationProps) {
  const [isMenuOpen, setIsMenuOpen] = useState(false);
  const [isScrolled, setIsScrolled] = useState(false);
  const { totalItems, setIsCartOpen } = useCart();
  const { showToast } = useToast();

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 50);
    };
    window.addEventListener('scroll', handleScroll, { passive: true });
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  useEffect(() => {
    if (!isMenuOpen) {
      return;
    }

    const previousOverflow = document.body.style.overflow;
    document.body.style.overflow = 'hidden';

    const handleKeyDown = (event: KeyboardEvent) => {
      if (event.key === 'Escape') {
        setIsMenuOpen(false);
      }
    };

    window.addEventListener('keydown', handleKeyDown);

    return () => {
      document.body.style.overflow = previousOverflow;
      window.removeEventListener('keydown', handleKeyDown);
    };
  }, [isMenuOpen]);

  const scrollToSection = (id: string) => {
    const element = document.getElementById(id);
    if (element) {
      element.scrollIntoView({ behavior: 'smooth' });
    }
    setIsMenuOpen(false);
  };

  const navLinks = [
    { label: 'Shop', id: 'shop-vibe' },
    { label: 'Drops', id: 'daily-drops' },
    { label: 'Editorial', id: 'editorial' },
    { label: 'Art', id: 'art-prints' },
    { label: 'Community', id: 'community' },
  ];

  return (
    <>
      {/* Fixed Navigation */}
      <nav 
        className={`fixed top-0 left-0 right-0 z-50 transition-all duration-500 ${
          isScrolled 
            ? 'bg-white/90 backdrop-blur-xl border-b border-neutral-100 shadow-sm' 
            : 'bg-transparent'
        }`}
      >
        <div className="max-w-7xl mx-auto px-6 lg:px-8">
          <div className="flex items-center justify-between h-16 lg:h-20">
            {/* Logo */}
            <button 
              onClick={() => scrollToSection('hero')}
              className="flex items-center gap-1 group"
            >
              <span className="logo-text text-xl lg:text-2xl text-neutral-900 group-hover:text-emerald-600 transition-colors">
                mummy&apos;s
              </span>
              <span className="logo-text text-xl lg:text-2xl text-emerald-500">
                boys
              </span>
            </button>

            {/* Desktop Nav Links */}
            <div className="hidden lg:flex items-center gap-1">
              {navLinks.map((link) => (
                <button
                  key={link.id}
                  onClick={() => scrollToSection(link.id)}
                  className="px-4 py-2 font-tech text-sm tracking-wider text-neutral-600 hover:text-neutral-900 rounded-lg hover:bg-neutral-50 transition-all uppercase"
                >
                  {link.label}
                </button>
              ))}
            </div>

            {/* Right Side */}
            <div className="flex items-center gap-1">
              {/* Search */}
              <button 
                onClick={() => {
                  document.getElementById('shop-vibe')?.scrollIntoView({ behavior: 'smooth' });
                  showToast('Search is curated here. Use the category rail to move fast.', 'info');
                }}
                className="hidden sm:flex p-2.5 text-neutral-500 hover:text-neutral-900 hover:bg-neutral-100 rounded-xl transition-all"
              >
                <Search className="w-5 h-5" />
              </button>

              {/* Login */}
              <button
                onClick={() => {
                  if (isLoggedIn) {
                    showToast(`Signed in as ${userName}. Logout stays in the status chip.`, 'info');
                    return;
                  }

                  onLoginClick();
                }}
                className={`hidden sm:flex items-center gap-2 px-4 py-2.5 rounded-xl transition-all ${
                  isLoggedIn 
                    ? 'bg-emerald-50 text-emerald-700' 
                    : 'text-neutral-600 hover:text-neutral-900 hover:bg-neutral-100'
                }`}
              >
                <User className="w-5 h-5" />
                <span className="font-tech text-sm tracking-wider">
                  {isLoggedIn ? userName : 'Sign in'}
                </span>
              </button>

              {/* Cart */}
              <button
                onClick={() => setIsCartOpen(true)}
                className="relative flex items-center gap-2 px-4 py-2.5 text-neutral-600 hover:text-neutral-900 hover:bg-neutral-100 rounded-xl transition-all"
              >
                <ShoppingBag className="w-5 h-5" />
                <span className="hidden sm:inline font-tech text-sm tracking-wider">Cart</span>
                {totalItems > 0 && (
                  <span className="absolute -top-0.5 -right-0.5 sm:top-1 sm:right-1 min-w-[18px] h-[18px] px-1 bg-emerald-500 text-white text-xs font-bold rounded-full flex items-center justify-center font-tech">
                    {totalItems}
                  </span>
                )}
              </button>

              {/* Mobile Menu */}
              <button
                onClick={() => setIsMenuOpen(true)}
                aria-expanded={isMenuOpen}
                aria-controls="mobile-menu-panel"
                aria-label="Open site menu"
                className="lg:hidden p-2.5 text-neutral-600 hover:text-neutral-900 hover:bg-neutral-100 rounded-xl transition-all"
              >
                <Menu className="w-5 h-5" />
              </button>
            </div>
          </div>
        </div>
      </nav>

      {/* Mobile Menu */}
      <div
        className={`fixed inset-0 z-[100] transition-all duration-300 ${
          isMenuOpen ? 'visible' : 'invisible'
        }`}
      >
        {/* Backdrop */}
        <div 
          className={`absolute inset-0 bg-black/20 backdrop-blur-sm transition-opacity ${
            isMenuOpen ? 'opacity-100' : 'opacity-0'
          }`}
          onClick={() => setIsMenuOpen(false)}
        />

        {/* Menu Panel */}
        <div
          id="mobile-menu-panel"
          role="dialog"
          aria-modal="true"
          aria-label="Site menu"
          className={`absolute right-0 top-0 bottom-0 w-full max-w-sm bg-white shadow-2xl transition-transform duration-500 ${
            isMenuOpen ? 'translate-x-0' : 'translate-x-full'
          }`}
          style={{ transitionTimingFunction: 'cubic-bezier(0.16, 1, 0.3, 1)' }}
        >
          <div className="flex flex-col h-full">
            {/* Header */}
            <div className="flex items-center justify-between p-6 border-b border-neutral-100">
              <span className="logo-text text-lg">
                mummy&apos;s<span className="text-emerald-500">boys</span>
              </span>
              <button
                onClick={() => setIsMenuOpen(false)}
                className="p-2 text-neutral-400 hover:text-neutral-900 hover:bg-neutral-100 rounded-lg transition-all"
              >
                <X className="w-5 h-5" />
              </button>
            </div>

            {/* Links */}
            <div className="flex-1 overflow-auto py-4">
              <div className="px-4 space-y-1">
                {navLinks.map((link) => (
                  <button
                    key={link.id}
                    onClick={() => scrollToSection(link.id)}
                    className="w-full flex items-center justify-between px-4 py-3.5 text-left text-neutral-700 hover:text-neutral-900 hover:bg-neutral-50 rounded-xl transition-all font-tech tracking-wider uppercase"
                  >
                    <span>{link.label}</span>
                    <span className="text-emerald-500">→</span>
                  </button>
                ))}
              </div>

              <div className="mt-6 px-6">
                <div className="h-px bg-neutral-100" />
              </div>

              <div className="px-4 mt-4 space-y-1">
                <button
                  onClick={() => {
                    setIsMenuOpen(false);

                    if (isLoggedIn) {
                      showToast(`Signed in as ${userName}. Logout stays in the status chip.`, 'info');
                      return;
                    }

                    onLoginClick();
                  }}
                  className="w-full flex items-center gap-3 px-4 py-3.5 text-neutral-700 hover:text-neutral-900 hover:bg-neutral-50 rounded-xl transition-all font-tech tracking-wider"
                >
                  <User className="w-5 h-5" />
                  <span>{isLoggedIn ? 'My Account' : 'Sign in'}</span>
                </button>
                <button
                  onClick={() => {
                    setIsMenuOpen(false);
                    setIsCartOpen(true);
                  }}
                  className="w-full flex items-center gap-3 px-4 py-3.5 text-neutral-700 hover:text-neutral-900 hover:bg-neutral-50 rounded-xl transition-all font-tech tracking-wider"
                >
                  <ShoppingBag className="w-5 h-5" />
                  <span>Cart{totalItems > 0 ? ` (${totalItems})` : ''}</span>
                </button>
              </div>
            </div>

            {/* Footer */}
            <div className="p-6 border-t border-neutral-100 bg-neutral-50/50">
              <p className="label-tech text-neutral-400 text-center">
                © 2026 mummy&apos;s boys
              </p>
            </div>
          </div>
        </div>
      </div>
    </>
  );
}
