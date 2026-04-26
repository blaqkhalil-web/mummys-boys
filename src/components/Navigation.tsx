import { useState, useEffect } from 'react';
import { Menu, X, ShoppingBag, User, Search, MoonStar, SunMedium } from 'lucide-react';
import { useCart } from '@/hooks/useCart';
import { useToast } from '@/components/Toast';

interface NavigationProps {
  onLoginClick: () => void;
  isLoggedIn: boolean;
  userName: string;
  theme: 'dark' | 'light';
  onToggleTheme: () => void;
}

export default function Navigation({
  onLoginClick,
  isLoggedIn,
  userName,
  theme,
  onToggleTheme,
}: NavigationProps) {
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
      <nav
        className={`fixed left-0 right-0 top-0 z-50 transition-all duration-500 ${
          isScrolled ? 'border-b shadow-sm' : 'bg-transparent'
        }`}
        style={isScrolled ? { background: 'var(--panel)', borderColor: 'var(--line)' } : undefined}
      >
        <div className="mx-auto max-w-7xl px-6 lg:px-8">
          <div className="flex h-16 items-center justify-between lg:h-20">
            <button onClick={() => scrollToSection('hero')} className="flex items-center gap-1 group">
              <span className="logo-text text-xl text-[color:var(--text-primary)] transition-colors group-hover:text-[color:var(--accent-strong)] lg:text-2xl">
                mummy&apos;s
              </span>
              <span className="logo-text text-xl text-[color:var(--accent-strong)] lg:text-2xl">boys</span>
            </button>

            <div className="hidden items-center gap-1 lg:flex">
              {navLinks.map((link) => (
                <button
                  key={link.id}
                  onClick={() => scrollToSection(link.id)}
                  className="rounded-lg px-4 py-2 font-tech text-sm uppercase tracking-wider text-[color:var(--text-secondary)] transition-all hover:bg-white/5 hover:text-[color:var(--text-primary)]"
                >
                  {link.label}
                </button>
              ))}
            </div>

            <div className="flex items-center gap-1">
              <button
                onClick={onToggleTheme}
                aria-label={theme === 'dark' ? 'Switch to light mode' : 'Switch to dark mode'}
                className="theme-toggle hidden sm:inline-flex"
              >
                <span
                  className="theme-toggle-thumb"
                  style={{ left: theme === 'dark' ? 'calc(100% - 3rem)' : '0.25rem' }}
                />
                <span className="relative z-10 flex w-full items-center justify-between px-2 text-[color:var(--text-secondary)]">
                  <SunMedium className="h-4 w-4" />
                  <MoonStar className="h-4 w-4" />
                </span>
              </button>

              <button
                onClick={() => {
                  document.getElementById('shop-vibe')?.scrollIntoView({ behavior: 'smooth' });
                  showToast('Search is curated here. Use the category rail to move fast.', 'info');
                }}
                className="hidden rounded-xl p-2.5 text-[color:var(--text-muted)] transition-all hover:bg-white/5 hover:text-[color:var(--text-primary)] sm:flex"
              >
                <Search className="h-5 w-5" />
              </button>

              <button
                onClick={() => {
                  if (isLoggedIn) {
                    showToast(`Signed in as ${userName}. Logout stays in the status chip.`, 'info');
                    return;
                  }

                  onLoginClick();
                }}
                className={`hidden items-center gap-2 rounded-xl px-4 py-2.5 transition-all sm:flex ${
                  isLoggedIn
                    ? 'bg-[color:var(--accent-wash)] text-[color:var(--accent)]'
                    : 'text-[color:var(--text-secondary)] hover:bg-white/5 hover:text-[color:var(--text-primary)]'
                }`}
              >
                <User className="h-5 w-5" />
                <span className="font-tech text-sm tracking-wider">{isLoggedIn ? userName : 'Sign in'}</span>
              </button>

              <button
                onClick={() => setIsCartOpen(true)}
                className="relative flex items-center gap-2 rounded-xl px-4 py-2.5 text-[color:var(--text-secondary)] transition-all hover:bg-white/5 hover:text-[color:var(--text-primary)]"
              >
                <ShoppingBag className="h-5 w-5" />
                <span className="hidden font-tech text-sm tracking-wider sm:inline">Cart</span>
                {totalItems > 0 && (
                  <span className="absolute -right-0.5 -top-0.5 flex h-[18px] min-w-[18px] items-center justify-center rounded-full bg-[color:var(--accent-strong)] px-1 font-tech text-xs font-bold text-[color:var(--accent-ink)] sm:right-1 sm:top-1">
                    {totalItems}
                  </span>
                )}
              </button>

              <button
                onClick={() => setIsMenuOpen(true)}
                aria-expanded={isMenuOpen}
                aria-controls="mobile-menu-panel"
                aria-label="Open site menu"
                className="rounded-xl p-2.5 text-[color:var(--text-secondary)] transition-all hover:bg-white/5 hover:text-[color:var(--text-primary)] lg:hidden"
              >
                <Menu className="h-5 w-5" />
              </button>
            </div>
          </div>
        </div>
      </nav>

      <div className={`fixed inset-0 z-[100] transition-all duration-300 ${isMenuOpen ? 'visible' : 'invisible'}`}>
        <div
          className={`absolute inset-0 bg-black/50 backdrop-blur-sm transition-opacity ${
            isMenuOpen ? 'opacity-100' : 'opacity-0'
          }`}
          onClick={() => setIsMenuOpen(false)}
        />

        <div
          id="mobile-menu-panel"
          role="dialog"
          aria-modal="true"
          aria-label="Site menu"
          className={`absolute bottom-0 right-0 top-0 w-full max-w-sm transition-transform duration-500 ${
            isMenuOpen ? 'translate-x-0' : 'translate-x-full'
          }`}
          style={{
            background: 'var(--panel-strong)',
            boxShadow: '0 24px 64px rgba(0,0,0,0.34)',
            transitionTimingFunction: 'cubic-bezier(0.16, 1, 0.3, 1)',
          }}
        >
          <div className="flex h-full flex-col">
            <div className="flex items-center justify-between border-b p-6" style={{ borderColor: 'var(--line)' }}>
              <span className="logo-text text-lg">
                mummy&apos;s<span className="text-[color:var(--accent-strong)]">boys</span>
              </span>
              <button
                onClick={() => setIsMenuOpen(false)}
                className="rounded-lg p-2 text-[color:var(--text-muted)] transition-all hover:bg-white/5 hover:text-[color:var(--text-primary)]"
              >
                <X className="h-5 w-5" />
              </button>
            </div>

            <div className="flex-1 overflow-auto py-4">
              <div className="px-4 pb-4">
                <button
                  onClick={onToggleTheme}
                  className="theme-toggle w-full"
                  aria-label={theme === 'dark' ? 'Switch to light mode' : 'Switch to dark mode'}
                >
                  <span
                    className="theme-toggle-thumb"
                    style={{ left: theme === 'dark' ? 'calc(100% - 3rem)' : '0.25rem' }}
                  />
                  <span className="relative z-10 flex w-full items-center justify-between px-3 font-tech text-sm uppercase tracking-[0.2em] text-[color:var(--text-secondary)]">
                    <span>Light</span>
                    <span>Dark</span>
                  </span>
                </button>
              </div>

              <div className="space-y-1 px-4">
                {navLinks.map((link) => (
                  <button
                    key={link.id}
                    onClick={() => scrollToSection(link.id)}
                    className="flex w-full items-center justify-between rounded-xl px-4 py-3.5 text-left font-tech uppercase tracking-wider text-[color:var(--text-secondary)] transition-all hover:bg-white/5 hover:text-[color:var(--text-primary)]"
                  >
                    <span>{link.label}</span>
                    <span className="text-[color:var(--accent-strong)]">&rarr;</span>
                  </button>
                ))}
              </div>

              <div className="mt-6 px-6">
                <div className="h-px" style={{ background: 'var(--line)' }} />
              </div>

              <div className="mt-4 space-y-1 px-4">
                <button
                  onClick={() => {
                    setIsMenuOpen(false);

                    if (isLoggedIn) {
                      showToast(`Signed in as ${userName}. Logout stays in the status chip.`, 'info');
                      return;
                    }

                    onLoginClick();
                  }}
                  className="flex w-full items-center gap-3 rounded-xl px-4 py-3.5 font-tech tracking-wider text-[color:var(--text-secondary)] transition-all hover:bg-white/5 hover:text-[color:var(--text-primary)]"
                >
                  <User className="h-5 w-5" />
                  <span>{isLoggedIn ? 'My Account' : 'Sign in'}</span>
                </button>
                <button
                  onClick={() => {
                    setIsMenuOpen(false);
                    setIsCartOpen(true);
                  }}
                  className="flex w-full items-center gap-3 rounded-xl px-4 py-3.5 font-tech tracking-wider text-[color:var(--text-secondary)] transition-all hover:bg-white/5 hover:text-[color:var(--text-primary)]"
                >
                  <ShoppingBag className="h-5 w-5" />
                  <span>Cart{totalItems > 0 ? ` (${totalItems})` : ''}</span>
                </button>
              </div>
            </div>

            <div className="border-t p-6" style={{ borderColor: 'var(--line)', background: 'rgba(255,255,255,0.03)' }}>
              <p className="label-tech text-center text-[color:var(--text-muted)]">&copy; 2026 mummy&apos;s boys</p>
            </div>
          </div>
        </div>
      </div>
    </>
  );
}
