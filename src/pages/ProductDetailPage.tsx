import React, { useEffect, useState } from 'react';
import { Link, useParams } from 'react-router-dom';
import { ArrowLeft, Heart, Minus, Plus, ShoppingBag, Star } from 'lucide-react';
import { formatINR, getDiscountPercent, PRODUCTS } from '../data/catalog';
import { useStore } from '../context/StoreContext';
import { ImageWithFallback } from '../components/ImageWithFallback';
import { ProductCard } from '../components/ProductCard';

export const ProductDetailPage: React.FC = () => {
  const { id } = useParams<{ id: string }>();
  const { getProductById, addToCart, toggleWishlist, isWishlisted, openCart } = useStore();
  const product = id ? getProductById(id) : undefined;

  const [selectedColor, setSelectedColor] = useState('');
  const [selectedSize, setSelectedSize] = useState('');
  const [quantity, setQuantity] = useState(1);

  useEffect(() => {
    if (product) {
      setSelectedColor(product.colors[0].name);
      setSelectedSize(product.sizes.includes('M') ? 'M' : product.sizes[0]);
      setQuantity(1);
    }
    window.scrollTo({ top: 0, behavior: 'smooth' });
  }, [product]);

  if (!product) {
    return (
      <main className="max-w-[1440px] mx-auto px-6 py-24 text-center">
        <h1 className="font-serif text-4xl text-[#1C1917] mb-3">Piece Not Found</h1>
        <p className="text-sm text-[#645A52] mb-6">
          This item may have moved or sold out. Explore our current collections instead.
        </p>
        <Link
          to="/shop"
          className="h-11 px-7 bg-[#1C1917] text-[#FFFFFF] text-xs uppercase tracking-[0.12em] inline-flex items-center"
        >
          Back to Shop
        </Link>
      </main>
    );
  }

  const discount = getDiscountPercent(product.price, product.originalPrice);
  const wishlisted = isWishlisted(product.id);
  const related = PRODUCTS.filter((p) => p.id !== product.id).slice(0, 4);

  const handleAdd = () => {
    addToCart(product.id, selectedSize, selectedColor, quantity);
    openCart();
  };

  return (
    <main className="max-w-[1440px] mx-auto px-6 lg:px-10 py-10 lg:py-16">
      <Link
        to="/shop"
        className="inline-flex items-center gap-2 text-xs uppercase tracking-[0.1em] text-[#5C544E] hover:text-[#1C1917] mb-8 transition-colors"
      >
        <ArrowLeft className="w-3.5 h-3.5" />
        Back to Catalog
      </Link>

      <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-16 items-start">
        {/* Image Column */}
        <div className="lg:col-span-6 lg:sticky lg:top-24">
          <div className="aspect-[3/4] w-full bg-[#F3EDE4] overflow-hidden border border-[#EAE2D8]">
            <ImageWithFallback
              src={product.image}
              alt={product.name}
              loading="eager"
              fallbackTitle={product.name}
              className={`w-full h-full object-cover ${product.imageClassName || 'object-top'}`}
            />
          </div>
        </div>

        {/* Contiguous Purchase Module */}
        <div className="lg:col-span-6 bg-[#FFFFFF] border border-[#E4DAD0] p-6 sm:p-10">
          <div className="flex items-center gap-2 text-[12px] tracking-[0.1em] uppercase text-[#645A52]">
            <span>{product.categoryLabel}</span>
            {product.tag && (
              <>
                <span aria-hidden="true">·</span>
                <span className="text-[#9E7B34]">{product.tag}</span>
              </>
            )}
          </div>

          <h1 className="mt-2 font-serif text-[34px] lg:text-[42px] font-medium text-[#1C1917] leading-tight">
            {product.name}
          </h1>

          <div className="mt-3 flex items-center gap-2 text-xs text-[#645A52]">
            <Star className="w-4 h-4 text-[#C5A059] fill-[#C5A059]" />
            <span className="font-semibold text-[#1C1917] tabular-nums">{product.rating.toFixed(1)}</span>
            <span>({product.reviewsCount} verified reviews)</span>
          </div>

          <div className="mt-6 flex items-baseline gap-3 tabular-nums pb-6 border-b border-[#EAE2D8]">
            <span className="text-[28px] font-semibold text-[#1C1917]">
              {formatINR(product.price)}
            </span>
            {product.originalPrice > product.price && (
              <>
                <span className="text-[17px] text-[#83786E] line-through">
                  {formatINR(product.originalPrice)}
                </span>
                <span className="text-sm font-medium text-[#9E7B34]">{discount}% off</span>
              </>
            )}
          </div>

          <p className="mt-6 text-[15px] text-[#4C4540] leading-relaxed">{product.description}</p>

          {/* Colour Selector */}
          <div className="mt-7">
            <div className="flex items-center justify-between text-xs mb-3">
              <span className="uppercase tracking-[0.1em] text-[#645A52]">Colour</span>
              <span className="text-[#1C1917] font-medium">{selectedColor}</span>
            </div>
            <div className="flex items-center gap-3">
              {product.colors.map((c) => {
                const active = selectedColor === c.name;
                return (
                  <button
                    key={c.name}
                    type="button"
                    onClick={() => setSelectedColor(c.name)}
                    aria-label={`Select colour ${c.name}`}
                    className={`w-8 h-8 rounded-full cursor-pointer transition-transform ${
                      active
                        ? 'ring-2 ring-offset-2 ring-[#1C1917] scale-105'
                        : 'ring-1 ring-[#D5C9BC] hover:scale-105'
                    }`}
                    style={{ backgroundColor: c.hex }}
                  />
                );
              })}
            </div>
          </div>

          {/* Size Selector */}
          <div className="mt-7">
            <div className="flex items-center justify-between text-xs mb-3">
              <span className="uppercase tracking-[0.1em] text-[#645A52]">Select Size</span>
              <span className="text-[#645A52]">Easy 14-day exchange</span>
            </div>
            <div className="flex items-center gap-2.5 flex-wrap">
              {product.sizes.map((size) => (
                <button
                  key={size}
                  type="button"
                  onClick={() => setSelectedSize(size)}
                  className={`min-w-[52px] h-11 px-4 text-xs font-medium transition-colors cursor-pointer ${
                    selectedSize === size
                      ? 'bg-[#1C1917] text-[#FFFFFF]'
                      : 'border border-[#DDD3C7] text-[#1C1917] hover:border-[#1C1917]'
                  }`}
                >
                  {size}
                </button>
              ))}
            </div>
          </div>

          {/* Quantity + CTAs */}
          <div className="mt-8 flex flex-col sm:flex-row items-stretch gap-3">
            <div className="flex items-center justify-between border border-[#DDD3C7] h-12 sm:w-32 shrink-0">
              <button
                type="button"
                onClick={() => setQuantity((q) => Math.max(1, q - 1))}
                aria-label="Decrease quantity"
                className="w-10 h-full flex items-center justify-center hover:bg-[#F3EDE4] cursor-pointer"
              >
                <Minus className="w-4 h-4" />
              </button>
              <span className="text-sm font-medium tabular-nums">{quantity}</span>
              <button
                type="button"
                onClick={() => setQuantity((q) => q + 1)}
                aria-label="Increase quantity"
                className="w-10 h-full flex items-center justify-center hover:bg-[#F3EDE4] cursor-pointer"
              >
                <Plus className="w-4 h-4" />
              </button>
            </div>

            <button
              type="button"
              onClick={handleAdd}
              className="flex-1 h-12 bg-[#1C1917] text-[#FFFFFF] text-xs font-medium tracking-[0.12em] uppercase inline-flex items-center justify-center gap-2 hover:bg-[#312B27] transition-colors cursor-pointer"
            >
              <ShoppingBag className="w-4 h-4" strokeWidth={1.7} />
              Add to Shopping Bag
            </button>

            <button
              type="button"
              onClick={() => toggleWishlist(product.id)}
              aria-label={wishlisted ? 'Remove from wishlist' : 'Add to wishlist'}
              className="h-12 px-4 border border-[#DDD3C7] inline-flex items-center justify-center hover:border-[#C5A059] transition-colors cursor-pointer"
            >
              <Heart
                className={`w-5 h-5 ${wishlisted ? 'text-[#C5A059] fill-[#C5A059]' : 'text-[#1C1917]'}`}
                strokeWidth={1.6}
              />
            </button>
          </div>

          {/* Specifications */}
          <dl className="mt-8 pt-6 border-t border-[#EAE2D8] space-y-3 text-sm">
            <div className="flex justify-between gap-4">
              <dt className="text-[#645A52]">Fabric</dt>
              <dd className="text-[#1C1917] text-right">{product.fabric}</dd>
            </div>
            <div className="flex justify-between gap-4">
              <dt className="text-[#645A52]">Fit &amp; Drape</dt>
              <dd className="text-[#1C1917] text-right">{product.fit}</dd>
            </div>
            <div className="flex justify-between gap-4">
              <dt className="text-[#645A52]">Care Instructions</dt>
              <dd className="text-[#1C1917] text-right">{product.care}</dd>
            </div>
            <div className="flex justify-between gap-4">
              <dt className="text-[#645A52]">Shipping</dt>
              <dd className="text-[#1C1917] text-right">Free above ₹2,999</dd>
            </div>
          </dl>
        </div>
      </div>

      {/* Related Pieces */}
      <section className="mt-20 pt-14 border-t border-[#E4DAD0]">
        <h2 className="font-serif text-[32px] font-medium text-[#1C1917] mb-8">
          Complete the Look
        </h2>
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
          {related.map((p) => (
            <ProductCard key={p.id} product={p} />
          ))}
        </div>
      </section>
    </main>
  );
};
