import { useEffect, useRef, useState } from 'react';
import { Instagram, Twitter, Youtube, Mail } from 'lucide-react';
import { useToast } from '@/components/Toast';

const socialLinks = [
  { icon: Instagram, label: 'Instagram', href: '#community' },
  { icon: Twitter, label: 'Dispatch', href: '#membership' },
  { icon: Youtube, label: 'Studio Notes', href: '#mag-rack' },
];

const footerLinks = [
  { label: 'Shop', href: '#shop-vibe' },
  { label: 'Drops', href: '#daily-drops' },
  { label: 'Editorial', href: '#editorial' },
  { label: 'Art', href: '#art-prints' },
  { label: 'Community', href: '#community' },
];

const legalLinks = [
  { label: 'Shipping', href: '#membership' },
  { label: 'Returns', href: '#membership' },
  { label: 'Privacy', href: '#membership' },
  { label: 'Terms', href: '#membership' },
];

export default function FooterSection() {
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

  const handleLinkClick = (e: React.MouseEvent, href: string, label: string) => {
    if (href.startsWith('#')) {
      const element = document.getElementById(href.slice(1));
      if (element) {
        element.scrollIntoView({ behavior: 'smooth' });
      }
      return;
    }

    e.preventDefault();
    showToast(`${label} details are routed through the membership dispatch in this preview.`, 'info');
  };

  return (
    <footer ref={sectionRef} id="footer" className="section-ink relative overflow-hidden py-16 md:py-24">
      <div className="absolute inset-0 bg-grid-future opacity-20" />

      <div className="relative mx-auto max-w-6xl px-6 lg:px-8">
        <div className={`mb-12 transition-all duration-700 ${isVisible ? 'translate-y-0 opacity-100' : 'translate-y-10 opacity-0'}`}>
          <span className="logo-text text-2xl text-white">
            mummy&apos;s<span className="text-[color:var(--accent)]">boys</span>
          </span>
        </div>

        <div className={`mb-12 grid gap-12 transition-all duration-700 delay-100 md:grid-cols-4 ${isVisible ? 'translate-y-0 opacity-100' : 'translate-y-10 opacity-0'}`}>
          <div className="md:col-span-2">
            <p className="mb-6 max-w-sm font-tech tracking-wide text-white/62">
              Premium grime, after-dark denim, and studio-shot product stories. Built with showroom energy and street-level edge.
            </p>

            <a href="mailto:studio@mummysboys.world" className="inline-flex items-center gap-2 text-white/62 transition-colors hover:text-[color:var(--accent)]">
              <Mail className="h-4 w-4" />
              <span className="body-sm">studio@mummysboys.world</span>
            </a>
          </div>

          <div>
            <h3 className="label-tech mb-4 text-white/38">Navigate</h3>
            <ul className="space-y-3">
              {footerLinks.map((link) => (
                <li key={link.label}>
                  <a
                    href={link.href}
                    onClick={(e) => handleLinkClick(e, link.href, link.label)}
                    className="font-tech tracking-wide text-white/62 transition-colors hover:text-white"
                  >
                    {link.label}
                  </a>
                </li>
              ))}
            </ul>
          </div>

          <div>
            <h3 className="label-tech mb-4 text-white/38">Legal</h3>
            <ul className="space-y-3">
              {legalLinks.map((link) => (
                <li key={link.label}>
                  <a
                    href={link.href}
                    onClick={(e) => handleLinkClick(e, link.href, link.label)}
                    className="font-tech tracking-wide text-white/62 transition-colors hover:text-white"
                  >
                    {link.label}
                  </a>
                </li>
              ))}
            </ul>
          </div>
        </div>

        <div className={`mb-8 h-px bg-white/10 transition-all duration-700 delay-200 ${isVisible ? 'opacity-100' : 'opacity-0'}`} />

        <div className={`flex flex-col items-center justify-between gap-6 transition-all duration-700 delay-300 md:flex-row ${isVisible ? 'translate-y-0 opacity-100' : 'translate-y-10 opacity-0'}`}>
          <p className="body-sm text-white/44">&copy; 2026 MUMMY&apos;S BOYS. Denim after dark.</p>

          <div className="flex items-center gap-3">
            {socialLinks.map((social) => (
              <a
                key={social.label}
                href={social.href}
                onClick={(e) => handleLinkClick(e, social.href, social.label)}
                className="flex h-10 w-10 items-center justify-center rounded-xl bg-white/5 text-white/62 transition-all hover:bg-[color:var(--accent)] hover:text-[color:var(--accent-ink)]"
                aria-label={social.label}
              >
                <social.icon className="h-5 w-5" />
              </a>
            ))}
          </div>
        </div>
      </div>
    </footer>
  );
}
