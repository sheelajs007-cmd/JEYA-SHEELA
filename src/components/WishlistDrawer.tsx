import React from 'react';
import { Link } from 'react-router-dom';
import { Heart, ShoppingBag, Trash2, X } from 'lucide-react';
import { formatINR } from '../data/catalog';
import { useStore } from '../context/StoreContext';
import { ImageWithFallback } from './ImageWithFallback';

export const WishlistDrawer: React.FC = () => {
  const {
    isWishlistOpen,
    closeWishlist,
    wishlist,
    getProductById,
    removeFromWishlist,
    addToCart,
    openCart,
  } = useStore();

  if (!isWishlistOpen) return null;

  return (
    <div className="fixed inset-0 z-50 flex justify-end" role="dialog" aria-modal="true" aria-label="Wishlist">
      <div
        className="absolute inset-0 bg-[#1C1917]/50 backdrop-blur-[2px] animate-fade-backdrop"
        onClick={closeWishlist}
      />

      <aside className="relative z-10 w-full max-w-[420px] h-full bg-[#FBF9F5] border-l border-[#E4DAD0] flex flex-col shadow-2xl animate-slide-in-right">
        <div className="px-6 h-16 flex items-center justify-between border-b border-[#E4DAD0] bg-[#FFFFFF]">
          <div className="flex items-center gap-2.5">
            <Heart className="w-4 h-4 text-[#C5A059]" strokeWidth={1.7} />
            <h2 className="font-serif text-[22px] font-medium text-[#1C1917]">
              Saved Wishlist ({wishlist.length})
            </h2>
          </div>
          <button
            type="button"
            onClick={closeWishlist}
            aria-label="Close wishlist"
            className="w-9 h-9 flex items-center justify-center text-[#1C1917] hover:text-[#C5A059] cursor-pointer"
          >
            <X className="w-5 h-5" strokeWidth={1.6} />
          </button>
        </div>

        <div className="flex-1 overflow-y-auto px-6 py-5">
          {wishlist.length === 0 ? (
            <div className="h-full flex flex-col items-center justify-center text-center py-12">
              <Heart className="w-10 h-10 text-[#C5A059]/70 mb-4" strokeWidth={1.3} />
              <p className="font-serif text-2xl text-[#1C1917] mb-2">No saved pieces yet</p>
              <p className="text-sm text-[#645A52] max-w-xs mb-6">
                Tap the heart icon on any silhouette to save it here for later.
              </p>
              <Link
                to="/collections"
                onClick={closeWishlist}
                className="px-6 py-3 bg-[#1C1917] text-[#FFFFFF] text-xs font-medium tracking-[0.1em] uppercase hover:bg-[#312B27] transition-colors"
              >
                Explore Collections
              </Link>
            </div>
          ) : (
            <ul className="divide-y divide-[#EAE2D8]">
              {wishlist.map((productId) => {
                const product = getProductById(productId);
                if (!product) return null;
                const defaultSize = product.sizes.includes('M') ? 'M' : product.sizes[0];
                const defaultColor = product.colors[0].name;

                return (
                  <li key={product.id} className="py-4 flex gap-4">
                    <Link
                      to={`/product/${product.id}`}
                      onClick={closeWishlist}
                      className="w-20 h-26 shrink-0 bg-[#F3EDE4] overflow-hidden"
                    >
                      <ImageWithFallback
                        src={product.image}
                        alt={product.name}
                        fallbackTitle={product.name}
                        className={`w-full h-full object-cover ${product.imageClassName || 'object-top'}`}
                      />
                    </Link>

                    <div className="flex-1 min-w-0 flex flex-col justify-between">
                      <div>
                        <div className="flex items-start justify-between gap-2">
                          <Link
                            to={`/product/${product.id}`}
                            onClick={closeWishlist}
                            className="text-sm font-medium text-[#1C1917] leading-snug hover:text-[#9E7B34] line-clamp-2"
                          >
                            {product.name}
                          </Link>
                          <button
                            type="button"
                            onClick={() => removeFromWishlist(product.id)}
                            aria-label={`Remove ${product.name} from wishlist`}
                            className="p-1 text-[#83786E] hover:text-[#1C1917] cursor-pointer shrink-0"
                          >
                            <Trash2 className="w-4 h-4" strokeWidth={1.5} />
                          </button>
                        </div>
                        <p className="mt-1 text-sm font-semibold text-[#1C1917] tabular-nums">
                          {formatINR(product.price)}
                        </p>
                      </div>

                      <button
                        type="button"
                        onClick={() => {
                          addToCart(product.id, defaultSize, defaultColor);
                          removeFromWishlist(product.id);
                          openCart();
                        }}
                        className="mt-3 h-9 px-3 bg-[#1C1917] text-[#FFFFFF] text-[11px] font-medium tracking-[0.06em] uppercase flex items-center justify-center gap-1.5 hover:bg-[#312B27] transition-colors cursor-pointer"
                      >
                        <ShoppingBag className="w-3.5 h-3.5" strokeWidth={1.6} />
                        Move to Bag ({defaultSize})
                      </button>
                    </div>
                  </li>
                );
              })}
            </ul>
          )}
        </div>
      </aside>
    </div>
  );
};
