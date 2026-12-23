import React, { useEffect } from 'react';
import { Link, useLocation } from 'react-router-dom';
import { ArrowRight } from 'lucide-react';
import { COLLECTIONS, PRODUCTS } from '../data/catalog';
import { ProductCard } from '../components/ProductCard';

export const CollectionsPage: React.FC = () => {
  const { hash } = useLocation();

  useEffect(() => {
    if (hash) {
      const target = document.getElementById(hash.replace('#', ''));
      if (target) {
        target.scrollIntoView({ behavior: 'smooth', block: 'start' });
      }
    }
  }, [hash]);

  return (
    <main className="max-w-[1440px] mx-auto px-6 lg:px-10 py-12 lg:py-16">
      {/* Header */}
      <div className="pb-10 border-b border-[#E4DAD0] flex flex-col lg:flex-row lg:items-end justify-between gap-6">
        <div>
          <p className="text-[12px] uppercase tracking-[0.18em] text-[#9E7B34] mb-2">
            Seasonal Anthology
          </p>
          <h1 className="font-serif text-[36px] lg:text-[50px] font-medium text-[#1C1917] leading-tight">
            Our Collections
          </h1>
          <p className="mt-3 text-sm sm:text-base text-[#5C544E] max-w-2xl leading-relaxed">
            Six thoughtfully curated edits spanning everyday linen essentials, contemporary party
            silhouettes, and heirloom Indian weaves.
          </p>
        </div>

        {/* Jump Links */}
        <div className="flex flex-wrap gap-2">
          {COLLECTIONS.map((col) => (
            <a
              key={col.key}
              href={`#${col.key}`}
              className="px-3.5 py-2 text-xs bg-[#FFFFFF] border border-[#E4DAD0] text-[#4C4540] hover:border-[#C5A059] hover:text-[#1C1917] transition-colors whitespace-nowrap"
            >
              {col.title}
            </a>
          ))}
        </div>
      </div>

      {/* All 6 Collection Chapters */}
      <div className="divide-y divide-[#E4DAD0]">
        {COLLECTIONS.map((col, idx) => {
          const items = PRODUCTS.filter((p) => p.collections.includes(col.key)).slice(0, 4);
          return (
            <section key={col.key} id={col.key} className="py-14 lg:py-18 scroll-mt-24">
              <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4 mb-8">
                <div>
                  <span className="text-xs text-[#9E7B34] tracking-[0.12em] tabular-nums">
                    0{idx + 1}. {col.subtitle}
                  </span>
                  <h2 className="mt-1 font-serif text-[32px] lg:text-[38px] font-medium text-[#1C1917] leading-tight">
                    {col.title}
                  </h2>
                  <p className="mt-1.5 text-sm text-[#5C544E] max-w-xl">{col.editorialNote}</p>
                </div>

                <Link
                  to="/shop"
                  className="text-xs uppercase tracking-[0.12em] text-[#1C1917] hover:text-[#9E7B34] inline-flex items-center gap-1.5 border-b border-[#1C1917] hover:border-[#9E7B34] pb-1 w-fit shrink-0"
                >
                  Shop All
                  <ArrowRight className="w-3.5 h-3.5" />
                </Link>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
                {items.map((product) => (
                  <ProductCard key={product.id} product={product} />
                ))}
              </div>
            </section>
          );
        })}
      </div>
    </main>
  );
};
