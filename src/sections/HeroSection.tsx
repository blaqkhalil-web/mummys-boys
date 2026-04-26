import { useRef, useState } from 'react';
import { ArrowRight, Zap, TrendingUp, Sparkles } from 'lucide-react';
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
    <section ref={sectionRef} id="hero" className="relative min-h-screen overflow-hidden bg-grid-future">
      <div className="pointer-events-none absolute inset-0">
        <div className="absolute left-[8%] top-24 h-64 w-64 rounded-full bg-[color:var(--accent-wash-strong)] blur-3xl" />
        <div className="absolute right-[6%] top-[24%] h-72 w-72 rounded-full bg-[#ff8f56]/20 blur-3xl" />
        <div className="absolute bottom-[8%] left-1/2 h-56 w-[36rem] -translate-x-1/2 rounded-full bg-white/8 blur-3xl" />
        <div className="scan-line" />
      </div>

      <div className="relative mx-auto max-w-7xl px-6 pb-20 pt-32 lg:px-8">
        <div className="grid min-h-[78vh] items-center gap-14 lg:grid-cols-[1.05fr_0.95fr] lg:gap-20">
          <div className={`transition-all duration-1000 ${isVisible ? 'translate-y-0 opacity-100' : 'translate-y-10 opacity-0'}`}>
            <div className="eyebrow-pill mb-7">
              <Zap className="h-4 w-4 text-[color:var(--accent-strong)]" />
              <span className="label-tech text-[color:var(--text-secondary)]">Upcoming Drip Preview</span>
            </div>

            <p className="mb-4 max-w-md font-mono-tech text-[11px] uppercase tracking-[0.38em] text-[color:var(--text-muted)]">
              Streetwear showroom / coded after dark / pressure-tested for the next drop
            </p>

            <h1 className="display-hero mb-2 text-[color:var(--text-primary)]">Mummy&apos;s</h1>
            <h1 className="display-hero text-gradient mb-7">Boys</h1>

            <p className="max-w-xl font-tech text-lg leading-8 text-[color:var(--text-secondary)]">
              Built darker, louder, and cleaner for the next run. The new visual language pushes the grid,
              glow, and placeholder system so upcoming drips still feel premium before the final assets land.
            </p>

            <div className="mt-10 flex flex-wrap gap-4">
              <button onClick={() => onProductClick(featuredProduct)} className="btn-future">
                <span className="flex items-center gap-2">
                  Open the Drip
                  <ArrowRight className="h-4 w-4" />
                </span>
              </button>
              <button
                onClick={() => document.getElementById('shop-vibe')?.scrollIntoView({ behavior: 'smooth' })}
                className="btn-future-outline"
              >
                Explore the Rail
              </button>
            </div>

            <div className="mt-12 grid gap-4 sm:grid-cols-3">
              {[
                ['50+', 'Drops staged'],
                ['10K', 'Early members'],
                ['24H', 'Typical sellout'],
              ].map(([value, label]) => (
                <div key={label} className="panel-surface rounded-[1.5rem] px-5 py-5">
                  <p className="font-future text-4xl leading-none text-[color:var(--accent)]">{value}</p>
                  <p className="mt-2 font-mono-tech text-[11px] uppercase tracking-[0.28em] text-[color:var(--text-muted)]">
                    {label}
                  </p>
                </div>
              ))}
            </div>
          </div>

          <div className={`relative transition-all delay-200 duration-1000 ${isVisible ? 'translate-x-0 opacity-100' : 'translate-x-10 opacity-0'}`}>
            <div
              className="group relative mx-auto max-w-xl cursor-pointer"
              onClick={() => onProductClick(featuredProduct)}
            >
              <div className="corner-tl" />
              <div className="corner-tr" />
              <div className="corner-bl" />
              <div className="corner-br" />

              <div className="absolute -inset-8 rounded-[2rem] bg-[radial-gradient(circle_at_top,rgba(184,255,125,0.24),transparent_48%),radial-gradient(circle_at_bottom_right,rgba(255,143,86,0.22),transparent_36%)] blur-2xl" />

              <div className="panel-surface-strong relative overflow-hidden rounded-[2rem] p-3">
                <div className="placeholder-shell relative aspect-[4/5] overflow-hidden rounded-[1.5rem] border border-white/10">
                  <img
                    src={featuredProduct.image}
                    alt={featuredProduct.name}
                    className="h-full w-full object-cover opacity-95 transition-transform duration-700 group-hover:scale-[1.03]"
                  />
                  <div className="absolute inset-0 bg-[linear-gradient(180deg,rgba(5,5,7,0.04),rgba(5,5,7,0.68))]" />

                  <div className="absolute left-5 right-5 top-5 flex items-center justify-between">
                    <div className="rounded-full border border-white/10 bg-black/35 px-3 py-2 backdrop-blur">
                      <p className="placeholder-copy text-[10px] text-white/72">Season Teaser</p>
                    </div>
                    <div className="rounded-full border border-[color:var(--accent)]/40 bg-[color:var(--accent-wash)] px-3 py-2 backdrop-blur">
                      <p className="placeholder-copy text-[10px] text-[color:var(--accent)]">Grip Up</p>
                    </div>
                  </div>

                  <div className="absolute bottom-0 left-0 right-0 p-6">
                    <div className="mb-3 flex items-center gap-2">
                      <Sparkles className="h-4 w-4 text-[color:var(--accent)]" />
                      <span className="label-tech text-[color:var(--accent)]">Placeholder for incoming visuals</span>
                    </div>
                    <div className="grid gap-4 sm:grid-cols-[1fr_auto] sm:items-end">
                      <div>
                        <p className="font-tech text-sm uppercase tracking-[0.28em] text-white/58">Featured Product</p>
                        <p className="mt-1 font-tech text-2xl font-semibold text-white">{featuredProduct.name}</p>
                      </div>
                      <div className="text-left sm:text-right">
                        <div className="mb-2 flex items-center gap-2 sm:justify-end">
                          <TrendingUp className="h-4 w-4 text-[color:var(--accent)]" />
                          <span className="label-tech text-[color:var(--accent)]">Trending now</span>
                        </div>
                        <p className="font-future text-4xl text-white">${featuredProduct.price}</p>
                      </div>
                    </div>
                  </div>
                </div>

                <div className="mt-4 grid gap-3 sm:grid-cols-3">
                  {[
                    'Placeholder art built for upcoming drips',
                    'Grid and glow tuned for dark mode',
                    'Preview cards ready for product swaps',
                  ].map((note) => (
                    <div key={note} className="rounded-2xl border border-white/10 bg-black/20 px-4 py-3 backdrop-blur">
                      <p className="font-tech text-sm leading-6 text-white/74">{note}</p>
                    </div>
                  ))}
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
