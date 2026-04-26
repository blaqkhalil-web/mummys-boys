import { useEffect, useRef, useState } from 'react';
import { ArrowRight, BookOpen, ExternalLink } from 'lucide-react';
import { magazines } from '@/data/store';
import { useToast } from '@/components/Toast';

export default function MagRackSection() {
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
      id="mag-rack"
      className="relative overflow-hidden py-24"
    >
      {/* Background */}
      <div className="absolute inset-0 bg-grid-future opacity-50" />
      
      <div className="relative max-w-7xl mx-auto px-6 lg:px-8">
        {/* Header */}
        <div className={`flex flex-col md:flex-row md:items-end md:justify-between mb-12 transition-all duration-700 ${isVisible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-10'}`}>
          <div>
            <div className="eyebrow-pill mb-4">
              <BookOpen className="h-4 w-4 text-[color:var(--accent-strong)]" />
              <span className="label-tech text-[color:var(--text-secondary)]">Reads</span>
            </div>
            <h2 className="display-section text-[color:var(--text-primary)]">Mag Rack</h2>
            <p className="mt-2 font-tech tracking-wide text-[color:var(--text-secondary)]">
              STUDIO REPORTS, FIT NOTES, AND PRODUCT STORYLINES CUT FROM THE SAME RAIL AS THE CLOTHES.
            </p>
          </div>
          
          <button
            onClick={() => {
              document.getElementById('membership')?.scrollIntoView({ behavior: 'smooth' });
              showToast('Archive requests route through the list. Join for first access to long-form drops.', 'info');
            }}
            className="btn-future-outline mt-6 md:mt-0"
          >
            <span className="flex items-center gap-2">
              Get Archive Access
              <ArrowRight className="w-4 h-4" />
            </span>
          </button>
        </div>

        {/* Magazines */}
        <div className="grid md:grid-cols-3 gap-8">
          {magazines.map((mag, index) => (
            <div
              key={mag.id}
              className={`group cursor-pointer transition-all duration-700 ${isVisible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-10'}`}
              style={{ transitionDelay: `${index * 150}ms` }}
            >
              <div className="panel-surface relative aspect-[3/4] overflow-hidden rounded-2xl transition-all duration-500 hover:-translate-y-2 hover:shadow-2xl">
                <img
                  src={mag.image}
                  alt={mag.title}
                  className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-700"
                />
                
                {/* Overlay */}
                <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-black/40 to-transparent opacity-0 group-hover:opacity-100 transition-opacity" />
                
                {/* Content */}
                <div className="absolute bottom-0 left-0 right-0 p-6 translate-y-4 opacity-0 group-hover:translate-y-0 group-hover:opacity-100 transition-all">
                  <p className="label-tech text-emerald-400 mb-2">
                    {mag.issue}
                  </p>
                  <h3 className="font-tech font-bold text-xl text-white mb-4">
                    {mag.title}
                  </h3>
                  <button 
                    onClick={(e) => {
                      e.stopPropagation();
                      showToast(`Now reading: ${mag.title}`, 'success');
                    }}
                    className="inline-flex items-center gap-2 rounded-full bg-[color:var(--accent)] px-4 py-2 text-sm font-tech text-[color:var(--accent-ink)] transition-colors hover:brightness-105"
                  >
                    Read Now
                    <ExternalLink className="w-4 h-4" />
                  </button>
                </div>
              </div>
              
              {/* Title Below */}
              <div className="mt-4 text-center">
                <h3 className="font-tech text-lg font-semibold text-[color:var(--text-primary)] transition-colors group-hover:text-[color:var(--accent)]">
                  {mag.title}
                </h3>
                <p className="label-tech mt-1 text-[color:var(--text-muted)]">
                  {mag.issue}
                </p>
              </div>
            </div>
          ))}
        </div>

        {/* Subscribe CTA */}
        <div className={`mt-16 text-center transition-all duration-700 delay-500 ${isVisible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-10'}`}>
          <p className="mb-4 font-tech tracking-wide text-[color:var(--text-secondary)]">
            WANT THE PROCESS NOTES, NOT JUST THE PRODUCT SHOT?
          </p>
          <button 
            onClick={() => document.getElementById('membership')?.scrollIntoView({ behavior: 'smooth' })}
            className="btn-future"
          >
            Join the Dispatch
          </button>
        </div>
      </div>
    </section>
  );
}
