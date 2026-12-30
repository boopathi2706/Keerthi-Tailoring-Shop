import { Home, Sparkles, Scissors, Phone } from 'lucide-react';
import { useLocation, useNavigate } from 'react-router-dom';

const MOBILE_ITEMS = [
  { label: 'Home', icon: Home, path: '/', sectionId: null },
  { label: 'Collections', icon: Sparkles, path: '/collections', sectionId: null },
  { label: 'Our Craft', icon: Scissors, path: '/', sectionId: 'our-craft' },
  { label: 'Contact', icon: Phone, path: '/', sectionId: 'contact' },
];

export function MobileBottomNav() {
  const location = useLocation();
  const navigate = useNavigate();

  const handlePress = (path: string, sectionId: string | null) => {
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

  return (
    <div className="fixed bottom-0 left-0 right-0 z-50 md:hidden px-3 pb-safe pointer-events-none">
      <nav
        aria-label="Mobile bottom navigation"
        className="pointer-events-auto mx-auto mb-3 flex max-w-md items-center justify-around rounded-2xl border border-gold/20 bg-ivory/95 px-2 py-2 shadow-nav backdrop-blur-md"
      >
        {MOBILE_ITEMS.map((item) => {
          const Icon = item.icon;
          const isActive =
            item.sectionId === null && location.pathname === item.path;

          return (
            <button
              key={item.label}
              type="button"
              onClick={() => handlePress(item.path, item.sectionId)}
              className={`relative flex flex-1 flex-col items-center justify-center gap-1 rounded-xl py-1.5 transition-colors duration-200 ${
                isActive ? 'text-sage-dark' : 'text-charcoal-muted hover:text-charcoal'
              }`}
            >
              {isActive && (
                <span
                  className="absolute top-0 h-0.5 w-8 rounded-full bg-sage"
                  aria-hidden="true"
                />
              )}
              <Icon
                className={`h-5 w-5 transition-transform duration-200 ${
                  isActive ? 'scale-105 text-sage' : ''
                }`}
                strokeWidth={isActive ? 2.2 : 1.75}
              />
              <span className="text-[11px] font-medium tracking-wide">
                {item.label}
              </span>
            </button>
          );
        })}
      </nav>
    </div>
  );
}
