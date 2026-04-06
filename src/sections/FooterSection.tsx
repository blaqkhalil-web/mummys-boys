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
    } else {
      e.preventDefault();
      showToast(`${label} details are routed through the membership dispatch in this preview.`, 'info');
    }
  };

  return (
    <footer
      ref={sectionRef}
      id="footer"
      className="relative py-16 md:py-24 bg-neutral-900 overflow-hidden"
    >
      {/* Background */}
      <div className="absolute inset-0 bg-grid-future opacity-20" />

      <div className="relative max-w-6xl mx-auto px-6 lg:px-8">
        {/* Logo */}
        <div className={`mb-12 transition-all duration-700 ${isVisible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-10'}`}>
          <span className="logo-text text-2xl text-white">
            mummy&apos;s<span className="text-emerald-500">boys</span>
          </span>
        </div>

        {/* Grid */}
        <div className={`grid md:grid-cols-4 gap-12 mb-12 transition-all duration-700 delay-100 ${isVisible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-10'}`}>
          {/* Brand */}
          <div className="md:col-span-2">
            <p className="font-tech text-neutral-400 mb-6 max-w-sm tracking-wide">
              Premium grime, after-dark denim, and studio-shot product stories. Built with showroom energy and street-level edge.
            </p>
            
            <a 
              href="mailto:studio@mummysboys.world"
              className="inline-flex items-center gap-2 text-neutral-400 hover:text-emerald-400 transition-colors"
            >
              <Mail className="w-4 h-4" />
              <span className="body-sm">studio@mummysboys.world</span>
            </a>
          </div>

          {/* Navigate */}
          <div>
            <h3 className="label-tech text-neutral-500 mb-4">Navigate</h3>
            <ul className="space-y-3">
              {footerLinks.map((link) => (
                <li key={link.label}>
                  <a
                    href={link.href}
                    onClick={(e) => handleLinkClick(e, link.href, link.label)}
                    className="font-tech text-neutral-400 hover:text-white transition-colors tracking-wide"
                  >
                    {link.label}
                  </a>
                </li>
              ))}
            </ul>
          </div>

          {/* Legal */}
          <div>
            <h3 className="label-tech text-neutral-500 mb-4">Legal</h3>
            <ul className="space-y-3">
              {legalLinks.map((link) => (
                <li key={link.label}>
                  <a
                    href={link.href}
                    onClick={(e) => handleLinkClick(e, link.href, link.label)}
                    className="font-tech text-neutral-400 hover:text-white transition-colors tracking-wide"
                  >
                    {link.label}
                  </a>
                </li>
              ))}
            </ul>
          </div>
        </div>

        {/* Divider */}
        <div className={`h-px bg-neutral-800 mb-8 transition-all duration-700 delay-200 ${isVisible ? 'opacity-100' : 'opacity-0'}`} />

        {/* Bottom */}
        <div className={`flex flex-col md:flex-row items-center justify-between gap-6 transition-all duration-700 delay-300 ${isVisible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-10'}`}>
          <p className="body-sm text-neutral-500">
            © 2026 MUMMY&apos;S BOYS. Denim after dark.
          </p>

          {/* Social */}
          <div className="flex items-center gap-3">
            {socialLinks.map((social) => (
              <a
                key={social.label}
                href={social.href}
                onClick={(e) => handleLinkClick(e, social.href, social.label)}
                className="w-10 h-10 rounded-xl bg-neutral-800 flex items-center justify-center text-neutral-400 hover:bg-emerald-500 hover:text-white transition-all"
                aria-label={social.label}
              >
                <social.icon className="w-5 h-5" />
              </a>
            ))}
          </div>
        </div>
      </div>
    </footer>
  );
}
