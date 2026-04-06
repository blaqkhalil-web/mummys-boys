import { useState, useEffect, useRef } from 'react';
import { Clock, DollarSign, Link2, Gift, Truck, Star, Check, ArrowRight } from 'lucide-react';
import { useToast } from '@/components/Toast';

const perks = [
  {
    icon: Clock,
    title: 'Early Access',
    description: '24 hours before public drops',
  },
  {
    icon: DollarSign,
    title: 'Member Pricing',
    description: '15% off everything, always',
  },
  {
    icon: Link2,
    title: 'Secret Drops',
    description: 'Exclusive limited releases',
  },
  {
    icon: Gift,
    title: 'Birthday Perks',
    description: 'Special gift on your day',
  },
  {
    icon: Truck,
    title: 'Free Shipping',
    description: 'On all orders, no minimum',
  },
  {
    icon: Star,
    title: 'VIP Events',
    description: 'Invites to launches & parties',
  },
];

export default function MembershipSection() {
  const [isVisible, setIsVisible] = useState(false);
  const [email, setEmail] = useState('');
  const [submitted, setSubmitted] = useState(false);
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

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (email) {
      setSubmitted(true);
      showToast('Welcome to the family!', 'success');
      setEmail('');
    }
  };

  return (
    <section
      ref={sectionRef}
      id="membership"
      className="relative py-24 bg-neutral-50 overflow-hidden"
    >
      {/* Background */}
      <div className="absolute inset-0 bg-grid-future opacity-50" />
      
      <div className="relative max-w-6xl mx-auto px-6 lg:px-8">
        {/* Header */}
        <div className={`text-center mb-16 transition-all duration-700 ${isVisible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-10'}`}>
          <span className="label-tech text-emerald-600 mb-4 block">Exclusive</span>
          <h2 className="display-section text-neutral-900 mb-4">Membership</h2>
          <p className="font-tech text-neutral-500 max-w-xl mx-auto tracking-wide">
            JOIN THE INNER CIRCLE. EARLY DROPS, SECRET LINKS, AND PERKS THAT ACTUALLY MATTER.
          </p>
        </div>

        {/* Perks Grid */}
        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-4 mb-16">
          {perks.map((perk, index) => (
            <div
              key={perk.title}
              className={`group p-6 bg-white rounded-2xl border border-neutral-100 hover:border-emerald-200 hover:shadow-lg transition-all duration-500 ${isVisible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-10'}`}
              style={{ transitionDelay: `${index * 100}ms` }}
            >
              <div className="w-12 h-12 bg-emerald-50 rounded-xl flex items-center justify-center mb-4 group-hover:bg-emerald-500 transition-colors">
                <perk.icon className="w-6 h-6 text-emerald-500 group-hover:text-white transition-colors" />
              </div>
              <h3 className="font-tech font-semibold text-lg text-neutral-900 mb-1 tracking-wide">
                {perk.title}
              </h3>
              <p className="body-sm text-neutral-500">
                {perk.description}
              </p>
            </div>
          ))}
        </div>

        {/* Form Card */}
        <div className={`max-w-md mx-auto transition-all duration-700 delay-500 ${isVisible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-10'}`}>
          <div className="bg-white rounded-3xl p-8 shadow-xl">
            {submitted ? (
              <div className="text-center py-8">
                <div className="w-16 h-16 bg-emerald-100 rounded-full flex items-center justify-center mx-auto mb-4">
                  <Check className="w-8 h-8 text-emerald-600" />
                </div>
                <h3 className="font-tech font-bold text-xl text-neutral-900 mb-2 tracking-wide">
                  YOU&apos;RE IN!
                </h3>
                <p className="body-sm text-neutral-500">
                  Welcome to the inner circle. Check your inbox for your welcome pack.
                </p>
              </div>
            ) : (
              <>
                <div className="text-center mb-6">
                  <h3 className="font-tech font-bold text-xl text-neutral-900 mb-1 tracking-wide">
                    Join the Dispatch
                  </h3>
                  <p className="body-sm text-neutral-500">
                    Drop alerts, studio notes, and first crack at the strongest denim before public release.
                  </p>
                </div>

                <form onSubmit={handleSubmit} className="space-y-4">
                  <input
                    type="email"
                    value={email}
                    onChange={(e) => setEmail(e.target.value)}
                    placeholder="Enter your email"
                    required
                    className="input-future"
                  />
                  <button type="submit" className="w-full btn-future">
                    <span className="flex items-center justify-center gap-2">
                      Get Early Access
                      <ArrowRight className="w-4 h-4" />
                    </span>
                  </button>
                </form>

                <p className="body-sm text-neutral-400 text-center mt-4">
                  No filler. Just product, process, and drop windows.
                </p>
              </>
            )}
          </div>
        </div>
      </div>
    </section>
  );
}
