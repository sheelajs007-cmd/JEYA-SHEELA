import React, { useEffect, useState } from 'react';
import { NavLink, Link, useLocation } from 'react-router-dom';
import { Heart, Menu, Search, ShoppingBag, User, X } from 'lucide-react';
import { useStore } from '../context/StoreContext';

const NAV_LINKS = [
  { label: 'Home', to: '/' },
  { label: 'New Arrivals', to: '/new-arrivals' },
  { label: 'Western Wear', to: '/western-wear' },
  { label: 'Ethnic Wear', to: '/ethnic-wear' },
  { label: 'Dresses', to: '/dresses' },
  { label: 'Collections', to: '/collections' },
  { label: 'About Us', to: '/about' },
  { label: 'Contact', to: '/contact' },
];

export const Navbar: React.FC = () => {
  const { cartCount, wishlist, openCart, openWishlist, openSearch, openProfile } = useStore();
  const [mobileOpen, setMobileOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const location = useLocation();

  useEffect(() => {
    setMobileOpen(false);
  }, [location.pathname]);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 12);
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  return (
    <header
      className={`sticky top-0 z-40 w-full transition-colors duration-200 border-b ${
        scrolled
          ? 'bg-[#FBF9F5]/95 backdrop-blur-md border-[#E4DAD0]'
          : 'bg-[#FBF9F5] border-[#E8DED2]'
      }`}
    >
      <div className="max-w-[1440px] mx-auto px-4 sm:px-6 lg:px-8 h-16 lg:h-[72px] flex items-center justify-between gap-4">
        {/* Mobile Menu Trigger + Wordmark */}
        <div className="flex items-center gap-2 shrink-0">
          <button
            type="button"
            onClick={() => setMobileOpen((v) => !v)}
            aria-label={mobileOpen ? 'Close navigation menu' : 'Open navigation menu'}
            className="xl:hidden w-10 h-10 flex items-center justify-center text-[#1C1917] hover:text-[#C5A059] transition-colors cursor-pointer"
          >
            {mobileOpen ? <X className="w-5 h-5" strokeWidth={1.6} /> : <Menu className="w-5 h-5" strokeWidth={1.6} />}
          </button>

          <Link
            to="/"
            className="font-serif text-[24px] sm:text-[26px] font-semibold tracking-[0.14em] text-[#1C1917] whitespace-nowrap shrink-0 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#C5A059] rounded-sm"
          >
            AURELIA
          </Link>
        </div>

        {/* Desktop Single-Line Navigation */}
        <nav aria-label="Main navigation" className="hidden xl:flex items-center gap-6">
          {NAV_LINKS.map((item) => (
            <NavLink
              key={item.to}
              to={item.to}
              end={item.to === '/'}
              className={({ isActive }) =>
                `relative py-1 text-[13px] tracking-[0.04em] whitespace-nowrap shrink-0 transition-colors duration-200 ${
                  isActive
                    ? 'text-[#1C1917] font-medium after:content-[""] after:absolute after:left-0 after:right-0 after:bottom-0 after:h-[1.5px] after:bg-[#C5A059]'
                    : 'text-[#5C544E] hover:text-[#1C1917]'
                }`
              }
            >
              {item.label}
            </NavLink>
          ))}
        </nav>

        {/* Utility Actions */}
        <div className="flex items-center gap-1 sm:gap-2 shrink-0">
          <button
            type="button"
            onClick={openSearch}
            aria-label="Search products"
            className="w-10 h-10 flex items-center justify-center text-[#1C1917] hover:text-[#C5A059] transition-colors cursor-pointer rounded-full focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#C5A059]"
          >
            <Search className="w-[19px] h-[19px]" strokeWidth={1.6} />
          </button>

          <button
            type="button"
            onClick={openWishlist}
            aria-label={`Open wishlist (${wishlist.length} items)`}
            className="relative w-10 h-10 flex items-center justify-center text-[#1C1917] hover:text-[#C5A059] transition-colors cursor-pointer rounded-full focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#C5A059]"
          >
            <Heart className="w-[19px] h-[19px]" strokeWidth={1.6} />
            {wishlist.length > 0 && (
              <span className="absolute top-1.5 right-1 min-w-[16px] h-4 px-1 flex items-center justify-center rounded-full bg-[#C5A059] text-white text-[10px] font-semibold tabular-nums leading-none">
                {wishlist.length}
              </span>
            )}
          </button>

          <button
            type="button"
            onClick={openCart}
            aria-label={`Open shopping bag (${cartCount} items)`}
            className="relative w-10 h-10 flex items-center justify-center text-[#1C1917] hover:text-[#C5A059] transition-colors cursor-pointer rounded-full focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#C5A059]"
          >
            <ShoppingBag className="w-[19px] h-[19px]" strokeWidth={1.6} />
            {cartCount > 0 && (
              <span className="absolute top-1.5 right-1 min-w-[16px] h-4 px-1 flex items-center justify-center rounded-full bg-[#1C1917] text-white text-[10px] font-semibold tabular-nums leading-none">
                {cartCount}
              </span>
            )}
          </button>

          <button
            type="button"
            onClick={openProfile}
            aria-label="Open account profile"
            className="w-10 h-10 flex items-center justify-center text-[#1C1917] hover:text-[#C5A059] transition-colors cursor-pointer rounded-full focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#C5A059]"
          >
            <User className="w-[19px] h-[19px]" strokeWidth={1.6} />
          </button>
        </div>
      </div>

      {/* Mobile / Tablet Navigation Panel */}
      {mobileOpen && (
        <div className="xl:hidden border-t border-[#E4DAD0] bg-[#FFFFFF] animate-fade-in-soft">
          <nav aria-label="Mobile navigation" className="max-w-[1440px] mx-auto px-5 py-4 flex flex-col">
            {NAV_LINKS.map((item) => (
              <NavLink
                key={item.to}
                to={item.to}
                end={item.to === '/'}
                className={({ isActive }) =>
                  `py-3 border-b border-[#F1EAE1] last:border-b-0 text-[15px] flex items-center justify-between transition-colors ${
                    isActive ? 'text-[#1C1917] font-medium' : 'text-[#5C544E]'
                  }`
                }
              >
                <span>{item.label}</span>
                <span className="text-[#C5A059] text-xs" aria-hidden="true">
                  →
                </span>
              </NavLink>
            ))}
          </nav>
        </div>
      )}
    </header>
  );
};
