import React, { useEffect, useState } from 'react';
import { Link } from 'react-router-dom';
import { ArrowRight, Heart, Minus, Plus, ShoppingBag, Star, X } from 'lucide-react';
import { formatINR, getDiscountPercent } from '../data/catalog';
import { useStore } from '../context/StoreContext';
import { ImageWithFallback } from './ImageWithFallback';

export const QuickViewModal: React.FC = () => {
  const {
    quickViewProductId,
    closeQuickView,
    getProductById,
    addToCart,
    toggleWishlist,
    isWishlisted,
    openCart,
  } = useStore();

  const product = quickViewProductId ? getProductById(quickViewProductId) : undefined;
  const [selectedColor, setSelectedColor] = useState('');
  const [selectedSize, setSelectedSize] = useState('');
  const [quantity, setQuantity] = useState(1);

  useEffect(() => {
    if (product) {
      setSelectedColor(product.colors[0].name);
      setSelectedSize(product.sizes.includes('M') ? 'M' : product.sizes[0]);
      setQuantity(1);
    }
  }, [product]);

  if (!product) return null;

  const discount = getDiscountPercent(product.price, product.originalPrice);
  const wishlisted = isWishlisted(product.id);

  const handleAdd = () => {
    addToCart(product.id, selectedSize, selectedColor, quantity);
    closeQuickView();
    openCart();
  };

  return (
    <div
      className="fixed inset-0 z-50 flex items-center justify-center p-4 sm:p-6"
      role="dialog"
      aria-modal="true"
      aria-labelledby="quick-view-title"
    >
      <div
        className="absolute inset-0 bg-[#1C1917]/55 backdrop-blur-[2px] animate-fade-backdrop"
        onClick={closeQuickView}
      />

      <div className="relative z-10 w-full max-w-4xl bg-[#FBF9F5] border border-[#E4DAD0] shadow-2xl grid grid-cols-1 md:grid-cols-2 max-h-[90vh] overflow-y-auto animate-fade-in-soft">
        <button
          type="button"
          onClick={closeQuickView}
          aria-label="Close quick view"
          className="absolute top-3 right-3 z-20 w-10 h-10 rounded-full bg-[#FFFFFF]/90 text-[#1C1917] flex items-center justify-center hover:text-[#C5A059] transition-colors cursor-pointer"
        >
          <X className="w-5 h-5" strokeWidth={1.6} />
        </button>

        {/* Image */}
        <div className="aspect-[3/4] md:aspect-auto md:min-h-[520px] bg-[#F3EDE4] overflow-hidden">
          <ImageWithFallback
            src={product.image}
            alt={product.name}
            fallbackTitle={product.name}
            className={`w-full h-full object-cover ${product.imageClassName || 'object-top'}`}
          />
        </div>

        {/* Details */}
        <div className="p-6 sm:p-8 flex flex-col justify-between bg-[#FFFFFF]">
          <div>
            <div className="flex items-center gap-2 text-[11px] tracking-[0.08em] uppercase text-[#645A52] mb-2">
              <span>{product.categoryLabel}</span>
              {product.tag && (
                <>
                  <span aria-hidden="true">·</span>
                  <span className="text-[#9E7B34]">{product.tag}</span>
                </>
              )}
            </div>

            <h2
              id="quick-view-title"
              className="font-serif text-[28px] sm:text-[32px] font-medium text-[#1C1917] leading-tight"
            >
              {product.name}
            </h2>

            {/* Rating & Price */}
            <div className="mt-3 flex items-center gap-2 text-xs text-[#645A52]">
              <Star className="w-3.5 h-3.5 text-[#C5A059] fill-[#C5A059]" />
              <span className="font-medium text-[#1C1917] tabular-nums">{product.rating.toFixed(1)}</span>
              <span>({product.reviewsCount} reviews)</span>
            </div>

            <div className="mt-4 flex items-baseline gap-3 tabular-nums">
              <span className="text-[22px] font-semibold text-[#1C1917]">
                {formatINR(product.price)}
              </span>
              {product.originalPrice > product.price && (
                <>
                  <span className="text-[15px] text-[#83786E] line-through">
                    {formatINR(product.originalPrice)}
                  </span>
                  <span className="text-[12px] font-medium text-[#9E7B34]">
                    {discount}% off
                  </span>
                </>
              )}
            </div>

            <p className="mt-4 text-sm text-[#4D4640] leading-relaxed">{product.description}</p>

            {/* Color Selection */}
            <div className="mt-6">
              <div className="flex items-center justify-between text-xs mb-2.5">
                <span className="uppercase tracking-[0.08em] text-[#645A52]">Colour</span>
                <span className="text-[#1C1917] font-medium">{selectedColor}</span>
              </div>
              <div className="flex items-center gap-2.5">
                {product.colors.map((c) => {
                  const active = selectedColor === c.name;
                  return (
                    <button
                      key={c.name}
                      type="button"
                      onClick={() => setSelectedColor(c.name)}
                      aria-label={`Select ${c.name}`}
                      className={`w-7 h-7 rounded-full cursor-pointer transition-transform ${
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

            {/* Size Selection */}
            <div className="mt-5">
              <div className="flex items-center justify-between text-xs mb-2.5">
                <span className="uppercase tracking-[0.08em] text-[#645A52]">Size</span>
                <span className="text-[#645A52]">{product.fit.split('.')[0]}</span>
              </div>
              <div className="flex items-center gap-2 flex-wrap">
                {product.sizes.map((size) => {
                  const active = selectedSize === size;
                  return (
                    <button
                      key={size}
                      type="button"
                      onClick={() => setSelectedSize(size)}
                      className={`min-w-[44px] h-10 px-3 text-xs font-medium transition-colors cursor-pointer ${
                        active
                          ? 'bg-[#1C1917] text-[#FFFFFF]'
                          : 'border border-[#DDD3C7] text-[#1C1917] hover:border-[#1C1917]'
                      }`}
                    >
                      {size}
                    </button>
                  );
                })}
              </div>
            </div>

            {/* Fabric note */}
            <div className="mt-5 pt-4 border-t border-[#F0EAE2] space-y-1 text-xs text-[#5C544E]">
              <p>
                <span className="text-[#1C1917] font-medium">Fabric:</span> {product.fabric}
              </p>
              <p>
                <span className="text-[#1C1917] font-medium">Care:</span> {product.care}
              </p>
            </div>
          </div>

          {/* Actions */}
          <div className="mt-6 pt-5 border-t border-[#EAE2D8] flex flex-col gap-3">
            <div className="flex items-center gap-3">
              <div className="flex items-center border border-[#DDD3C7] h-12">
                <button
                  type="button"
                  onClick={() => setQuantity((q) => Math.max(1, q - 1))}
                  aria-label="Decrease quantity"
                  className="w-10 h-full flex items-center justify-center text-[#1C1917] hover:bg-[#F3EDE4] cursor-pointer"
                >
                  <Minus className="w-3.5 h-3.5" />
                </button>
                <span className="w-9 text-center text-sm font-medium tabular-nums">{quantity}</span>
                <button
                  type="button"
                  onClick={() => setQuantity((q) => q + 1)}
                  aria-label="Increase quantity"
                  className="w-10 h-full flex items-center justify-center text-[#1C1917] hover:bg-[#F3EDE4] cursor-pointer"
                >
                  <Plus className="w-3.5 h-3.5" />
                </button>
              </div>

              <button
                type="button"
                onClick={handleAdd}
                className="flex-1 h-12 bg-[#1C1917] text-[#FFFFFF] text-xs font-medium tracking-[0.08em] uppercase flex items-center justify-center gap-2 hover:bg-[#312B27] transition-colors cursor-pointer"
              >
                <ShoppingBag className="w-4 h-4" strokeWidth={1.6} />
                Add to Bag
              </button>

              <button
                type="button"
                onClick={() => toggleWishlist(product.id)}
                aria-label={wishlisted ? 'Remove from wishlist' : 'Add to wishlist'}
                className="w-12 h-12 border border-[#DDD3C7] flex items-center justify-center hover:border-[#C5A059] transition-colors cursor-pointer"
              >
                <Heart
                  className={`w-5 h-5 ${wishlisted ? 'text-[#C5A059] fill-[#C5A059]' : 'text-[#1C1917]'}`}
                  strokeWidth={1.6}
                />
              </button>
            </div>

            <Link
              to={`/product/${product.id}`}
              onClick={closeQuickView}
              className="text-xs text-[#5C544E] hover:text-[#1C1917] inline-flex items-center justify-center gap-1.5 py-1 transition-colors"
            >
              View full product details
              <ArrowRight className="w-3.5 h-3.5" />
            </Link>
          </div>
        </div>
      </div>
    </div>
  );
};
