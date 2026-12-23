import React, { useState } from 'react';
import { Link } from 'react-router-dom';
import { ArrowRight, Instagram, Mail, MessageCircle, Phone } from 'lucide-react';
import { CATEGORIES, COLLECTIONS, IMAGES, PRODUCTS } from '../data/catalog';
import type { CollectionKey } from '../types/store';
import { ProductCard } from '../components/ProductCard';
import { ImageWithFallback } from '../components/ImageWithFallback';
import { ContactForm } from '../components/ContactForm';

export const HomePage: React.FC = () => {
  const [activeCollection, setActiveCollection] = useState<CollectionKey>('trending-now');

  const newArrivals = PRODUCTS.filter((p) => p.collections.includes('new-arrivals')).slice(0, 8);
  const collectionProducts = PRODUCTS.filter((p) =>
    p.collections.includes(activeCollection)
  ).slice(0, 4);
  const activeMeta = COLLECTIONS.find((c) => c.key === activeCollection) || COLLECTIONS[0];

  return (
    <main className="w-full">
      {/* 1. HERO BANNER */}
      <section className="relative w-full min-h-[540px] lg:min-h-[660px] flex items-center overflow-hidden bg-[#EAE0D2]">
        <ImageWithFallback
          src={IMAGES.hero}
          alt="Model wearing an ivory silk-linen blazer in a sunlit architectural gallery"
          loading="eager"
          fallbackTitle="Modern Women's Fashion"
          className="absolute inset-0 w-full h-full object-cover object-[72%_20%]"
        />
        {/* Measured scrim ensuring crisp text legibility on left side */}
        <div
          className="absolute inset-0 bg-gradient-to-r from-[#FBF9F5]/95 via-[#FBF9F5]/72 to-transparent sm:from-[#FBF9F5]/92 sm:via-[#FBF9F5]/50 sm:to-transparent"
          aria-hidden="true"
        />

        <div className="relative z-10 max-w-[1440px] w-full mx-auto px-6 sm:px-10 lg:px-14 py-16 lg:py-24">
          <div className="max-w-xl animate-fade-in-soft">
            <p className="text-[12px] uppercase tracking-[0.22em] text-[#9E7B34] font-medium mb-4">
              Seasonal Edit · 2026
            </p>
            <h1 className="font-serif text-[clamp(2.5rem,5vw,4.25rem)] font-medium text-[#1C1917] leading-[1.06] tracking-[0.02em]">
              MODERN WOMEN&apos;S FASHION
            </h1>
            <p className="mt-5 text-[16px] sm:text-[18px] text-[#4C4540] leading-relaxed max-w-md">
              Discover Your Style, Express Your Elegance.
            </p>

            <div className="mt-9 flex flex-wrap items-center gap-4">
              <Link
                to="/new-arrivals"
                className="h-12 px-8 bg-[#1C1917] text-[#FFFFFF] text-[12px] font-medium tracking-[0.14em] uppercase inline-flex items-center justify-center gap-2 hover:bg-[#312B27] transition-colors whitespace-nowrap"
              >
                Shop Now
                <ArrowRight className="w-4 h-4" strokeWidth={1.6} />
              </Link>
              <Link
                to="/collections"
                className="h-12 px-8 border border-[#1C1917] bg-[#FBF9F5]/70 text-[#1C1917] text-[12px] font-medium tracking-[0.14em] uppercase inline-flex items-center justify-center hover:bg-[#1C1917] hover:text-[#FFFFFF] transition-colors whitespace-nowrap"
              >
                Explore Collection
              </Link>
            </div>
          </div>
        </div>
      </section>

      {/* 2. PRODUCT CATEGORIES (All 10 Categories) */}
      <section className="max-w-[1440px] mx-auto px-6 lg:px-10 py-16 lg:py-22">
        <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4 mb-10">
          <div>
            <p className="text-[12px] uppercase tracking-[0.18em] text-[#9E7B34] mb-2">
              Curated Wardrobe
            </p>
            <h2 className="font-serif text-[32px] lg:text-[40px] font-medium text-[#1C1917] leading-tight">
              Shop by Category
            </h2>
          </div>
          <Link
            to="/shop"
            className="text-xs uppercase tracking-[0.12em] text-[#1C1917] hover:text-[#9E7B34] inline-flex items-center gap-1.5 border-b border-[#1C1917] hover:border-[#9E7B34] pb-1 w-fit transition-colors"
          >
            View All Styles
            <ArrowRight className="w-3.5 h-3.5" />
          </Link>
        </div>

        <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-5 gap-4 sm:gap-5">
          {CATEGORIES.map((category) => (
            <Link
              key={category.slug}
              to={`/shop/${category.slug}`}
              className="group block bg-[#FFFFFF] border border-[#EAE2D8] overflow-hidden transition-all duration-200 hover:-translate-y-0.5 hover:border-[#C5A059]"
            >
              <div className="aspect-[3/4] w-full overflow-hidden bg-[#F3EDE4]">
                <ImageWithFallback
                  src={category.image}
                  alt={category.name}
                  fallbackTitle={category.name}
                  className={`w-full h-full object-cover transition-transform duration-500 group-hover:scale-105 ${
                    category.imageClassName || 'object-top'
                  }`}
                />
              </div>
              <div className="p-3.5 text-center">
                <h3 className="font-serif text-[19px] font-medium text-[#1C1917] group-hover:text-[#9E7B34] transition-colors truncate">
                  {category.name}
                </h3>
                <p className="text-[11px] text-[#645A52] mt-0.5 truncate">{category.subtitle}</p>
              </div>
            </Link>
          ))}
        </div>
      </section>

      {/* 3. NEW ARRIVALS */}
      <section className="w-full bg-[#FFFFFF] border-y border-[#EAE2D8] py-16 lg:py-22">
        <div className="max-w-[1440px] mx-auto px-6 lg:px-10">
          <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4 mb-10">
            <div>
              <p className="text-[12px] uppercase tracking-[0.18em] text-[#9E7B34] mb-2">
                Just Landed
              </p>
              <h2 className="font-serif text-[32px] lg:text-[40px] font-medium text-[#1C1917] leading-tight">
                New Arrivals
              </h2>
            </div>
            <Link
              to="/new-arrivals"
              className="text-xs uppercase tracking-[0.12em] text-[#1C1917] hover:text-[#9E7B34] inline-flex items-center gap-1.5 border-b border-[#1C1917] hover:border-[#9E7B34] pb-1 w-fit transition-colors"
            >
              Browse All New Arrivals
              <ArrowRight className="w-3.5 h-3.5" />
            </Link>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
            {newArrivals.map((product) => (
              <ProductCard key={product.id} product={product} />
            ))}
          </div>
        </div>
      </section>

      {/* 4. FEATURED COLLECTIONS (All 6 Collections) */}
      <section className="max-w-[1440px] mx-auto px-6 lg:px-10 py-16 lg:py-22">
        <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-6 mb-10">
          <div>
            <p className="text-[12px] uppercase tracking-[0.18em] text-[#9E7B34] mb-2">
              Curated Edits
            </p>
            <h2 className="font-serif text-[32px] lg:text-[40px] font-medium text-[#1C1917] leading-tight">
              Featured Collections
            </h2>
          </div>

          <div
            role="tablist"
            aria-label="Featured collections"
            className="flex items-center gap-2 flex-wrap"
          >
            {COLLECTIONS.map((col) => {
              const active = activeCollection === col.key;
              return (
                <button
                  key={col.key}
                  role="tab"
                  type="button"
                  aria-selected={active}
                  onClick={() => setActiveCollection(col.key)}
                  className={`h-10 px-4 text-xs tracking-[0.06em] transition-colors cursor-pointer whitespace-nowrap border ${
                    active
                      ? 'bg-[#1C1917] text-[#FFFFFF] border-[#1C1917]'
                      : 'bg-[#FFFFFF] text-[#4C4540] border-[#E4DAD0] hover:border-[#C5A059] hover:text-[#1C1917]'
                  }`}
                >
                  {col.title}
                </button>
              );
            })}
          </div>
        </div>

        <div className="mb-8 flex flex-col sm:flex-row sm:items-center justify-between gap-4 pb-5 border-b border-[#E8DED2]">
          <p className="text-sm text-[#5C544E]">
            <span className="font-serif text-xl text-[#1C1917] mr-2">{activeMeta.title}</span>
            — {activeMeta.editorialNote}
          </p>
          <Link
            to={`/collections#${activeMeta.key}`}
            className="text-xs uppercase tracking-[0.12em] text-[#9E7B34] hover:text-[#1C1917] inline-flex items-center gap-1.5 whitespace-nowrap transition-colors"
          >
            Explore {activeMeta.title}
            <ArrowRight className="w-3.5 h-3.5" />
          </Link>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6 animate-fade-in-soft" key={activeCollection}>
          {collectionProducts.map((product) => (
            <ProductCard key={product.id} product={product} />
          ))}
        </div>

        {/* All 6 Collection Editorial Directory Strip */}
        <div className="mt-14 grid grid-cols-2 md:grid-cols-3 lg:grid-cols-6 gap-4">
          {COLLECTIONS.map((col, idx) => (
            <Link
              key={col.key}
              to={`/collections#${col.key}`}
              className="group p-4 bg-[#F3EDE4] border border-transparent hover:border-[#C5A059] transition-colors flex flex-col justify-between min-h-[112px]"
            >
              <span className="text-[11px] text-[#9E7B34] tabular-nums">
                0{idx + 1}.
              </span>
              <div className="mt-4">
                <h3 className="font-serif text-[19px] text-[#1C1917] leading-tight group-hover:text-[#9E7B34] transition-colors">
                  {col.title}
                </h3>
                <p className="text-[11px] text-[#645A52] mt-1 line-clamp-1">{col.subtitle}</p>
              </div>
            </Link>
          ))}
        </div>
      </section>

      {/* 5. ABOUT OUR STORE */}
      <section className="w-full bg-[#F3EDE4] border-y border-[#E4DAD0]">
        <div className="max-w-[1440px] mx-auto px-6 lg:px-10 py-16 lg:py-24 grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-16 items-stretch">
          <div className="lg:col-span-6 aspect-[4/3] lg:aspect-auto min-h-[380px] overflow-hidden bg-[#E8DED2]">
            <ImageWithFallback
              src={IMAGES.saree}
              alt="Handwoven silk craftsmanship at Aurelia"
              fallbackTitle="About Our Store"
              className="w-full h-full object-cover object-[50%_20%]"
            />
          </div>

          <div className="lg:col-span-6 flex flex-col justify-center">
            <p className="text-[12px] uppercase tracking-[0.2em] text-[#9E7B34] mb-3">
              Our Heritage
            </p>
            <h2 className="font-serif text-[34px] lg:text-[44px] font-medium text-[#1C1917] leading-tight">
              ABOUT OUR STORE
            </h2>
            <p className="mt-5 text-[16px] text-[#4C4540] leading-[1.75] max-w-xl">
              Welcome to our modern women&apos;s fashion store. We bring together trendy, elegant and
              comfortable fashion collections designed to make every woman feel confident and stylish.
            </p>

            <div className="mt-8 grid grid-cols-3 gap-6 pt-8 border-t border-[#D8CDBE]">
              <div>
                <p className="font-serif text-3xl text-[#1C1917] tabular-nums">10</p>
                <p className="text-xs text-[#5C544E] mt-1">Style Categories</p>
              </div>
              <div>
                <p className="font-serif text-3xl text-[#1C1917] tabular-nums">100%</p>
                <p className="text-xs text-[#5C544E] mt-1">Natural Fabrics</p>
              </div>
              <div>
                <p className="font-serif text-3xl text-[#1C1917] tabular-nums">14 Days</p>
                <p className="text-xs text-[#5C544E] mt-1">Easy Exchanges</p>
              </div>
            </div>

            <div className="mt-9">
              <Link
                to="/about"
                className="h-12 px-8 bg-[#1C1917] text-[#FFFFFF] text-[12px] font-medium tracking-[0.14em] uppercase inline-flex items-center gap-2 hover:bg-[#312B27] transition-colors"
              >
                Read Our Story
                <ArrowRight className="w-4 h-4" />
              </Link>
            </div>
          </div>
        </div>
      </section>

      {/* 6. CONTACT SECTION */}
      <section className="max-w-[1440px] mx-auto px-6 lg:px-10 py-16 lg:py-24">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-14 items-start">
          <div className="lg:col-span-5">
            <p className="text-[12px] uppercase tracking-[0.18em] text-[#9E7B34] mb-2">
              Personal Assistance
            </p>
            <h2 className="font-serif text-[32px] lg:text-[42px] font-medium text-[#1C1917] leading-tight">
              Get in Touch
            </h2>
            <p className="mt-4 text-sm sm:text-base text-[#5C544E] leading-relaxed max-w-md">
              Questions about sizing, saree draping, festive styling, or delivery? Connect with our
              boutique team directly.
            </p>

            <div className="mt-8 space-y-4 text-sm text-[#1C1917]">
              <a
                href="mailto:care@aureliafashion.example"
                className="flex items-center gap-3 hover:text-[#9E7B34] transition-colors"
              >
                <Mail className="w-4 h-4 text-[#C5A059] shrink-0" strokeWidth={1.7} />
                <span>care@aureliafashion.example</span>
              </a>
              <a
                href="tel:+919800000000"
                className="flex items-center gap-3 hover:text-[#9E7B34] transition-colors tabular-nums"
              >
                <Phone className="w-4 h-4 text-[#C5A059] shrink-0" strokeWidth={1.7} />
                <span>+91 98000 00000</span>
              </a>
            </div>

            <div className="mt-8 flex flex-wrap items-center gap-3">
              <a
                href="https://wa.me/919800000000?text=Hello%20Aurelia%2C%20I%20have%20a%20styling%20question."
                target="_blank"
                rel="noreferrer"
                className="h-11 px-5 bg-[#1C1917] text-[#FFFFFF] text-xs font-medium tracking-[0.1em] uppercase inline-flex items-center gap-2 hover:bg-[#312B27] transition-colors"
              >
                <MessageCircle className="w-4 h-4 text-[#C5A059]" strokeWidth={1.7} />
                WhatsApp Us
              </a>
              <a
                href="https://instagram.com"
                target="_blank"
                rel="noreferrer"
                className="h-11 px-5 border border-[#DDD3C7] text-[#1C1917] text-xs font-medium tracking-[0.1em] uppercase inline-flex items-center gap-2 hover:border-[#1C1917] transition-colors"
              >
                <Instagram className="w-4 h-4" strokeWidth={1.7} />
                Instagram
              </a>
            </div>
          </div>

          <div className="lg:col-span-7">
            <ContactForm compact />
          </div>
        </div>
      </section>
    </main>
  );
};
