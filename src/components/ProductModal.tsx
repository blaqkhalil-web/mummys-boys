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
        className="fixed inset-0 bg-black/40 backdrop-blur-sm z-[100] transition-opacity"
        onClick={handleClose}
      />

      {/* Modal */}
      <div
        role="dialog"
        aria-modal="true"
        aria-labelledby="product-modal-title"
        className="fixed left-1/2 top-1/2 z-[101] w-full max-w-4xl -translate-x-1/2 -translate-y-1/2 px-4"
      >
        <div className="grid max-h-[calc(100vh-2rem)] overflow-hidden rounded-3xl bg-white shadow-2xl md:grid-cols-2">
          {/* Image */}
          <div className="relative aspect-square md:aspect-auto bg-neutral-100">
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
                    ? 'bg-red-500 text-white' 
                    : 'bg-white/90 backdrop-blur text-neutral-600 hover:text-red-500'
                }`}
                aria-label={isWishlisted ? 'Remove from wishlist' : 'Add to wishlist'}
              >
                <Heart className={`w-5 h-5 ${isWishlisted ? 'fill-current' : ''}`} />
              </button>
              <button
                onClick={handleShare}
                className="w-10 h-10 rounded-xl bg-white/90 backdrop-blur flex items-center justify-center text-neutral-600 hover:text-emerald-600 transition-all"
                aria-label="Share product"
              >
                <Share2 className="w-5 h-5" />
              </button>
            </div>

            {/* Close (mobile) */}
            <button
              onClick={handleClose}
              className="absolute bottom-4 right-4 md:hidden w-10 h-10 rounded-xl bg-white/90 backdrop-blur flex items-center justify-center text-neutral-600"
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
              className="hidden md:flex self-end p-2 text-neutral-400 hover:text-neutral-900 hover:bg-neutral-100 rounded-lg transition-all mb-4"
              aria-label="Close product details"
            >
              <X className="w-5 h-5" />
            </button>

            {/* Content */}
            <div className="flex-1">
              <span className="label-tech text-emerald-600 mb-2 block">
                {product.category}
              </span>
              
              <h2
                id="product-modal-title"
                className="font-tech font-bold text-2xl md:text-3xl text-neutral-900 mb-2 tracking-wide"
              >
                {product.name}
              </h2>
              
              <p className="font-future text-2xl text-emerald-600 mb-6">
                ${product.price}
              </p>

              {product.description && (
                <p className="font-tech text-neutral-600 mb-6 tracking-wide">
                  {product.description}
                </p>
              )}

              {(product.collection || product.fit || product.material || product.note) && (
                <div className="mb-6 space-y-3 rounded-2xl bg-neutral-50 p-4">
                  {product.collection && (
                    <div className="flex items-start justify-between gap-4">
                      <span className="label-tech text-neutral-400">Collection</span>
                      <span className="font-tech text-right text-sm text-neutral-700">{product.collection}</span>
                    </div>
                  )}
                  {product.fit && (
                    <div className="flex items-start justify-between gap-4">
                      <span className="label-tech text-neutral-400">Fit</span>
                      <span className="font-tech text-right text-sm text-neutral-700">{product.fit}</span>
                    </div>
                  )}
                  {product.material && (
                    <div className="flex items-start justify-between gap-4">
                      <span className="label-tech text-neutral-400">Material</span>
                      <span className="font-tech text-right text-sm text-neutral-700">{product.material}</span>
                    </div>
                  )}
                  {product.note && (
                    <p className="body-sm border-t border-neutral-200 pt-3 text-neutral-500">
                      {product.note}
                    </p>
                  )}
                </div>
              )}

              {/* Size Selection */}
              {product.sizes && product.sizes.length > 0 && (
                <div className="mb-6">
                  <label className="label-tech text-neutral-500 mb-3 block">
                    Select Size
                  </label>
                  <div className="flex flex-wrap gap-2">
                    {product.sizes.map((size) => (
                      <button
                        key={size}
                        onClick={() => setSelectedSize(size)}
                        className={`w-12 h-12 rounded-xl border-2 font-tech font-semibold text-sm transition-all ${
                          selectedSize === size
                            ? 'border-emerald-500 bg-emerald-500 text-white'
                            : 'border-neutral-200 text-neutral-700 hover:border-emerald-300'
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
                <div className="flex items-center gap-2 text-sm text-neutral-500">
                  <Truck className="w-4 h-4 text-emerald-500" />
                  <span className="font-tech">Free shipping</span>
                </div>
                <div className="flex items-center gap-2 text-sm text-neutral-500">
                  <RotateCcw className="w-4 h-4 text-emerald-500" />
                  <span className="font-tech">30-day returns</span>
                </div>
              </div>

              {product.details && product.details.length > 0 && (
                <div className="mb-6 space-y-2">
                  {product.details.map((detail) => (
                    <div key={detail} className="flex items-center gap-2 text-sm text-neutral-500">
                      <div className="h-1.5 w-1.5 rounded-full bg-emerald-500" />
                      <span className="font-tech">{detail}</span>
                    </div>
                  ))}
                </div>
              )}
            </div>

            {/* Actions */}
            <div className="space-y-3 pt-4 border-t border-neutral-100">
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
