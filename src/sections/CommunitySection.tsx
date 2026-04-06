import { useEffect, useRef, useState } from 'react';
import { Heart, MessageCircle, Share2, Upload, Camera } from 'lucide-react';
import { ugcPhotos } from '@/data/store';
import { useToast } from '@/components/Toast';

export default function CommunitySection() {
  const [isVisible, setIsVisible] = useState(false);
  const [likedPhotos, setLikedPhotos] = useState<Set<string>>(new Set());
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

  const toggleLike = (id: string) => {
    setLikedPhotos(prev => {
      const newSet = new Set(prev);
      if (newSet.has(id)) {
        newSet.delete(id);
        showToast('Removed from likes', 'info');
      } else {
        newSet.add(id);
        showToast('Added to likes', 'success');
      }
      return newSet;
    });
  };

  const handleSubmit = () => {
    const input = document.createElement('input');
    input.type = 'file';
    input.accept = 'image/*';
    input.onchange = () => {
      showToast('Photo queue opened. The team is reviewing fit pics for the next community rotation.', 'success');
    };
    input.click();
  };

  return (
    <section
      ref={sectionRef}
      id="community"
      className="relative py-24 bg-white overflow-hidden"
    >
      {/* Background */}
      <div className="absolute inset-0 bg-grid-future opacity-50" />
      
      <div className="relative max-w-7xl mx-auto px-6 lg:px-8">
        {/* Header */}
        <div className={`flex flex-col md:flex-row md:items-end md:justify-between mb-12 transition-all duration-700 ${isVisible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-10'}`}>
          <div>
            <div className="inline-flex items-center gap-2 px-4 py-2 bg-emerald-500 rounded-lg mb-4">
              <Camera className="w-4 h-4 text-white" />
              <span className="label-tech text-white">Community</span>
            </div>
            <h2 className="display-section text-neutral-900">Community Picks</h2>
            <p className="font-tech text-neutral-500 mt-2 tracking-wide">
              AFTER-DARK FIT CHECKS, DENIM CLOSE-UPS, AND FLASH-LIT PROOF THE CLOTHES HIT OFF THE RAIL.
            </p>
          </div>
          
          <button
            onClick={handleSubmit}
            className="btn-future mt-6 md:mt-0"
          >
            <span className="flex items-center gap-2">
              <Upload className="w-4 h-4" />
              Submit Photo
            </span>
          </button>
        </div>

        {/* Photo Grid */}
        <div className="grid grid-cols-2 md:grid-cols-3 gap-4">
          {ugcPhotos.map((photo, index) => (
            <div
              key={photo.id}
              className={`group relative aspect-square rounded-2xl overflow-hidden cursor-pointer transition-all duration-700 ${isVisible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-10'}`}
              style={{ transitionDelay: `${index * 100}ms` }}
            >
              <img
                src={photo.image}
                alt={`Photo by ${photo.username}`}
                className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-700"
              />
              
              {/* Overlay */}
              <div className="absolute inset-0 bg-gradient-to-t from-black/70 via-transparent to-transparent opacity-0 group-hover:opacity-100 transition-opacity" />
              
              {/* Actions */}
              <div className="absolute bottom-0 left-0 right-0 p-4 flex items-center justify-between opacity-0 group-hover:opacity-100 transition-all translate-y-2 group-hover:translate-y-0">
                <div className="flex items-center gap-2">
                  <button 
                    onClick={(e) => {
                      e.stopPropagation();
                      toggleLike(photo.id);
                    }}
                    className={`p-2 rounded-xl transition-all ${
                      likedPhotos.has(photo.id)
                        ? 'bg-red-500 text-white'
                        : 'bg-white/20 text-white hover:bg-white/30'
                    }`}
                  >
                    <Heart className={`w-4 h-4 ${likedPhotos.has(photo.id) ? 'fill-current' : ''}`} />
                  </button>
                  <button 
                    onClick={(e) => {
                      e.stopPropagation();
                      showToast('Caption locked. Community picks stay visual-first.', 'info');
                    }}
                    className="p-2 rounded-xl bg-white/20 text-white hover:bg-white/30 transition-all"
                  >
                    <MessageCircle className="w-4 h-4" />
                  </button>
                  <button 
                    onClick={(e) => {
                      e.stopPropagation();
                      if (navigator.share) {
                        navigator.share({
                          title: 'MUMMY\'S BOYS fit check',
                          url: window.location.href,
                        });
                      } else {
                        navigator.clipboard?.writeText(window.location.href);
                        showToast('Look linked. Pass it on.', 'success');
                      }
                    }}
                    className="p-2 rounded-xl bg-white/20 text-white hover:bg-white/30 transition-all"
                  >
                    <Share2 className="w-4 h-4" />
                  </button>
                </div>
                
                {photo.username && (
                  <span className="text-white font-tech text-sm">
                    {photo.username}
                  </span>
                )}
              </div>
            </div>
          ))}
        </div>

        {/* Stats */}
        <div className={`mt-12 flex flex-wrap justify-center gap-8 md:gap-12 transition-all duration-700 delay-500 ${isVisible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-10'}`}>
          <div className="text-center">
            <p className="font-future text-3xl text-emerald-600">2.5K</p>
            <p className="label-tech text-neutral-400 mt-1">Fit Checks</p>
          </div>
          <div className="text-center">
            <p className="font-future text-3xl text-emerald-600">15K</p>
            <p className="label-tech text-neutral-400 mt-1">Saves</p>
          </div>
          <div className="text-center">
            <p className="font-future text-3xl text-emerald-600">500+</p>
            <p className="label-tech text-neutral-400 mt-1">Night Owls</p>
          </div>
        </div>
      </div>
    </section>
  );
}
