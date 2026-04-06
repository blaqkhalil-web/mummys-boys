import { useEffect, useRef, useState } from 'react';
import { ArrowRight, Palette } from 'lucide-react';
import { prints } from '@/data/store';
import type { Product } from '@/types';
import { useToast } from '@/components/Toast';

interface ArtPrintsSectionProps {
  onProductClick: (product: Product) => void;
}

export default function ArtPrintsSection({ onProductClick }: ArtPrintsSectionProps) {
  const [isVisible, setIsVisible] = useState(false);
  const sectionRef = useRef<HTMLElement>(null);
  const { showToast } = useToast();

  useEffect(() => {
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          setIsVisible(true);
          observer.disconnect();
        }
      },
      { threshold: 0.1 }
    );

    if (sectionRef.current) {
      observer.observe(sectionRef.current);
    }

    return () => observer.disconnect();
  }, []);

  return (
    <section
      ref={sectionRef}
      id="art-prints"
      className="relative py-24 bg-white overflow-hidden"
    >
      {/* Background */}
      <div className="absolute inset-0 bg-grid-future opacity-50" />
      
      <div className="relative max-w-7xl mx-auto px-6 lg:px-8">
        {/* Header */}
        <div className={`flex flex-col md:flex-row md:items-end md:justify-between mb-12 transition-all duration-700 ${isVisible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-10'}`}>
          <div>
            <div className="inline-flex items-center gap-2 px-4 py-2 bg-emerald-100 rounded-lg mb-4">
              <Palette className="w-4 h-4 text-emerald-600" />
              <span className="label-tech text-emerald-700">Collectibles</span>
            </div>
            <h2 className="display-section text-neutral-900">Art & Prints</h2>
            <p className="font-tech text-neutral-500 mt-2 tracking-wide">
              CROP THE DETAILS, FRAME THE DAMAGE, AND TREAT THE PROCESS SHOTS LIKE WALL PIECES.
            </p>
          </div>
          
          <button
            onClick={() => {
              document.getElementById('shop-vibe')?.scrollIntoView({ behavior: 'smooth' });
              showToast('The print run is tight. Tap any piece for the studio details.', 'info');
            }}
            className="btn-future-outline mt-6 md:mt-0"
          >
            <span className="flex items-center gap-2">
              Shop the Print Run
              <ArrowRight className="w-4 h-4" />
            </span>
          </button>
        </div>

        {/* Prints Grid */}
        <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-6 gap-4">
          {prints.map((print, index) => (
            <div
              key={print.id}
              className={`group cursor-pointer transition-all duration-700 ${isVisible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-10'}`}
              style={{ transitionDelay: `${index * 100}ms` }}
              onClick={() => onProductClick({
                id: print.id,
                name: print.name,
                price: print.price,
                image: print.image,
                category: 'Art',
              })}
            >
              <div className="relative aspect-[3/4] rounded-2xl overflow-hidden shadow-sm hover:shadow-xl transition-all duration-500 hover:-translate-y-1">
                <img
                  src={print.image}
                  alt={print.name}
                  className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
                />
                
                {/* Overlay */}
                <div className="absolute inset-0 bg-gradient-to-t from-black/70 via-transparent to-transparent opacity-0 group-hover:opacity-100 transition-opacity" />
                
                {/* Info */}
                <div className="absolute bottom-0 left-0 right-0 p-4 translate-y-full group-hover:translate-y-0 transition-transform">
                  <p className="font-tech font-semibold text-white text-sm">
                    {print.name}
                  </p>
                  <p className="font-future text-emerald-400">
                    ${print.price}
                  </p>
                </div>
              </div>
            </div>
          ))}
        </div>

        {/* Featured Studio Note */}
        <div className={`mt-12 p-6 bg-emerald-50 rounded-2xl flex flex-col md:flex-row items-center gap-6 transition-all duration-700 delay-500 ${isVisible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-10'}`}>
          <div className="w-14 h-14 bg-emerald-500 rounded-xl flex items-center justify-center flex-shrink-0">
            <Palette className="w-7 h-7 text-white" />
          </div>
          <div className="flex-1 text-center md:text-left">
            <h3 className="font-tech font-semibold text-lg text-neutral-900 tracking-wide">
              Studio Note: Detail Shots Over Posters
            </h3>
            <p className="body-sm text-neutral-500 mt-1">
              Every print in this run comes from real MUMMY&apos;S BOYS garment details: repair seams, embroidery hits, hard flash, and denim that already lived a night out.
            </p>
          </div>
          <button 
            onClick={() => {
              document.getElementById('editorial')?.scrollIntoView({ behavior: 'smooth' });
              showToast('Editorial section shows where the print details came from.', 'success');
            }}
            className="btn-future-outline"
          >
            See the Source
          </button>
        </div>
      </div>
    </section>
  );
}
