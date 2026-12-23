import React, { useState } from 'react';
import { Link } from 'react-router-dom';
import { Eye, Heart, ShoppingBag } from 'lucide-react';
import { formatINR, getDiscountPercent } from '../data/catalog';
import { useStore } from '../context/StoreContext';
import type { Product } from '../types/store';
import { ImageWithFallback } from './ImageWithFallback';

interface ProductCardProps {
  product: Product;
}

export const ProductCard: React.FC<ProductCardProps> = ({ product }) => {
  const { addToCart, toggleWishlist, isWishlisted, openQuickView } = useStore();
  const [selectedColor, setSelectedColor] = useState(product.colors[0].name);
  const [selectedSize, setSelectedSize] = useState(
    product.sizes.includes('M') ? 'M' : product.sizes[0]
  );

  const wishlisted = isWishlisted(product.id);
  const discount = getDiscountPercent(product.price, product.originalPrice);

  return (
    <article className="group flex flex-col bg-[#FFFFFF] border border-[#EAE2D8] transition-all duration-200 hover:-translate-y-0.5 hover:shadow-[0_12px_32px_-16px_rgba(28,25,23,0.16)]">
      {/* Image Area */}
      <div className="relative aspect-[3/4] w-full overflow-hidden bg-[#F3EDE4]">
        <Link to={`/product/${product.id}`} className="block w-full h-full">
          <ImageWithFallback
            src={product.image}
            alt={product.name}
            fallbackTitle={product.name}
            className={`w-full h-full object-cover transition-transform duration-500 ease-out group-hover:scale-105 ${
              product.imageClassName || 'object-top'
            }`}
          />
        </Link>

        {/* Wishlist Toggle */}
        <button
          type="button"
          onClick={() => toggleWishlist(product.id)}
          aria-label={wishlisted ? `Remove ${product.name} from wishlist` : `Save ${product.name} to wishlist`}
          className={`absolute top-3 right-3 w-10 h-10 flex items-center justify-center rounded-full backdrop-blur-sm transition-colors cursor-pointer ${
            wishlisted
              ? 'bg-[#FFFFFF] text-[#C5A059]'
              : 'bg-[#FFFFFF]/85 text-[#1C1917] hover:bg-[#FFFFFF] hover:text-[#C5A059]'
          }`}
        >
          <Heart
            className="w-[18px] h-[18px]"
            strokeWidth={1.6}
            fill={wishlisted ? '#C5A059' : 'none'}
          />
        </button>

        {/* Quick View Hover Overlay (Desktop) */}
        <div className="hidden sm:flex items-center justify-center gap-2 px-3 pb-3 pt-8 absolute inset-x-0 bottom-0 bg-gradient-to-t from-[#1C1917]/55 via-[#1C1917]/20 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-200">
          <button
            type="button"
            onClick={() => openQuickView(product.id)}
            className="flex-1 h-10 px-3 bg-[#FFFFFF] text-[#1C1917] text-[12px] font-medium tracking-wide flex items-center justify-center gap-1.5 hover:bg-[#FBF9F5] transition-colors cursor-pointer whitespace-nowrap"
          >
            <Eye className="w-3.5 h-3.5" strokeWidth={1.7} />
            Quick View
          </button>
          <button
            type="button"
            onClick={() => addToCart(product.id, selectedSize, selectedColor)}
            className="flex-1 h-10 px-3 bg-[#1C1917] text-[#FFFFFF] text-[12px] font-medium tracking-wide flex items-center justify-center gap-1.5 hover:bg-[#312B27] transition-colors cursor-pointer whitespace-nowrap"
          >
            <ShoppingBag className="w-3.5 h-3.5" strokeWidth={1.7} />
            Add to Bag
          </button>
        </div>
      </div>

      {/* Product Details */}
      <div className="flex flex-col flex-1 p-4 sm:p-5">
        {/* Quiet Unboxed Metadata */}
        <div className="flex items-center justify-between gap-2 text-[11px] tracking-[0.06em] text-[#645A52] mb-1.5">
          <span className="uppercase truncate">{product.categoryLabel}</span>
          {discount > 0 && (
            <span className="text-[#9E7B34] font-medium whitespace-nowrap shrink-0 tabular-nums">
              {discount}% off
            </span>
          )}
        </div>

        {/* Title */}
        <Link
          to={`/product/${product.id}`}
          className="font-sans text-[15px] font-medium text-[#1C1917] leading-snug hover:text-[#9E7B34] transition-colors line-clamp-2 min-h-[2.6em]"
        >
          {product.name}
        </Link>

        {/* Price Row */}
        <div className="mt-2 flex items-baseline gap-2.5 tabular-nums">
          <span className="text-[15px] font-semibold text-[#1C1917]">
            {formatINR(product.price)}
          </span>
          {product.originalPrice > product.price && (
            <span className="text-[13px] text-[#83786E] line-through">
              {formatINR(product.originalPrice)}
            </span>
          )}
        </div>

        {/* Colors & Sizes */}
        <div className="mt-3 pt-3 border-t border-[#F0EAE2] flex flex-col gap-2.5">
          <div className="flex items-center justify-between gap-2">
            <div className="flex items-center gap-1.5" role="group" aria-label="Available colours">
              {product.colors.map((color) => {
                const active = selectedColor === color.name;
                return (
                  <button
                    key={color.name}
                    type="button"
                    title={color.name}
                    aria-label={`Select colour ${color.name}`}
                    onClick={() => setSelectedColor(color.name)}
                    className={`w-4 h-4 rounded-full cursor-pointer transition-transform ${
                      active
                        ? 'ring-1 ring-offset-2 ring-[#1C1917] scale-110'
                        : 'ring-1 ring-[#D5C9BC] hover:scale-105'
                    }`}
                    style={{ backgroundColor: color.hex }}
                  />
                );
              })}
            </div>
            <span className="text-[11px] text-[#645A52] truncate">{selectedColor}</span>
          </div>

          <div className="flex items-center gap-1 flex-wrap" role="group" aria-label="Available sizes">
            {product.sizes.map((size) => {
              const active = selectedSize === size;
              return (
                <button
                  key={size}
                  type="button"
                  onClick={() => setSelectedSize(size)}
                  className={`min-w-[28px] h-7 px-1.5 text-[11px] transition-colors cursor-pointer whitespace-nowrap ${
                    active
                      ? 'bg-[#1C1917] text-[#FFFFFF] font-medium'
                      : 'bg-[#F6F1EA] text-[#4C4540] hover:bg-[#E8DED2]'
                  }`}
                >
                  {size}
                </button>
              );
            })}
          </div>
        </div>

        {/* Mobile / Always-accessible Actions */}
        <div className="mt-4 flex items-center gap-2 sm:hidden">
          <button
            type="button"
            onClick={() => addToCart(product.id, selectedSize, selectedColor)}
            className="flex-1 h-11 bg-[#1C1917] text-[#FFFFFF] text-[12px] font-medium tracking-wide flex items-center justify-center gap-1.5 active:bg-[#332C28] cursor-pointer"
          >
            <ShoppingBag className="w-3.5 h-3.5" strokeWidth={1.7} />
            Add to Cart
          </button>
          <button
            type="button"
            onClick={() => openQuickView(product.id)}
            aria-label={`Quick view ${product.name}`}
            className="w-11 h-11 border border-[#DED4C8] text-[#1C1917] flex items-center justify-center cursor-pointer"
          >
            <Eye className="w-4 h-4" strokeWidth={1.7} />
          </button>
        </div>
      </div>
    </article>
  );
};
