import React, { useMemo, useState } from 'react';
import { useParams, useSearchParams } from 'react-router-dom';
import { Search, SlidersHorizontal, X } from 'lucide-react';
import { CATEGORIES, COLLECTIONS, PRODUCTS } from '../data/catalog';
import type { CategorySlug, CollectionKey } from '../types/store';
import { ProductCard } from '../components/ProductCard';

interface ShopPageProps {
  presetCategory?: CategorySlug;
  presetCollection?: CollectionKey;
  title?: string;
  subtitle?: string;
}

type SortOption = 'featured' | 'price-asc' | 'price-desc' | 'discount';
const ALL_SIZES = ['XS', 'S', 'M', 'L', 'XL', 'Free Size'];

export const ShopPage: React.FC<ShopPageProps> = ({
  presetCategory,
  presetCollection,
  title,
  subtitle,
}) => {
  const { categorySlug } = useParams<{ categorySlug?: string }>();
  const [searchParams, setSearchParams] = useSearchParams();

  const initialCategory = (presetCategory || categorySlug || 'all') as CategorySlug | 'all';
  const [selectedCategory, setSelectedCategory] = useState<CategorySlug | 'all'>(initialCategory);
  const [selectedCollection, setSelectedCollection] = useState<CollectionKey | 'all'>(
    presetCollection || 'all'
  );
  const [selectedSize, setSelectedSize] = useState<string>('all');
  const [sortBy, setSortBy] = useState<SortOption>('featured');
  const [query, setQuery] = useState(searchParams.get('q') || '');

  // Keep synced when navigating between routes
  React.useEffect(() => {
    setSelectedCategory((presetCategory || categorySlug || 'all') as CategorySlug | 'all');
  }, [presetCategory, categorySlug]);

  React.useEffect(() => {
    setSelectedCollection(presetCollection || 'all');
  }, [presetCollection]);

  React.useEffect(() => {
    const paramQ = searchParams.get('q') || '';
    setQuery(paramQ);
  }, [searchParams]);

  const activeCategoryMeta = CATEGORIES.find((c) => c.slug === selectedCategory);
  const activeCollectionMeta = COLLECTIONS.find((c) => c.key === selectedCollection);

  const pageTitle =
    title || activeCategoryMeta?.name || activeCollectionMeta?.title || 'All Women’s Fashion';
  const pageSubtitle =
    subtitle ||
    activeCategoryMeta?.subtitle ||
    activeCollectionMeta?.editorialNote ||
    'Refined silhouettes in breathable silks, cottons, and washed linen.';

  const filteredProducts = useMemo(() => {
    const q = query.trim().toLowerCase();
    let list = [...PRODUCTS];

    if (selectedCategory !== 'all') {
      list = list.filter((p) => {
        // Broaden "ethnic-wear" and "western-wear" so pages feel richly stocked
        if (selectedCategory === 'ethnic-wear') {
          return ['ethnic-wear', 'traditional-wear', 'sarees', 'kurtis'].includes(p.category);
        }
        if (selectedCategory === 'western-wear') {
          return ['western-wear', 'co-ord-sets', 'tops-shirts', 'jeans-trousers', 'dresses'].includes(
            p.category
          );
        }
        return p.category === selectedCategory;
      });
    }

    if (selectedCollection !== 'all') {
      list = list.filter((p) => p.collections.includes(selectedCollection));
    }

    if (selectedSize !== 'all') {
      list = list.filter((p) => p.sizes.includes(selectedSize));
    }

    if (q) {
      list = list.filter(
        (p) =>
          p.name.toLowerCase().includes(q) ||
          p.categoryLabel.toLowerCase().includes(q) ||
          p.description.toLowerCase().includes(q)
      );
    }

    if (sortBy === 'price-asc') {
      list.sort((a, b) => a.price - b.price);
    } else if (sortBy === 'price-desc') {
      list.sort((a, b) => b.price - a.price);
    } else if (sortBy === 'discount') {
      list.sort(
        (a, b) =>
          (b.originalPrice - b.price) / b.originalPrice -
          (a.originalPrice - a.price) / a.originalPrice
      );
    }

    return list;
  }, [selectedCategory, selectedCollection, selectedSize, query, sortBy]);

  const clearFilters = () => {
    setSelectedCategory('all');
    setSelectedCollection('all');
    setSelectedSize('all');
    setSortBy('featured');
    setQuery('');
    setSearchParams({});
  };

  return (
    <main className="max-w-[1440px] mx-auto px-6 lg:px-10 py-12 lg:py-16 min-h-[70vh]">
      {/* Page Header */}
      <div className="pb-8 border-b border-[#E4DAD0] flex flex-col md:flex-row md:items-end justify-between gap-4">
        <div>
          <p className="text-[12px] uppercase tracking-[0.18em] text-[#9E7B34] mb-2">
            Aurelia Boutique
          </p>
          <h1 className="font-serif text-[36px] lg:text-[48px] font-medium text-[#1C1917] leading-tight">
            {pageTitle}
          </h1>
          <p className="mt-2 text-sm sm:text-base text-[#5C544E] max-w-2xl">{pageSubtitle}</p>
        </div>
        <p className="text-xs uppercase tracking-[0.1em] text-[#645A52] tabular-nums shrink-0">
          {filteredProducts.length} {filteredProducts.length === 1 ? 'Piece' : 'Pieces'}
        </p>
      </div>

      {/* Filter & Sort Toolbar */}
      <div className="py-6 border-b border-[#EAE2D8] space-y-5">
        <div className="flex flex-col lg:flex-row lg:items-center justify-between gap-4">
          {/* Search Input */}
          <div className="relative w-full lg:max-w-sm">
            <Search className="w-4 h-4 text-[#83786E] absolute left-3.5 top-1/2 -translate-y-1/2 pointer-events-none" />
            <input
              type="search"
              value={query}
              onChange={(e) => setQuery(e.target.value)}
              placeholder="Filter by style, fabric, or name..."
              className="w-full h-11 pl-10 pr-4 bg-[#FFFFFF] border border-[#DDD3C7] text-sm text-[#1C1917] focus:outline-none focus:border-[#C5A059]"
            />
          </div>

          <div className="flex flex-wrap items-center gap-3">
            <div className="flex items-center gap-2 text-xs text-[#645A52]">
              <SlidersHorizontal className="w-3.5 h-3.5" />
              <span>Size:</span>
              <select
                value={selectedSize}
                onChange={(e) => setSelectedSize(e.target.value)}
                aria-label="Filter by size"
                className="h-10 px-3 bg-[#FFFFFF] border border-[#DDD3C7] text-xs text-[#1C1917] focus:outline-none focus:border-[#C5A059] cursor-pointer"
              >
                <option value="all">All Sizes</option>
                {ALL_SIZES.map((s) => (
                  <option key={s} value={s}>
                    {s}
                  </option>
                ))}
              </select>
            </div>

            <div className="flex items-center gap-2 text-xs text-[#645A52]">
              <span>Collection:</span>
              <select
                value={selectedCollection}
                onChange={(e) => setSelectedCollection(e.target.value as CollectionKey | 'all')}
                aria-label="Filter by collection"
                className="h-10 px-3 bg-[#FFFFFF] border border-[#DDD3C7] text-xs text-[#1C1917] focus:outline-none focus:border-[#C5A059] cursor-pointer"
              >
                <option value="all">All Collections</option>
                {COLLECTIONS.map((c) => (
                  <option key={c.key} value={c.key}>
                    {c.title}
                  </option>
                ))}
              </select>
            </div>

            <div className="flex items-center gap-2 text-xs text-[#645A52]">
              <span>Sort:</span>
              <select
                value={sortBy}
                onChange={(e) => setSortBy(e.target.value as SortOption)}
                aria-label="Sort products"
                className="h-10 px-3 bg-[#FFFFFF] border border-[#DDD3C7] text-xs text-[#1C1917] focus:outline-none focus:border-[#C5A059] cursor-pointer"
              >
                <option value="featured">Featured</option>
                <option value="price-asc">Price: Low to High</option>
                <option value="price-desc">Price: High to Low</option>
                <option value="discount">Highest Discount</option>
              </select>
            </div>
          </div>
        </div>

        {/* Category Filter Tabs */}
        <div className="flex items-center gap-2 overflow-x-auto pb-1">
          <button
            type="button"
            onClick={() => setSelectedCategory('all')}
            className={`h-9 px-3.5 text-xs whitespace-nowrap shrink-0 transition-colors cursor-pointer border ${
              selectedCategory === 'all'
                ? 'bg-[#1C1917] text-[#FFFFFF] border-[#1C1917]'
                : 'bg-[#FFFFFF] text-[#4C4540] border-[#E4DAD0] hover:border-[#C5A059]'
            }`}
          >
            All Categories
          </button>
          {CATEGORIES.map((cat) => (
            <button
              key={cat.slug}
              type="button"
              onClick={() => setSelectedCategory(cat.slug)}
              className={`h-9 px-3.5 text-xs whitespace-nowrap shrink-0 transition-colors cursor-pointer border ${
                selectedCategory === cat.slug
                  ? 'bg-[#1C1917] text-[#FFFFFF] border-[#1C1917]'
                  : 'bg-[#FFFFFF] text-[#4C4540] border-[#E4DAD0] hover:border-[#C5A059]'
              }`}
            >
              {cat.name}
            </button>
          ))}
        </div>
      </div>

      {/* Product Grid */}
      {filteredProducts.length === 0 ? (
        <div className="py-20 text-center">
          <p className="font-serif text-3xl text-[#1C1917] mb-2">No matching pieces found</p>
          <p className="text-sm text-[#645A52] mb-6">
            Try clearing one of your filters or searching for another silhouette.
          </p>
          <button
            type="button"
            onClick={clearFilters}
            className="h-11 px-6 bg-[#1C1917] text-[#FFFFFF] text-xs font-medium tracking-[0.1em] uppercase inline-flex items-center gap-2 cursor-pointer"
          >
            <X className="w-3.5 h-3.5" />
            Clear All Filters
          </button>
        </div>
      ) : (
        <div className="mt-10 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
          {filteredProducts.map((product) => (
            <ProductCard key={product.id} product={product} />
          ))}
        </div>
      )}
    </main>
  );
};
