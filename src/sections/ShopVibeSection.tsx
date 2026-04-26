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
      className="relative overflow-hidden py-24"
    >
      <div className="relative max-w-7xl mx-auto px-6 lg:px-8">
        {/* Header */}
        <div className={`flex flex-col md:flex-row md:items-end md:justify-between mb-10 transition-all duration-700 ${isVisible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-10'}`}>
          <div>
            <span className="label-tech mb-2 block text-[color:var(--accent)]">Browse</span>
            <h2 className="display-section text-[color:var(--text-primary)]">Shop the Vibe</h2>
            <p className="mt-2 font-tech tracking-wide text-[color:var(--text-secondary)]">
              DENIM FIRST. THEN THE PIECES THAT SHARPEN IT, BREAK IT, OR PUSH IT INTO AFTER-HOURS TERRITORY.
            </p>
          </div>
          
          <div className="flex items-center gap-3 mt-6 md:mt-0">
            {/* View Toggle */}
            <div className="panel-surface flex rounded-xl p-1">
              <button
                onClick={() => setViewMode('grid')}
                className={`p-2.5 rounded-lg transition-all ${
                  viewMode === 'grid' 
                    ? 'bg-[color:var(--accent)] text-[color:var(--accent-ink)] shadow-md'
                    : 'text-[color:var(--text-muted)] hover:text-[color:var(--text-primary)]'
                }`}
              >
                <Grid3X3 className="w-5 h-5" />
              </button>
              <button
                onClick={() => setViewMode('list')}
                className={`p-2.5 rounded-lg transition-all ${
                  viewMode === 'list' 
                    ? 'bg-[color:var(--accent)] text-[color:var(--accent-ink)] shadow-md'
                    : 'text-[color:var(--text-muted)] hover:text-[color:var(--text-primary)]'
                }`}
              >
                <LayoutList className="w-5 h-5" />
              </button>
            </div>
            
            <button 
              onClick={() => showToast(selectedCategory ? `${selectedCategory} filter is active.` : 'Use the category rail to cut straight to the right pieces.', 'info')}
              className="panel-surface flex items-center gap-2 rounded-xl px-4 py-2.5 text-[color:var(--text-secondary)] hover:text-[color:var(--text-primary)]"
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
                ? 'bg-[color:var(--accent)] text-[color:var(--accent-ink)] shadow-md'
                : 'panel-surface text-[color:var(--text-secondary)] hover:text-[color:var(--text-primary)]'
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
                  ? 'bg-[color:var(--accent)] text-[color:var(--accent-ink)] shadow-md'
                  : 'panel-surface text-[color:var(--text-secondary)] hover:text-[color:var(--text-primary)]'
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
                <div className={`panel-surface relative overflow-hidden rounded-2xl transition-all duration-300 hover:-translate-y-1 hover:shadow-xl ${
                  viewMode === 'grid' ? 'aspect-square' : 'flex gap-4 p-4'
                }`}>
                  <div className={`relative overflow-hidden ${viewMode === 'grid' ? 'w-full h-full' : 'w-24 h-24 flex-shrink-0 rounded-xl'}`}>
                    <img
                      src={product.image}
                      alt={product.name}
                      className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
                    />
                    
                    {viewMode === 'grid' && (
                      <div className="absolute inset-0 bg-gradient-to-t from-black/75 via-black/10 to-transparent" />
                    )}
                  </div>
                  
                  <div className={viewMode === 'grid' ? 'absolute bottom-0 left-0 right-0 p-4' : 'flex-1 flex flex-col justify-center'}>
                    <span className={`label-tech mb-1 ${viewMode === 'grid' ? 'text-[color:var(--accent)]' : 'text-[color:var(--accent)]'}`}>
                      {product.category}
                    </span>
                    <h3 className={`font-tech font-semibold ${viewMode === 'grid' ? 'text-white' : 'text-[color:var(--text-primary)]'}`}>
                      {product.name}
                    </h3>
                    <p className={`font-future mt-1 ${viewMode === 'grid' ? 'text-[color:var(--accent)]' : 'text-[color:var(--accent)]'}`}>
                      ${product.price}
                    </p>
                  </div>
                  
                  {viewMode === 'list' && (
                    <div className="flex items-center">
                      <div className="flex h-10 w-10 items-center justify-center rounded-xl border border-[color:var(--line)] bg-white/5 text-[color:var(--text-secondary)] transition-all group-hover:bg-[color:var(--accent)] group-hover:text-[color:var(--accent-ink)]">
                        <ArrowRight className="w-5 h-5" />
                      </div>
                    </div>
                  )}
                </div>
              </div>
            ))
          ) : (
            <div className="panel-surface col-span-full rounded-3xl border-dashed px-6 py-14 text-center">
              <p className="label-tech text-[color:var(--accent)]">No pieces in this cut</p>
              <h3 className="mt-3 font-tech text-xl font-semibold tracking-wide text-[color:var(--text-primary)]">
                Nothing is hanging in this filter right now.
              </h3>
              <p className="body-sm mx-auto mt-3 max-w-md text-[color:var(--text-secondary)]">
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
