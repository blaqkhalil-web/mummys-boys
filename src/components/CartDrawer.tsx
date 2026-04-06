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
      {/* Backdrop */}
      <div
        className="fixed inset-0 bg-black/30 backdrop-blur-sm z-[100] transition-opacity"
        onClick={() => setIsCartOpen(false)}
      />

      {/* Drawer */}
      <div
        role="dialog"
        aria-modal="true"
        aria-labelledby="cart-drawer-title"
        className="fixed right-0 top-0 h-full w-full max-w-md bg-white z-[101] shadow-2xl flex flex-col"
      >
        {/* Header */}
        <div className="flex items-center justify-between px-6 py-5 border-b border-neutral-100">
          <div className="flex items-center gap-3">
            <div className="w-10 h-10 bg-emerald-50 rounded-xl flex items-center justify-center">
              <ShoppingBag className="w-5 h-5 text-emerald-600" />
            </div>
            <div>
              <h2
                id="cart-drawer-title"
                className="font-tech font-semibold text-lg text-neutral-900 tracking-wide"
              >
                Your Cart
              </h2>
              <p className="font-tech text-sm text-neutral-500">
                {totalItems} {totalItems === 1 ? 'item' : 'items'}
              </p>
            </div>
          </div>
          <button
            onClick={() => setIsCartOpen(false)}
            aria-label="Close cart"
            className="p-2 text-neutral-400 hover:text-neutral-900 hover:bg-neutral-100 rounded-lg transition-all"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        {/* Cart Items */}
        <div className="flex-1 overflow-y-auto p-6">
          {items.length === 0 ? (
            <div className="h-full flex flex-col items-center justify-center text-center py-12">
              <div className="w-20 h-20 bg-neutral-50 rounded-2xl flex items-center justify-center mb-6">
                <ShoppingBag className="w-10 h-10 text-neutral-300" />
              </div>
              <h3 className="font-tech font-semibold text-lg text-neutral-900 mb-2 tracking-wide">Your cart is empty</h3>
              <p className="text-neutral-500 text-sm mb-8 max-w-xs">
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
                <div
                  key={`${item.id}-${item.size}`}
                  className="flex gap-4 p-4 bg-neutral-50 rounded-2xl group hover:bg-neutral-100 transition-colors"
                >
                  {/* Image */}
                  <div className="w-20 h-20 rounded-xl overflow-hidden flex-shrink-0 bg-white">
                    <img
                      src={item.image}
                      alt={item.name}
                      className="w-full h-full object-cover"
                    />
                  </div>

                  {/* Details */}
                  <div className="flex-1 min-w-0">
                    <div className="flex items-start justify-between gap-2">
                      <h3 className="font-tech font-semibold text-neutral-900 text-sm line-clamp-2 tracking-wide">
                        {item.name}
                      </h3>
                      <button
                        onClick={() => handleRemove(item.id, item.size, item.name)}
                        aria-label={`Remove ${item.name} from cart`}
                        className="p-1.5 text-neutral-400 hover:text-red-500 hover:bg-red-50 rounded-lg transition-all opacity-100 sm:opacity-0 sm:group-hover:opacity-100"
                      >
                        <Trash2 className="w-4 h-4" />
                      </button>
                    </div>
                    
                    {item.size && (
                      <p className="font-tech text-xs text-neutral-500 mt-1">
                        Size: {item.size}
                      </p>
                    )}
                    
                    <div className="flex items-center justify-between mt-3">
                      {/* Quantity */}
                      <div className="flex items-center gap-2">
                        <button
                          onClick={() => updateQuantity(item.id, item.quantity - 1, item.size)}
                          aria-label={`Decrease quantity of ${item.name}`}
                          className="w-7 h-7 flex items-center justify-center bg-white border border-neutral-200 rounded-lg text-neutral-600 hover:border-emerald-500 hover:text-emerald-600 transition-all"
                        >
                          <Minus className="w-3 h-3" />
                        </button>
                        <span className="w-8 text-center font-tech font-semibold text-sm">
                          {item.quantity}
                        </span>
                        <button
                          onClick={() => updateQuantity(item.id, item.quantity + 1, item.size)}
                          aria-label={`Increase quantity of ${item.name}`}
                          className="w-7 h-7 flex items-center justify-center bg-white border border-neutral-200 rounded-lg text-neutral-600 hover:border-emerald-500 hover:text-emerald-600 transition-all"
                        >
                          <Plus className="w-3 h-3" />
                        </button>
                      </div>

                      {/* Price */}
                      <p className="font-future font-semibold text-emerald-600">
                        ${(item.price * item.quantity).toFixed(2)}
                      </p>
                    </div>
                  </div>
                </div>
              ))}
            </div>
          )}
        </div>

        {/* Footer */}
        {items.length > 0 && (
          <div className="p-6 border-t border-neutral-100 bg-neutral-50/50 space-y-4">
            <div className="space-y-2">
              <div className="flex items-center justify-between text-sm">
                <span className="font-tech text-neutral-500">Subtotal</span>
                <span className="font-tech font-semibold text-neutral-900">${totalPrice.toFixed(2)}</span>
              </div>
              <div className="flex items-center justify-between text-sm">
                <span className="font-tech text-neutral-500">Shipping</span>
                <span className="font-tech text-emerald-600 font-semibold">Free</span>
              </div>
              <div className="h-px bg-neutral-200 my-3" />
              <div className="flex items-center justify-between">
                <span className="font-tech font-semibold text-neutral-900">Total</span>
                <span className="font-future text-xl text-emerald-600">${totalPrice.toFixed(2)}</span>
              </div>
            </div>

            <button 
              onClick={handleCheckout}
              className="w-full btn-future"
            >
              <span className="flex items-center justify-center gap-2">
                Checkout
                <ArrowRight className="w-4 h-4" />
              </span>
            </button>

            <div className="flex gap-3">
              <button
                onClick={handleClear}
                className="flex-1 py-2.5 text-neutral-500 text-sm hover:text-red-500 transition-colors font-tech"
              >
                Clear Cart
              </button>
              <button
                onClick={() => {
                  setIsCartOpen(false);
                  document.getElementById('shop-vibe')?.scrollIntoView({ behavior: 'smooth' });
                }}
                className="flex-1 py-2.5 text-emerald-600 text-sm hover:text-emerald-700 transition-colors font-tech"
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
