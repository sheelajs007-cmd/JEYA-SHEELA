import React, { useEffect, useMemo, useRef, useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { ArrowRight, Search, X } from 'lucide-react';
import { CATEGORIES, formatINR } from '../data/catalog';
import { useStore } from '../context/StoreContext';
import { ImageWithFallback } from './ImageWithFallback';

export const SearchOverlay: React.FC = () => {
  const { isSearchOpen, closeSearch, products } = useStore();
  const [query, setQuery] = useState('');
  const inputRef = useRef<HTMLInputElement>(null);
  const navigate = useNavigate();

  useEffect(() => {
    if (isSearchOpen) {
      setTimeout(() => inputRef.current?.focus(), 40);
    } else {
      setQuery('');
    }
  }, [isSearchOpen]);

  const matches = useMemo(() => {
    const q = query.trim().toLowerCase();
    if (!q) return products.slice(0, 4);
    return products.filter(
      (p) =>
        p.name.toLowerCase().includes(q) ||
        p.categoryLabel.toLowerCase().includes(q) ||
        p.description.toLowerCase().includes(q) ||
        p.collections.some((c) => c.replace(/-/g, ' ').includes(q))
    );
  }, [query, products]);

  if (!isSearchOpen) return null;

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (query.trim()) {
      navigate(`/shop?q=${encodeURIComponent(query.trim())}`);
      closeSearch();
    }
  };

  return (
    <div className="fixed inset-0 z-50 flex flex-col" role="dialog" aria-modal="true" aria-label="Search store">
      <div
        className="absolute inset-0 bg-[#1C1917]/50 backdrop-blur-[2px] animate-fade-backdrop"
        onClick={closeSearch}
      />

      <div className="relative z-10 w-full bg-[#FBF9F5] border-b border-[#E4DAD0] shadow-xl animate-fade-in-soft max-h-[85vh] overflow-y-auto">
        <div className="max-w-[1200px] mx-auto px-6 py-8">
          <div className="flex items-center justify-between gap-4 pb-4 border-b border-[#1C1917]">
            <form onSubmit={handleSubmit} className="flex-1 flex items-center gap-3">
              <Search className="w-5 h-5 text-[#C5A059] shrink-0" strokeWidth={1.7} />
              <input
                ref={inputRef}
                type="search"
                value={query}
                onChange={(e) => setQuery(e.target.value)}
                placeholder="Search sarees, kurtis, dresses, linen co-ords..."
                className="w-full bg-transparent text-lg sm:text-xl font-serif text-[#1C1917] placeholder:text-[#8E8277] focus:outline-none"
              />
            </form>
            <button
              type="button"
              onClick={closeSearch}
              aria-label="Close search"
              className="w-10 h-10 flex items-center justify-center text-[#1C1917] hover:text-[#C5A059] cursor-pointer shrink-0"
            >
              <X className="w-5 h-5" strokeWidth={1.6} />
            </button>
          </div>

          {/* Quick Category Jumps */}
          <div className="mt-5 flex items-center gap-2 flex-wrap">
            <span className="text-[11px] uppercase tracking-[0.08em] text-[#645A52] mr-1">
              Categories:
            </span>
            {CATEGORIES.slice(0, 6).map((cat) => (
              <Link
                key={cat.slug}
                to={`/shop/${cat.slug}`}
                onClick={closeSearch}
                className="px-3 py-1.5 text-xs bg-[#F1EAE1] text-[#1C1917] hover:bg-[#E8DED2] transition-colors whitespace-nowrap"
              >
                {cat.name}
              </Link>
            ))}
          </div>

          {/* Results */}
          <div className="mt-8">
            <div className="flex items-center justify-between mb-4">
              <h3 className="text-xs uppercase tracking-[0.1em] text-[#645A52]">
                {query.trim() ? `Results for "${query.trim()}" (${matches.length})` : 'Curated Picks'}
              </h3>
              {query.trim() && matches.length > 0 && (
                <button
                  type="button"
                  onClick={() => {
                    navigate(`/shop?q=${encodeURIComponent(query.trim())}`);
                    closeSearch();
                  }}
                  className="text-xs text-[#1C1917] hover:text-[#9E7B34] inline-flex items-center gap-1 cursor-pointer"
                >
                  View all results
                  <ArrowRight className="w-3.5 h-3.5" />
                </button>
              )}
            </div>

            {matches.length === 0 ? (
              <p className="py-10 text-center text-sm text-[#645A52]">
                No pieces matched &ldquo;{query.trim()}&rdquo;. Try searching for &ldquo;saree&rdquo;, &ldquo;linen&rdquo;, or &ldquo;dress&rdquo;.
              </p>
            ) : (
              <div className="grid grid-cols-2 sm:grid-cols-4 gap-4 sm:gap-6">
                {matches.slice(0, 8).map((product) => (
                  <Link
                    key={product.id}
                    to={`/product/${product.id}`}
                    onClick={closeSearch}
                    className="group block"
                  >
                    <div className="aspect-[3/4] bg-[#F3EDE4] overflow-hidden mb-2.5">
                      <ImageWithFallback
                        src={product.image}
                        alt={product.name}
                        fallbackTitle={product.name}
                        className={`w-full h-full object-cover transition-transform duration-300 group-hover:scale-105 ${
                          product.imageClassName || 'object-top'
                        }`}
                      />
                    </div>
                    <p className="text-[11px] text-[#645A52] uppercase tracking-wide">
                      {product.categoryLabel}
                    </p>
                    <p className="text-sm font-medium text-[#1C1917] truncate group-hover:text-[#9E7B34]">
                      {product.name}
                    </p>
                    <p className="text-sm font-semibold text-[#1C1917] tabular-nums mt-0.5">
                      {formatINR(product.price)}
                    </p>
                  </Link>
                ))}
              </div>
            )}
          </div>
        </div>
      </div>
    </div>
  );
};
