import { useRef, useState } from 'react';
import { ArrowRight, Zap, TrendingUp } from 'lucide-react';
import { featuredProducts } from '@/data/store';
import type { Product } from '@/types';

interface HeroSectionProps {
  onProductClick: (product: Product) => void;
}

export default function HeroSection({ onProductClick }: HeroSectionProps) {
  const [isVisible] = useState(true);
  const sectionRef = useRef<HTMLElement>(null);

  const featuredProduct = featuredProducts[0];

  return (
    <section
      ref={sectionRef}
      id="hero"
      className="relative min-h-screen bg-grid-future overflow-hidden"
    >
      {/* Background Effects */}
      <div className="absolute inset-0 pointer-events-none">
        <div className="absolute top-20 left-10 w-72 h-72 bg-emerald-400/10 rounded-full blur-3xl" />
        <div className="absolute bottom-20 right-10 w-96 h-96 bg-emerald-500/10 rounded-full blur-3xl" />
        <div className="scan-line" />
      </div>

      <div className="relative max-w-7xl mx-auto px-6 lg:px-8 pt-32 pb-20">
        <div className="grid lg:grid-cols-2 gap-12 lg:gap-20 items-center min-h-[70vh]">
          {/* Left Content */}
          <div className={`transition-all duration-1000 ${isVisible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-10'}`}>
            {/* Badge */}
            <div className="inline-flex items-center gap-2 px-4 py-2 bg-emerald-500/10 border border-emerald-500/30 rounded-lg mb-6">
              <Zap className="w-4 h-4 text-emerald-500" />
              <span className="label-tech text-emerald-600">Featured Drop</span>
            </div>

            {/* Title */}
            <h1 className="display-hero text-neutral-900 mb-2">
              MUMMY&apos;S
            </h1>
            <h1 className="display-hero text-gradient mb-6">
              BOYS
            </h1>

            {/* Subtitle */}
            <p className="font-tech text-lg text-neutral-500 max-w-md mb-8 tracking-wide">
              FUTURE STREETWEAR FOR THE BOLD. LIMITED DROPS. MAXIMUM STYLE.
            </p>

            {/* CTAs */}
            <div className="flex flex-wrap gap-4 mb-12">
              <button
                onClick={() => onProductClick(featuredProduct)}
                className="btn-future"
              >
                <span className="flex items-center gap-2">
                  Shop Now
                  <ArrowRight className="w-4 h-4" />
                </span>
              </button>
              <button
                onClick={() => document.getElementById('shop-vibe')?.scrollIntoView({ behavior: 'smooth' })}
                className="btn-future-outline"
              >
                Explore
              </button>
            </div>

            {/* Stats */}
            <div className="flex gap-10">
              <div>
                <p className="font-future text-3xl text-emerald-600">50+</p>
                <p className="label-tech text-neutral-400 mt-1">Drops</p>
              </div>
              <div>
                <p className="font-future text-3xl text-emerald-600">10K</p>
                <p className="label-tech text-neutral-400 mt-1">Members</p>
              </div>
              <div>
                <p className="font-future text-3xl text-emerald-600">24H</p>
                <p className="label-tech text-neutral-400 mt-1">Sellout</p>
              </div>
            </div>
          </div>

          {/* Right Content - Image */}
          <div 
            className={`relative transition-all duration-1000 delay-200 ${isVisible ? 'opacity-100 translate-x-0' : 'opacity-0 translate-x-10'}`}
          >
            <div 
              className="relative aspect-[4/5] max-w-lg mx-auto cursor-pointer group"
              onClick={() => onProductClick(featuredProduct)}
            >
              {/* Corner Accents */}
              <div className="corner-tl" />
              <div className="corner-tr" />
              <div className="corner-bl" />
              <div className="corner-br" />
              
              {/* Glow Effect */}
              <div className="absolute -inset-4 bg-emerald-500/20 rounded-3xl blur-2xl opacity-50 group-hover:opacity-70 transition-opacity" />
              
              {/* Image */}
              <div className="relative h-full rounded-2xl overflow-hidden">
                <img
                  src={featuredProduct.image}
                  alt={featuredProduct.name}
                  className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-105"
                />
                
                {/* Overlay */}
                <div className="absolute inset-0 bg-gradient-to-t from-black/70 via-transparent to-transparent" />
                
                {/* Product Info */}
                <div className="absolute bottom-6 left-6 right-6">
                  <div className="flex items-center gap-2 mb-2">
                    <TrendingUp className="w-4 h-4 text-emerald-400" />
                    <span className="label-tech text-emerald-400">Trending</span>
                  </div>
                  <p className="font-tech text-white/70 text-sm mb-1">{featuredProduct.name}</p>
                  <p className="font-future text-3xl text-white">${featuredProduct.price}</p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
