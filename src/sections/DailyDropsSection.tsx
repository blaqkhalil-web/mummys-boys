import { useEffect, useRef, useState } from 'react';
import { ArrowRight, Zap } from 'lucide-react';
import { dailyDrops } from '@/data/store';
import type { Product } from '@/types';

interface DailyDropsSectionProps {
  onProductClick: (product: Product) => void;
}

export default function DailyDropsSection({ onProductClick }: DailyDropsSectionProps) {
  const [isVisible, setIsVisible] = useState(false);
  const sectionRef = useRef<HTMLElement>(null);

  useEffect(() => {
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          setIsVisible(true);
          observer.disconnect();
        }
      },
      { threshold: 0.2 }
    );

    if (sectionRef.current) {
      observer.observe(sectionRef.current);
    }

    return () => observer.disconnect();
  }, []);

  return (
    <section
      ref={sectionRef}
      id="daily-drops"
      className="relative py-24 bg-white overflow-hidden"
    >
      {/* Background */}
      <div className="absolute inset-0 bg-grid-future opacity-50" />
      
      <div className="relative max-w-7xl mx-auto px-6 lg:px-8">
        {/* Header */}
        <div className={`flex flex-col md:flex-row md:items-end md:justify-between mb-12 transition-all duration-700 ${isVisible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-10'}`}>
          <div>
            <div className="inline-flex items-center gap-2 px-4 py-2 bg-emerald-500 rounded-lg mb-4">
              <Zap className="w-4 h-4 text-white" />
              <span className="label-tech text-white">Live Now</span>
            </div>
            <h2 className="display-section text-neutral-900">Daily Drops</h2>
            <p className="font-tech text-neutral-500 mt-2 tracking-wide">
              FRESH ARRIVALS. LIMITED QUANTITIES. MAXIMUM STYLE.
            </p>
          </div>
          
          <button
            onClick={() => document.getElementById('shop-vibe')?.scrollIntoView({ behavior: 'smooth' })}
            className="btn-future-outline mt-6 md:mt-0"
          >
            <span className="flex items-center gap-2">
              View All
              <ArrowRight className="w-4 h-4" />
            </span>
          </button>
        </div>

        {/* Products Grid */}
        <div className="grid md:grid-cols-3 gap-6">
          {dailyDrops.map((product, index) => (
            <div
              key={product.id}
              className={`product-card group transition-all duration-700 ${isVisible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-10'}`}
              style={{ transitionDelay: `${index * 100}ms` }}
              onClick={() => onProductClick(product)}
            >
              {/* Image */}
              <div className="relative aspect-[4/5] overflow-hidden">
                <img
                  src={product.image}
                  alt={product.name}
                  className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-700"
                />
                
                {/* Overlay */}
                <div className="absolute inset-0 bg-gradient-to-t from-black/70 via-black/20 to-transparent opacity-0 group-hover:opacity-100 transition-opacity" />
                
                {/* Quick View */}
                <div className="absolute inset-0 flex items-center justify-center opacity-0 group-hover:opacity-100 transition-all transform translate-y-4 group-hover:translate-y-0">
                  <span className="px-6 py-3 bg-white text-neutral-900 font-tech font-semibold text-sm tracking-wider rounded-lg shadow-lg">
                    QUICK VIEW
                  </span>
                </div>
                
                {/* Category */}
                <span className="absolute top-4 left-4 px-3 py-1.5 bg-white/90 backdrop-blur text-neutral-700 text-xs font-bold rounded-lg">
                  {product.category}
                </span>
              </div>
              
              {/* Info */}
              <div className="p-5">
                <h3 className="font-tech font-semibold text-lg text-neutral-900 group-hover:text-emerald-600 transition-colors tracking-wide">
                  {product.name}
                </h3>
                <div className="flex items-center justify-between mt-3">
                  <p className="font-future text-xl text-emerald-600">
                    ${product.price}
                  </p>
                  <button className="w-10 h-10 rounded-xl bg-neutral-100 flex items-center justify-center text-neutral-600 hover:bg-emerald-500 hover:text-white transition-all">
                    <ArrowRight className="w-5 h-5" />
                  </button>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
