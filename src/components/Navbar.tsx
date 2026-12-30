import { useEffect, useState } from 'react';
import { Link, useLocation, useNavigate } from 'react-router-dom';
import { BrandLogo } from './BrandLogo';
import { Button } from './Button';

const NAV_ITEMS = [
  { label: 'Home', path: '/', sectionId: null },
  { label: 'Collections', path: '/collections', sectionId: null },
  { label: 'Our Craft', path: '/', sectionId: 'our-craft' },
  { label: 'About', path: '/', sectionId: 'about' },
];

export function Navbar() {
  const [isScrolled, setIsScrolled] = useState(false);
  const location = useLocation();
  const navigate = useNavigate();

  useEffect(() => {
    const onScroll = () => {
      setIsScrolled(window.scrollY > 36);
    };
    onScroll();
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  const handleNavClick = (path: string, sectionId: string | null) => {
    if (!sectionId) {
      navigate(path);
      if (path === location.pathname) {
        window.scrollTo({ top: 0, behavior: 'smooth' });
      }
      return;
    }

    if (location.pathname !== '/') {
      navigate(`/#${sectionId}`);
      return;
    }

    const el = document.getElementById(sectionId);
    if (el) {
      el.scrollIntoView({ behavior: 'smooth', block: 'start' });
    }
  };

  const isCollectionPage = location.pathname === '/collections';
  const showSolidNav = isScrolled || isCollectionPage;

  return (
    <header
      className={`fixed top-0 left-0 right-0 z-40 transition-all duration-300 ${
        showSolidNav
          ? 'bg-ivory/95 backdrop-blur-md border-b border-gold/15 shadow-sm py-3'
          : 'bg-transparent py-4 md:py-5'
      }`}
    >
      <div className="mx-auto flex max-w-7xl items-center justify-between px-4 sm:px-6 lg:px-8">
        {/* Left: Logo */}
        <Link
          to="/"
          onClick={() => window.scrollTo({ top: 0, behavior: 'smooth' })}
          className="flex items-center focus:outline-none focus-visible:ring-2 focus-visible:ring-sage rounded-lg"
          aria-label="Keerthi Tailoring Shop Home"
        >
          <BrandLogo size="md" />
        </Link>

        {/* Center: Desktop Navigation */}
        <nav
          aria-label="Primary navigation"
          className="hidden md:flex items-center gap-8"
        >
          {NAV_ITEMS.map((item) => {
            const isActive =
              item.sectionId === null && location.pathname === item.path;

            return (
              <button
                key={item.label}
                type="button"
                onClick={() => handleNavClick(item.path, item.sectionId)}
                className={`relative py-1 text-sm font-medium tracking-wide transition-colors duration-200 ${
                  isActive
                    ? 'text-charcoal'
                    : 'text-charcoal-muted hover:text-charcoal'
                }`}
              >
                {item.label}
                {isActive && (
                  <span
                    className="absolute bottom-0 left-0 right-0 h-0.5 rounded-full bg-sage"
                    aria-hidden="true"
                  />
                )}
              </button>
            );
          })}
        </nav>

        {/* Right: Contact Us CTA */}
        <div className="flex items-center gap-3">
          <Button
            variant="sage"
            size="sm"
            onClick={() => handleNavClick('/', 'contact')}
            className="hidden sm:inline-flex"
          >
            Contact Us
          </Button>
          <Button
            variant="sage"
            size="sm"
            onClick={() => navigate('/collections')}
            className="sm:hidden"
          >
            Collections
          </Button>
        </div>
      </div>
    </header>
  );
}
