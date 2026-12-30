import { Link, useLocation, useNavigate } from 'react-router-dom';
import { MapPin, Phone, Mail, Clock } from 'lucide-react';
import { BrandLogo } from './BrandLogo';

export function Footer() {
  const location = useLocation();
  const navigate = useNavigate();

  const handleSectionLink = (sectionId: string) => {
    if (location.pathname !== '/') {
      navigate(`/#${sectionId}`);
      return;
    }
    const el = document.getElementById(sectionId);
    if (el) {
      el.scrollIntoView({ behavior: 'smooth', block: 'start' });
    }
  };

  return (
    <footer
      id="contact"
      className="border-t border-gold/20 bg-ivory-warm pt-16 pb-28 md:pb-12 text-charcoal"
    >
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 gap-10 md:grid-cols-12">
          {/* Brand column */}
          <div className="md:col-span-5 space-y-4">
            <BrandLogo size="lg" />
            <p className="max-w-sm text-sm leading-relaxed text-charcoal-muted">
              Keerthi Tailoring Shop is a bespoke women&apos;s blouse boutique
              where traditional Indian craftsmanship meets contemporary
              silhouettes and an effortless, tailored fit.
            </p>
          </div>

          {/* Navigation column */}
          <div className="md:col-span-3 space-y-4">
            <h3 className="font-editorial text-lg font-semibold text-charcoal">
              Explore
            </h3>
            <ul className="space-y-2.5 text-sm text-charcoal-muted">
              <li>
                <Link
                  to="/"
                  onClick={() => window.scrollTo({ top: 0, behavior: 'smooth' })}
                  className="hover:text-gold transition-colors"
                >
                  Home
                </Link>
              </li>
              <li>
                <Link
                  to="/collections"
                  className="hover:text-gold transition-colors"
                >
                  Designer Collections
                </Link>
              </li>
              <li>
                <button
                  type="button"
                  onClick={() => handleSectionLink('our-craft')}
                  className="hover:text-gold transition-colors"
                >
                  Our Craft
                </button>
              </li>
              <li>
                <button
                  type="button"
                  onClick={() => handleSectionLink('about')}
                  className="hover:text-gold transition-colors"
                >
                  Brand Story
                </button>
              </li>
            </ul>
          </div>

          {/* Contact column */}
          <div className="md:col-span-4 space-y-4">
            <h3 className="font-editorial text-lg font-semibold text-charcoal">
              Visit the Boutique
            </h3>
            <ul className="space-y-3 text-sm text-charcoal-muted">
              <li className="flex items-start gap-3">
                <MapPin className="mt-0.5 h-4 w-4 shrink-0 text-gold" />
                <span>Boutique Address Placeholder, Main Road, City</span>
              </li>
              <li className="flex items-center gap-3">
                <Phone className="h-4 w-4 shrink-0 text-gold" />
                <span>+91 98765 43210</span>
              </li>
              <li className="flex items-center gap-3">
                <Mail className="h-4 w-4 shrink-0 text-gold" />
                <span>hello@keerthitailoring.com</span>
              </li>
              <li className="flex items-center gap-3">
                <Clock className="h-4 w-4 shrink-0 text-gold" />
                <span>Mon – Sat: 10:00 AM – 8:00 PM</span>
              </li>
            </ul>
          </div>
        </div>

        <div className="mt-12 flex flex-col items-center justify-between gap-4 border-t border-gold/15 pt-8 text-xs text-charcoal-muted sm:flex-row">
          <p>
            &copy; {new Date().getFullYear()} Keerthi Tailoring Shop. All rights
            reserved.
          </p>
          <p className="tracking-wide text-gold">
            Crafted with Passion &amp; Precision
          </p>
        </div>
      </div>
    </footer>
  );
}
