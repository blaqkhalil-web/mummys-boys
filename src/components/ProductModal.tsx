import { useCallback, useEffect, useState } from 'react';
import { X, ShoppingBag, Heart, Share2, Truck, RotateCcw } from 'lucide-react';
import type { Product } from '@/types';
import { useCart } from '@/hooks/useCart';
import { useToast } from '@/components/Toast';

interface ProductModalProps {
  product: Product | null;
  isOpen: boolean;
  onClose: () => void;
}

export default function ProductModal({ product, isOpen, onClose }: ProductModalProps) {
  const [selectedSize, setSelectedSize] = useState<string>('');
  const [isWishlisted, setIsWishlisted] = useState(false);
  const [isAdding, setIsAdding] = useState(false);
  const { addToCart, setIsCartOpen } = useCart();
  const { showToast } = useToast();

  const handleClose = useCallback(() => {
    setSelectedSize('');
    setIsWishlisted(false);
    setIsAdding(false);
    onClose();
  }, [onClose]);

  useEffect(() => {
    if (!isOpen) {
      return;
    }

    const previousOverflow = document.body.style.overflow;
    document.body.style.overflow = 'hidden';

    const handleKeyDown = (event: KeyboardEvent) => {
      if (event.key === 'Escape') {
        handleClose();
      }
    };

    window.addEventListener('keydown', handleKeyDown);

    return () => {
      document.body.style.overflow = previousOverflow;
      window.removeEventListener('keydown', handleKeyDown);
    };
  }, [handleClose, isOpen, product?.id]);

  if (!isOpen || !product) return null;

  const handleAddToCart = async () => {
    if (product.sizes && product.sizes.length > 0 && !selectedSize) {
      showToast('Please select a size', 'warning');
      return;
    }
    
    setIsAdding(true);
    
    // Simulate brief loading for better UX
    await new Promise(resolve => setTimeout(resolve, 300));
    
    addToCart(product, selectedSize || undefined);
    showToast(`${product.name} added to cart!`, 'success');
    
    setIsAdding(false);
    handleClose();
    setIsCartOpen(true);
  };

  const handleWishlist = () => {
    setIsWishlisted(!isWishlisted);
    showToast(
      isWishlisted ? 'Removed from wishlist' : 'Added to wishlist',
      'success'
    );
  };

  const handleShare = async () => {
    try {
      if (navigator.share) {
        await navigator.share({
          title: product.name,
          text: `Check out ${product.name} on mummy's boys!`,
          url: window.location.href,
        });
      } else {
        await navigator.clipboard.writeText(window.location.href);
        showToast('Link copied to clipboard!', 'success');
      }
    } catch {
      // User cancelled share
    }
  };

  return (
    <>
      {/* Backdrop */}
        <div
        className="fixed inset-0 z-[100] bg-black/60 backdrop-blur-sm transition-opacity"
        onClick={handleClose}
      />

      {/* Modal */}
      <div
        role="dialog"
        aria-modal="true"
        aria-labelledby="product-modal-title"
        className="fixed left-1/2 top-1/2 z-[101] w-full max-w-4xl -translate-x-1/2 -translate-y-1/2 px-4"
      >
        <div className="panel-surface-strong grid max-h-[calc(100vh-2rem)] overflow-hidden rounded-3xl md:grid-cols-2">
          {/* Image */}
          <div className="relative aspect-square bg-neutral-100 md:aspect-auto">
            <img
              src={product.image}
              alt={product.name}
              className="w-full h-full object-cover"
            />
            
            {/* Category Badge */}
            <div className="absolute top-4 left-4">
              <span className="badge-future">{product.category}</span>
            </div>
            
            {/* Actions */}
            <div className="absolute top-4 right-4 flex gap-2">
              <button
                onClick={handleWishlist}
                className={`w-10 h-10 rounded-xl flex items-center justify-center transition-all ${
                  isWishlisted 
                    ? 'bg-[#ff8f56] text-white'
                    : 'bg-white/10 text-white hover:text-[#ff8f56]'
                }`}
                aria-label={isWishlisted ? 'Remove from wishlist' : 'Add to wishlist'}
              >
                <Heart className={`w-5 h-5 ${isWishlisted ? 'fill-current' : ''}`} />
              </button>
              <button
                onClick={handleShare}
                className="flex h-10 w-10 items-center justify-center rounded-xl bg-white/10 text-white transition-all hover:text-[color:var(--accent)]"
                aria-label="Share product"
              >
                <Share2 className="w-5 h-5" />
              </button>
            </div>

            {/* Close (mobile) */}
            <button
              onClick={handleClose}
              className="absolute bottom-4 right-4 flex h-10 w-10 items-center justify-center rounded-xl bg-white/10 text-white md:hidden"
              aria-label="Close product details"
            >
              <X className="w-5 h-5" />
            </button>
          </div>

          {/* Details */}
          <div className="p-6 md:p-8 flex flex-col overflow-y-auto">
            {/* Close (desktop) */}
            <button
              onClick={handleClose}
              className="mb-4 hidden self-end rounded-lg p-2 text-[color:var(--text-muted)] transition-all hover:bg-white/5 hover:text-[color:var(--text-primary)] md:flex"
              aria-label="Close product details"
            >
              <X className="w-5 h-5" />
            </button>

            {/* Content */}
            <div className="flex-1">
              <span className="label-tech mb-2 block text-[color:var(--accent)]">
                {product.category}
              </span>
              
              <h2
                id="product-modal-title"
                className="mb-2 font-tech text-2xl font-bold tracking-wide text-[color:var(--text-primary)] md:text-3xl"
              >
                {product.name}
              </h2>
              
              <p className="mb-6 font-future text-2xl text-[color:var(--accent)]">
                ${product.price}
              </p>

              {product.description && (
                <p className="mb-6 font-tech tracking-wide text-[color:var(--text-secondary)]">
                  {product.description}
                </p>
              )}

              {(product.collection || product.fit || product.material || product.note) && (
                <div className="panel-surface mb-6 space-y-3 rounded-2xl p-4">
                  {product.collection && (
                    <div className="flex items-start justify-between gap-4">
                      <span className="label-tech text-[color:var(--text-muted)]">Collection</span>
                      <span className="font-tech text-right text-sm text-[color:var(--text-secondary)]">{product.collection}</span>
                    </div>
                  )}
                  {product.fit && (
                    <div className="flex items-start justify-between gap-4">
                      <span className="label-tech text-[color:var(--text-muted)]">Fit</span>
                      <span className="font-tech text-right text-sm text-[color:var(--text-secondary)]">{product.fit}</span>
                    </div>
                  )}
                  {product.material && (
                    <div className="flex items-start justify-between gap-4">
                      <span className="label-tech text-[color:var(--text-muted)]">Material</span>
                      <span className="font-tech text-right text-sm text-[color:var(--text-secondary)]">{product.material}</span>
                    </div>
                  )}
                  {product.note && (
                    <p className="body-sm border-t pt-3 text-[color:var(--text-secondary)]" style={{ borderColor: 'var(--line)' }}>
                      {product.note}
                    </p>
                  )}
                </div>
              )}

              {/* Size Selection */}
              {product.sizes && product.sizes.length > 0 && (
                <div className="mb-6">
                  <label className="label-tech mb-3 block text-[color:var(--text-muted)]">
                    Select Size
                  </label>
                  <div className="flex flex-wrap gap-2">
                    {product.sizes.map((size) => (
                      <button
                        key={size}
                        onClick={() => setSelectedSize(size)}
                        className={`w-12 h-12 rounded-xl border-2 font-tech font-semibold text-sm transition-all ${
                          selectedSize === size
                            ? 'border-[color:var(--accent)] bg-[color:var(--accent)] text-[color:var(--accent-ink)]'
                            : 'border-[color:var(--line)] text-[color:var(--text-secondary)] hover:border-[color:var(--accent)]'
                        }`}
                      >
                        {size}
                      </button>
                    ))}
                  </div>
                </div>
              )}

              {/* Features */}
              <div className="grid grid-cols-2 gap-3 mb-6">
                <div className="flex items-center gap-2 text-sm text-[color:var(--text-secondary)]">
                  <Truck className="h-4 w-4 text-[color:var(--accent)]" />
                  <span className="font-tech">Free shipping</span>
                </div>
                <div className="flex items-center gap-2 text-sm text-[color:var(--text-secondary)]">
                  <RotateCcw className="h-4 w-4 text-[color:var(--accent)]" />
                  <span className="font-tech">30-day returns</span>
                </div>
              </div>

              {product.details && product.details.length > 0 && (
                <div className="mb-6 space-y-2">
                  {product.details.map((detail) => (
                    <div key={detail} className="flex items-center gap-2 text-sm text-[color:var(--text-secondary)]">
                      <div className="h-1.5 w-1.5 rounded-full bg-[color:var(--accent)]" />
                      <span className="font-tech">{detail}</span>
                    </div>
                  ))}
                </div>
              )}
            </div>

            {/* Actions */}
            <div className="space-y-3 border-t pt-4" style={{ borderColor: 'var(--line)' }}>
              <button
                onClick={handleAddToCart}
                disabled={isAdding}
                className="w-full btn-future disabled:opacity-70"
              >
                <span className="flex items-center justify-center gap-2">
                  {isAdding ? (
                    <>
                      <div className="w-4 h-4 border-2 border-white/30 border-t-white rounded-full animate-spin" />
                      Adding...
                    </>
                  ) : (
                    <>
                      <ShoppingBag className="w-4 h-4" />
                      Add to Cart
                    </>
                  )}
                </span>
              </button>
              
              <button
                onClick={() => {
                  handleClose();
                  document.getElementById('shop-vibe')?.scrollIntoView({ behavior: 'smooth' });
                }}
                className="w-full btn-future-ghost"
              >
                Continue Shopping
              </button>
            </div>
          </div>
        </div>
      </div>
    </>
  );
}
