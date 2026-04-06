import { useEffect, useRef, useState } from 'react';
import { ArrowRight, Filter, Grid3X3, LayoutList } from 'lucide-react';
import { categories, allProducts } from '@/data/store';
import type { Product } from '@/types';
import { useToast } from '@/components/Toast';

interface ShopVibeSectionProps {
  onProductClick: (product: Product) => void;
}

export default function ShopVibeSection({ onProductClick }: ShopVibeSectionProps) {
  const [isVisible, setIsVisible] = useState(false);
  const [selectedCategory, setSelectedCategory] = useState<string | null>(null);
  const [viewMode, setViewMode] = useState<'grid' | 'list'>('grid');
  const sectionRef = useRef<HTMLElement>(null);
  const { showToast } = useToast();

  const filteredProducts = selectedCategory
    ? allProducts.filter(p => p.category === selectedCategory)
    : allProducts;

  const handleCategorySelect = (categoryName: string, categoryId: string) => {
    if (categoryId === 'field-notes') {
      setSelectedCategory(null);
      document.getElementById('editorial')?.scrollIntoView({ behavior: 'smooth' });
      showToast('Field Notes lives in the editorial and mag rack sections.', 'info');
      return;
    }

    setSelectedCategory(categoryName);
  };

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
      id="shop-vibe"
      className="relative py-24 bg-neutral-50 overflow-hidden"
    >
      <div className="relative max-w-7xl mx-auto px-6 lg:px-8">
        {/* Header */}
        <div className={`flex flex-col md:flex-row md:items-end md:justify-between mb-10 transition-all duration-700 ${isVisible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-10'}`}>
          <div>
            <span className="label-tech text-emerald-600 mb-2 block">Browse</span>
            <h2 className="display-section text-neutral-900">Shop the Vibe</h2>
            <p className="font-tech text-neutral-500 mt-2 tracking-wide">
              DENIM FIRST. THEN THE PIECES THAT SHARPEN IT, BREAK IT, OR PUSH IT INTO AFTER-HOURS TERRITORY.
            </p>
          </div>
          
          <div className="flex items-center gap-3 mt-6 md:mt-0">
            {/* View Toggle */}
            <div className="flex bg-white rounded-xl p-1 shadow-sm">
              <button
                onClick={() => setViewMode('grid')}
                className={`p-2.5 rounded-lg transition-all ${
                  viewMode === 'grid' 
                    ? 'bg-emerald-500 text-white shadow-md' 
                    : 'text-neutral-400 hover:text-neutral-600'
                }`}
              >
                <Grid3X3 className="w-5 h-5" />
              </button>
              <button
                onClick={() => setViewMode('list')}
                className={`p-2.5 rounded-lg transition-all ${
                  viewMode === 'list' 
                    ? 'bg-emerald-500 text-white shadow-md' 
                    : 'text-neutral-400 hover:text-neutral-600'
                }`}
              >
                <LayoutList className="w-5 h-5" />
              </button>
            </div>
            
            <button 
              onClick={() => showToast(selectedCategory ? `${selectedCategory} filter is active.` : 'Use the category rail to cut straight to the right pieces.', 'info')}
              className="flex items-center gap-2 px-4 py-2.5 bg-white rounded-xl text-neutral-600 hover:bg-neutral-100 transition-all shadow-sm"
            >
              <Filter className="w-4 h-4" />
              <span className="font-tech text-sm">Filter</span>
            </button>
          </div>
        </div>

        {/* Category Filters */}
        <div className={`flex gap-2 overflow-x-auto pb-4 mb-8 hide-scrollbar transition-all duration-700 delay-100 ${isVisible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-10'}`}>
          <button
            onClick={() => setSelectedCategory(null)}
            className={`flex-shrink-0 px-5 py-2.5 rounded-xl font-tech font-semibold text-sm tracking-wider transition-all ${
              selectedCategory === null
                ? 'bg-emerald-500 text-white shadow-md'
                : 'bg-white text-neutral-600 hover:bg-neutral-100 shadow-sm'
            }`}
          >
            ALL
          </button>
          {categories.map((cat) => (
            <button
              key={cat.id}
              onClick={() => handleCategorySelect(cat.name, cat.id)}
              className={`flex-shrink-0 px-5 py-2.5 rounded-xl font-tech font-semibold text-sm tracking-wider transition-all ${
                selectedCategory === cat.name
                  ? 'bg-emerald-500 text-white shadow-md'
                  : 'bg-white text-neutral-600 hover:bg-neutral-100 shadow-sm'
              }`}
            >
              {cat.name.toUpperCase()}
            </button>
          ))}
        </div>

        {/* Products Grid */}
        <div 
          className={`grid gap-4 transition-all duration-700 delay-200 ${isVisible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-10'} ${
            viewMode === 'grid' 
              ? 'grid-cols-2 md:grid-cols-3 lg:grid-cols-4' 
              : 'grid-cols-1'
          }`}
        >
          {filteredProducts.length > 0 ? (
            filteredProducts.map((product, index) => (
              <div
                key={product.id}
                className={`group cursor-pointer transition-all duration-500 ${isVisible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-10'}`}
                style={{ transitionDelay: `${200 + index * 50}ms` }}
                onClick={() => onProductClick(product)}
              >
                <div className={`relative overflow-hidden rounded-2xl bg-white shadow-sm hover:shadow-xl transition-all duration-300 hover:-translate-y-1 ${
                  viewMode === 'grid' ? 'aspect-square' : 'flex gap-4 p-4'
                }`}>
                  <div className={`relative overflow-hidden ${viewMode === 'grid' ? 'w-full h-full' : 'w-24 h-24 flex-shrink-0 rounded-xl'}`}>
                    <img
                      src={product.image}
                      alt={product.name}
                      className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
                    />
                    
                    {viewMode === 'grid' && (
                      <div className="absolute inset-0 bg-gradient-to-t from-black/60 via-transparent to-transparent" />
                    )}
                  </div>
                  
                  <div className={viewMode === 'grid' ? 'absolute bottom-0 left-0 right-0 p-4' : 'flex-1 flex flex-col justify-center'}>
                    <span className={`label-tech mb-1 ${viewMode === 'grid' ? 'text-emerald-400' : 'text-emerald-600'}`}>
                      {product.category}
                    </span>
                    <h3 className={`font-tech font-semibold ${viewMode === 'grid' ? 'text-white' : 'text-neutral-900'}`}>
                      {product.name}
                    </h3>
                    <p className={`font-future mt-1 ${viewMode === 'grid' ? 'text-emerald-400' : 'text-emerald-600'}`}>
                      ${product.price}
                    </p>
                  </div>
                  
                  {viewMode === 'list' && (
                    <div className="flex items-center">
                      <div className="w-10 h-10 rounded-xl bg-neutral-100 flex items-center justify-center text-neutral-600 group-hover:bg-emerald-500 group-hover:text-white transition-all">
                        <ArrowRight className="w-5 h-5" />
                      </div>
                    </div>
                  )}
                </div>
              </div>
            ))
          ) : (
            <div className="col-span-full rounded-3xl border border-dashed border-neutral-200 bg-white/70 px-6 py-14 text-center shadow-sm">
              <p className="label-tech text-emerald-600">No pieces in this cut</p>
              <h3 className="mt-3 font-tech text-xl font-semibold tracking-wide text-neutral-900">
                Nothing is hanging in this filter right now.
              </h3>
              <p className="body-sm mx-auto mt-3 max-w-md text-neutral-500">
                Reset the rail or jump to daily drops to keep moving through the strongest pieces.
              </p>
              <div className="mt-6 flex flex-wrap justify-center gap-3">
                <button onClick={() => setSelectedCategory(null)} className="btn-future">
                  Show All
                </button>
                <button
                  onClick={() => document.getElementById('daily-drops')?.scrollIntoView({ behavior: 'smooth' })}
                  className="btn-future-outline"
                >
                  Go to Daily Drops
                </button>
              </div>
            </div>
          )}
        </div>

        {/* Load More */}
        <div className={`mt-12 text-center transition-all duration-700 delay-300 ${isVisible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-10'}`}>
          <button 
            onClick={() => {
              document.getElementById('daily-drops')?.scrollIntoView({ behavior: 'smooth' });
              showToast('More heat is already staged in Daily Drops.', 'success');
            }}
            className="btn-future-outline"
          >
            See More Heat
          </button>
        </div>
      </div>
    </section>
  );
}
