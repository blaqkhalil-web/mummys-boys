import { useEffect } from 'react';
import { X, Plus, Minus, ShoppingBag, ArrowRight, Trash2 } from 'lucide-react';
import { useCart } from '@/hooks/useCart';
import { useToast } from '@/components/Toast';

export default function CartDrawer() {
  const {
    items,
    removeFromCart,
    updateQuantity,
    totalItems,
    totalPrice,
    isCartOpen,
    setIsCartOpen,
    clearCart,
  } = useCart();
  const { showToast } = useToast();

  useEffect(() => {
    if (!isCartOpen) {
      return;
    }

    const previousOverflow = document.body.style.overflow;
    document.body.style.overflow = 'hidden';

    const handleKeyDown = (event: KeyboardEvent) => {
      if (event.key === 'Escape') {
        setIsCartOpen(false);
      }
    };

    window.addEventListener('keydown', handleKeyDown);

    return () => {
      document.body.style.overflow = previousOverflow;
      window.removeEventListener('keydown', handleKeyDown);
    };
  }, [isCartOpen, setIsCartOpen]);

  const handleRemove = (id: string, size?: string, name?: string) => {
    removeFromCart(id, size);
    showToast(`${name} removed from cart`, 'info');
  };

  const handleClear = () => {
    clearCart();
    showToast('Cart cleared', 'info');
  };

  const handleCheckout = () => {
    showToast('Cart saved. This build is showroom-only, so checkout stays offline.', 'info');
  };

  if (!isCartOpen) return null;

  return (
    <>
      <div className="fixed inset-0 z-[100] bg-black/50 backdrop-blur-sm transition-opacity" onClick={() => setIsCartOpen(false)} />

      <div
        role="dialog"
        aria-modal="true"
        aria-labelledby="cart-drawer-title"
        className="panel-surface-strong fixed right-0 top-0 z-[101] flex h-full w-full max-w-md flex-col"
      >
        <div className="flex items-center justify-between border-b px-6 py-5" style={{ borderColor: 'var(--line)' }}>
          <div className="flex items-center gap-3">
            <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-[color:var(--accent-wash)]">
              <ShoppingBag className="h-5 w-5 text-[color:var(--accent)]" />
            </div>
            <div>
              <h2 id="cart-drawer-title" className="font-tech text-lg font-semibold tracking-wide text-[color:var(--text-primary)]">
                Your Cart
              </h2>
              <p className="font-tech text-sm text-[color:var(--text-secondary)]">
                {totalItems} {totalItems === 1 ? 'item' : 'items'}
              </p>
            </div>
          </div>
          <button
            onClick={() => setIsCartOpen(false)}
            aria-label="Close cart"
            className="rounded-lg p-2 text-[color:var(--text-muted)] transition-all hover:bg-white/5 hover:text-[color:var(--text-primary)]"
          >
            <X className="h-5 w-5" />
          </button>
        </div>

        <div className="flex-1 overflow-y-auto p-6">
          {items.length === 0 ? (
            <div className="flex h-full flex-col items-center justify-center py-12 text-center">
              <div className="mb-6 flex h-20 w-20 items-center justify-center rounded-2xl bg-white/5">
                <ShoppingBag className="h-10 w-10 text-[color:var(--text-muted)]" />
              </div>
              <h3 className="mb-2 font-tech text-lg font-semibold tracking-wide text-[color:var(--text-primary)]">Your cart is empty</h3>
              <p className="mb-8 max-w-xs text-sm text-[color:var(--text-secondary)]">
                The rail is still untouched. Start with the denim and build from there.
              </p>
              <button
                onClick={() => {
                  setIsCartOpen(false);
                  document.getElementById('shop-vibe')?.scrollIntoView({ behavior: 'smooth' });
                }}
                className="btn-future"
              >
                Start Shopping
              </button>
            </div>
          ) : (
            <div className="space-y-4">
              {items.map((item) => (
                <div key={`${item.id}-${item.size}`} className="panel-surface group flex gap-4 rounded-2xl p-4">
                  <div className="h-20 w-20 flex-shrink-0 overflow-hidden rounded-xl bg-white/5">
                    <img src={item.image} alt={item.name} className="h-full w-full object-cover" />
                  </div>

                  <div className="min-w-0 flex-1">
                    <div className="flex items-start justify-between gap-2">
                      <h3 className="line-clamp-2 font-tech text-sm font-semibold tracking-wide text-[color:var(--text-primary)]">
                        {item.name}
                      </h3>
                      <button
                        onClick={() => handleRemove(item.id, item.size, item.name)}
                        aria-label={`Remove ${item.name} from cart`}
                        className="rounded-lg p-1.5 text-[color:var(--text-muted)] opacity-100 transition-all hover:bg-[#ff8f56]/10 hover:text-[#ff8f56] sm:opacity-0 sm:group-hover:opacity-100"
                      >
                        <Trash2 className="h-4 w-4" />
                      </button>
                    </div>

                    {item.size && <p className="mt-1 font-tech text-xs text-[color:var(--text-secondary)]">Size: {item.size}</p>}

                    <div className="mt-3 flex items-center justify-between">
                      <div className="flex items-center gap-2">
                        <button
                          onClick={() => updateQuantity(item.id, item.quantity - 1, item.size)}
                          aria-label={`Decrease quantity of ${item.name}`}
                          className="flex h-7 w-7 items-center justify-center rounded-lg border border-[color:var(--line)] bg-white/5 text-[color:var(--text-secondary)] transition-all hover:border-[color:var(--accent)] hover:text-[color:var(--accent)]"
                        >
                          <Minus className="h-3 w-3" />
                        </button>
                        <span className="w-8 text-center font-tech text-sm font-semibold text-[color:var(--text-primary)]">
                          {item.quantity}
                        </span>
                        <button
                          onClick={() => updateQuantity(item.id, item.quantity + 1, item.size)}
                          aria-label={`Increase quantity of ${item.name}`}
                          className="flex h-7 w-7 items-center justify-center rounded-lg border border-[color:var(--line)] bg-white/5 text-[color:var(--text-secondary)] transition-all hover:border-[color:var(--accent)] hover:text-[color:var(--accent)]"
                        >
                          <Plus className="h-3 w-3" />
                        </button>
                      </div>

                      <p className="font-future font-semibold text-[color:var(--accent)]">${(item.price * item.quantity).toFixed(2)}</p>
                    </div>
                  </div>
                </div>
              ))}
            </div>
          )}
        </div>

        {items.length > 0 && (
          <div className="space-y-4 border-t p-6" style={{ borderColor: 'var(--line)', background: 'rgba(255,255,255,0.03)' }}>
            <div className="space-y-2">
              <div className="flex items-center justify-between text-sm">
                <span className="font-tech text-[color:var(--text-secondary)]">Subtotal</span>
                <span className="font-tech font-semibold text-[color:var(--text-primary)]">${totalPrice.toFixed(2)}</span>
              </div>
              <div className="flex items-center justify-between text-sm">
                <span className="font-tech text-[color:var(--text-secondary)]">Shipping</span>
                <span className="font-tech font-semibold text-[color:var(--accent)]">Free</span>
              </div>
              <div className="my-3 h-px" style={{ background: 'var(--line)' }} />
              <div className="flex items-center justify-between">
                <span className="font-tech font-semibold text-[color:var(--text-primary)]">Total</span>
                <span className="font-future text-xl text-[color:var(--accent)]">${totalPrice.toFixed(2)}</span>
              </div>
            </div>

            <button onClick={handleCheckout} className="w-full btn-future">
              <span className="flex items-center justify-center gap-2">
                Checkout
                <ArrowRight className="h-4 w-4" />
              </span>
            </button>

            <div className="flex gap-3">
              <button
                onClick={handleClear}
                className="flex-1 py-2.5 font-tech text-sm text-[color:var(--text-secondary)] transition-colors hover:text-[#ff8f56]"
              >
                Clear Cart
              </button>
              <button
                onClick={() => {
                  setIsCartOpen(false);
                  document.getElementById('shop-vibe')?.scrollIntoView({ behavior: 'smooth' });
                }}
                className="flex-1 py-2.5 font-tech text-sm text-[color:var(--accent)] transition-colors hover:brightness-110"
              >
                Continue Shopping
              </button>
            </div>
          </div>
        )}
      </div>
    </>
  );
}
