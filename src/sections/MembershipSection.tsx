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
      className="relative overflow-hidden py-24"
    >
      {/* Background */}
      <div className="absolute inset-0 bg-grid-future opacity-50" />
      
      <div className="relative max-w-6xl mx-auto px-6 lg:px-8">
        {/* Header */}
        <div className={`text-center mb-16 transition-all duration-700 ${isVisible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-10'}`}>
          <span className="label-tech mb-4 block text-[color:var(--accent)]">Exclusive</span>
          <h2 className="display-section mb-4 text-[color:var(--text-primary)]">Membership</h2>
          <p className="mx-auto max-w-xl font-tech tracking-wide text-[color:var(--text-secondary)]">
            JOIN THE INNER CIRCLE. EARLY DROPS, SECRET LINKS, AND PERKS THAT ACTUALLY MATTER.
          </p>
        </div>

        {/* Perks Grid */}
        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-4 mb-16">
          {perks.map((perk, index) => (
            <div
              key={perk.title}
              className={`panel-surface group rounded-2xl p-6 transition-all duration-500 hover:-translate-y-1 hover:shadow-lg ${isVisible ? 'translate-y-0 opacity-100' : 'translate-y-10 opacity-0'}`}
              style={{ transitionDelay: `${index * 100}ms` }}
            >
              <div className="mb-4 flex h-12 w-12 items-center justify-center rounded-xl bg-[color:var(--accent-wash)] transition-colors group-hover:bg-[color:var(--accent)]">
                <perk.icon className="h-6 w-6 text-[color:var(--accent)] transition-colors group-hover:text-[color:var(--accent-ink)]" />
              </div>
              <h3 className="mb-1 font-tech text-lg font-semibold tracking-wide text-[color:var(--text-primary)]">
                {perk.title}
              </h3>
              <p className="body-sm text-[color:var(--text-secondary)]">
                {perk.description}
              </p>
            </div>
          ))}
        </div>

        {/* Form Card */}
        <div className={`max-w-md mx-auto transition-all duration-700 delay-500 ${isVisible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-10'}`}>
          <div className="panel-surface-strong rounded-3xl p-8">
            {submitted ? (
              <div className="text-center py-8">
                <div className="mx-auto mb-4 flex h-16 w-16 items-center justify-center rounded-full bg-[color:var(--accent-wash)]">
                  <Check className="h-8 w-8 text-[color:var(--accent)]" />
                </div>
                <h3 className="mb-2 font-tech text-xl font-bold tracking-wide text-[color:var(--text-primary)]">
                  YOU&apos;RE IN!
                </h3>
                <p className="body-sm text-[color:var(--text-secondary)]">
                  Welcome to the inner circle. Check your inbox for your welcome pack.
                </p>
              </div>
            ) : (
              <>
                <div className="text-center mb-6">
                  <h3 className="mb-1 font-tech text-xl font-bold tracking-wide text-[color:var(--text-primary)]">
                    Join the Dispatch
                  </h3>
                  <p className="body-sm text-[color:var(--text-secondary)]">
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

                <p className="body-sm mt-4 text-center text-[color:var(--text-muted)]">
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
