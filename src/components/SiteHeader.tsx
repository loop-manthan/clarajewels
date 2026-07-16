import { useState } from 'react';
import { NavLink } from 'react-router-dom';

const navItems = [
  { label: 'Home', to: '/' },
  { label: 'Collection', to: '/collection' },
  { label: 'About Us', to: '/about' },
  { label: 'Login', to: '/auth' }
];

type Props = {
  currentPath?: string;
};

export default function SiteHeader({ currentPath }: Props) {
  const [menuOpen, setMenuOpen] = useState(false);

  return (
    <header className="sticky top-0 z-50 bg-white border-b border-blush-100 transition-all duration-300">
      <div className="mx-auto flex max-w-7xl items-center justify-between px-4 py-5 sm:px-6 lg:px-8">
        <NavLink to="/" className="text-2xl font-serif font-bold tracking-wide text-ink hover:text-charcoal transition-colors">
          Clara Jewels
        </NavLink>

        <nav className="hidden items-center gap-10 md:flex">
          {navItems.map((item) => (
            <NavLink
              key={item.to}
              to={item.to}
              className={({ isActive }) =>
                `text-xs font-semibold uppercase tracking-[0.15em] transition-all duration-300 ${isActive || currentPath === item.to ? 'text-ink' : 'text-charcoal/60 hover:text-ink'}`
              }
            >
              {item.label}
            </NavLink>
          ))}
        </nav>

        <button
          type="button"
          onClick={() => setMenuOpen((value) => !value)}
          className="inline-flex h-10 w-10 items-center justify-center rounded-full bg-blush-50 text-ink md:hidden hover:bg-blush-100 transition-colors"
          aria-label={menuOpen ? 'Close menu' : 'Open menu'}
          aria-expanded={menuOpen}
        >
          <span className="flex w-5 flex-col gap-1.5">
            <span className={`h-[2px] w-full bg-current transition-transform duration-300 ${menuOpen ? 'rotate-45 translate-y-[8px]' : ''}`} />
            <span className={`h-[2px] w-full bg-current transition-opacity duration-300 ${menuOpen ? 'opacity-0' : ''}`} />
            <span className={`h-[2px] w-full bg-current transition-transform duration-300 ${menuOpen ? '-rotate-45 -translate-y-[8px]' : ''}`} />
          </span>
        </button>
      </div>

      <div className={`overflow-hidden transition-all duration-300 md:hidden ${menuOpen ? 'max-h-64 border-t border-blush-100' : 'max-h-0'}`}>
        <div className="bg-white">
          <div className="mx-auto max-w-7xl px-4 py-4 sm:px-6 lg:px-8">
            <div className="flex flex-col gap-2">
              {navItems.map((item) => (
                <NavLink
                  key={item.to}
                  to={item.to}
                  onClick={() => setMenuOpen(false)}
                  className="rounded-lg px-4 py-3 text-sm font-medium uppercase tracking-wider text-charcoal hover:bg-blush-50 hover:text-ink transition-colors"
                >
                  {item.label}
                </NavLink>
              ))}
            </div>
          </div>
        </div>
      </div>
    </header>
  );
}