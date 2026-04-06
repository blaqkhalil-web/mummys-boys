import { useEffect, useRef, useState } from 'react';
import { ArrowRight, BookOpen } from 'lucide-react';
import { editorialStories } from '@/data/store';
import { useToast } from '@/components/Toast';

export default function EditorialSection() {
  const [isVisible, setIsVisible] = useState(false);
  const sectionRef = useRef<HTMLElement>(null);
  const { showToast } = useToast();
  const featuredStory = editorialStories[1];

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
      id="editorial"
      className="relative py-24 bg-neutral-900 overflow-hidden"
    >
      {/* Background */}
      <div className="absolute inset-0 bg-grid-future opacity-20" />
      <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[800px] h-[800px] bg-emerald-500/10 rounded-full blur-3xl" />

      <div className="relative max-w-6xl mx-auto px-6 lg:px-8">
        <div className={`bg-white rounded-3xl overflow-hidden shadow-2xl transition-all duration-1000 ${isVisible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-10'}`}>
          <div className="grid md:grid-cols-2">
            {/* Image */}
            <div className="relative aspect-[4/3] md:aspect-auto">
              <img
                src={featuredStory.image}
                alt={featuredStory.title}
                className="w-full h-full object-cover"
              />
              <div className="absolute inset-0 bg-gradient-to-r from-transparent to-black/20 md:bg-gradient-to-l" />
              
              {/* Badge */}
              <div className="absolute top-6 left-6">
                <span className="inline-flex items-center gap-2 px-4 py-2 bg-emerald-500 text-white label-tech rounded-lg">
                  <BookOpen className="w-4 h-4" />
                  Editorial
                </span>
              </div>
            </div>

            {/* Content */}
            <div className="p-8 md:p-12 flex flex-col justify-center">
              <span className="label-tech text-emerald-600 mb-4">Spotlight</span>
              
              <h2 className="display-section text-neutral-900 mb-4">
                {featuredStory.title}
              </h2>
              
              <p className="font-tech text-neutral-500 tracking-wide mb-4">
                {featuredStory.kicker.toUpperCase()}
              </p>
              
              <p className="body-sm text-neutral-400 mb-8">
                {featuredStory.description}
              </p>

              <div className="flex flex-wrap gap-3">
                <button 
                  onClick={() => {
                    document.getElementById('mag-rack')?.scrollIntoView({ behavior: 'smooth' });
                    showToast('Field notes below. Keep scrolling for the full process edit.', 'info');
                  }}
                  className="btn-future"
                >
                  <span className="flex items-center gap-2">
                    Read the Notes
                    <ArrowRight className="w-4 h-4" />
                  </span>
                </button>
                <button 
                  onClick={() => {
                    document.getElementById('community')?.scrollIntoView({ behavior: 'smooth' });
                    showToast('Lookbook moodboard is live in community picks.', 'success');
                  }}
                  className="btn-future-ghost"
                >
                  View the Moodboard
                </button>
              </div>

              {/* Author */}
              <div className="mt-8 pt-6 border-t border-neutral-100">
                <p className="body-sm text-neutral-400">
                  Shot on direct flash in the studio. Denim, trims, and finish work by <span className="text-emerald-600 font-medium">MUMMY&apos;S BOYS</span>.
                </p>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
