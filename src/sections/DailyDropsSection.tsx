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
      className="relative overflow-hidden py-24"
    >
      {/* Background */}
      <div className="absolute inset-0 bg-grid-future opacity-50" />
      
      <div className="relative max-w-7xl mx-auto px-6 lg:px-8">
        {/* Header */}
        <div className={`flex flex-col md:flex-row md:items-end md:justify-between mb-12 transition-all duration-700 ${isVisible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-10'}`}>
          <div>
            <div className="eyebrow-pill mb-4">
              <Zap className="h-4 w-4 text-[color:var(--accent-strong)]" />
              <span className="label-tech text-[color:var(--text-secondary)]">Live Now</span>
            </div>
            <h2 className="display-section text-[color:var(--text-primary)]">Daily Drops</h2>
            <p className="mt-2 font-tech tracking-wide text-[color:var(--text-secondary)]">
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
                
                <div className="absolute inset-0 bg-gradient-to-t from-black/70 via-black/20 to-transparent opacity-0 transition-opacity group-hover:opacity-100" />

                <div className="absolute inset-0 flex translate-y-4 items-center justify-center opacity-0 transition-all group-hover:translate-y-0 group-hover:opacity-100">
                  <span className="panel-surface-strong rounded-full px-6 py-3 font-tech text-sm font-semibold tracking-wider text-[color:var(--text-primary)]">
                    QUICK VIEW
                  </span>
                </div>

                <span className="absolute left-4 top-4 rounded-full border border-white/10 bg-black/35 px-3 py-1.5 text-xs font-bold text-white/82 backdrop-blur">
                  {product.category}
                </span>
              </div>
              
              {/* Info */}
              <div className="p-5">
                <h3 className="font-tech text-lg font-semibold tracking-wide text-[color:var(--text-primary)] transition-colors group-hover:text-[color:var(--accent)]">
                  {product.name}
                </h3>
                <div className="flex items-center justify-between mt-3">
                  <p className="font-future text-xl text-[color:var(--accent)]">
                    ${product.price}
                  </p>
                  <button className="flex h-10 w-10 items-center justify-center rounded-xl border border-[color:var(--line)] bg-white/5 text-[color:var(--text-secondary)] transition-all hover:bg-[color:var(--accent)] hover:text-[color:var(--accent-ink)]">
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
