import React, { createContext, useContext, useEffect, useMemo, useState } from 'react';
import { PRODUCTS } from '../data/catalog';
import type { CartItem, OrderRecord, Product, ProfileInfo } from '../types/store';

const CART_STORAGE_KEY = 'aurelia_cart_v1';
const WISHLIST_STORAGE_KEY = 'aurelia_wishlist_v1';
const ORDERS_STORAGE_KEY = 'aurelia_orders_v1';
const PROFILE_STORAGE_KEY = 'aurelia_profile_v1';

export const FREE_SHIPPING_THRESHOLD = 2999;
export const STANDARD_SHIPPING_FEE = 149;

interface ToastMessage {
  id: number;
  text: string;
}

interface StoreContextValue {
  products: Product[];
  cart: CartItem[];
  wishlist: string[];
  orders: OrderRecord[];
  profile: ProfileInfo;
  cartCount: number;
  cartSubtotal: number;
  cartSavings: number;
  cartShipping: number;
  cartTotal: number;
  addToCart: (productId: string, size: string, color: string, quantity?: number) => void;
  removeFromCart: (itemKey: string) => void;
  updateCartQuantity: (itemKey: string, delta: number) => void;
  clearCart: () => void;
  toggleWishlist: (productId: string) => void;
  removeFromWishlist: (productId: string) => void;
  isWishlisted: (productId: string) => boolean;
  placeDemoOrder: (details: Omit<OrderRecord, 'orderId' | 'createdAt' | 'items' | 'subtotal' | 'shipping' | 'total'>) => OrderRecord;
  updateProfile: (next: ProfileInfo) => void;
  getProductById: (id: string) => Product | undefined;

  isCartOpen: boolean;
  openCart: () => void;
  closeCart: () => void;
  isWishlistOpen: boolean;
  openWishlist: () => void;
  closeWishlist: () => void;
  isSearchOpen: boolean;
  openSearch: () => void;
  closeSearch: () => void;
  isProfileOpen: boolean;
  openProfile: () => void;
  closeProfile: () => void;
  quickViewProductId: string | null;
  openQuickView: (productId: string) => void;
  closeQuickView: () => void;
  toast: ToastMessage | null;
  showToast: (text: string) => void;
}

const StoreContext = createContext<StoreContextValue | undefined>(undefined);

function readJSON<T>(key: string, fallback: T): T {
  try {
    const raw = window.localStorage.getItem(key);
    if (!raw) return fallback;
    return JSON.parse(raw) as T;
  } catch {
    return fallback;
  }
}

export const StoreProvider: React.FC<{ children: React.ReactNode }> = ({ children }) => {
  const [cart, setCart] = useState<CartItem[]>(() => readJSON<CartItem[]>(CART_STORAGE_KEY, []));
  const [wishlist, setWishlist] = useState<string[]>(() =>
    readJSON<string[]>(WISHLIST_STORAGE_KEY, [])
  );
  const [orders, setOrders] = useState<OrderRecord[]>(() =>
    readJSON<OrderRecord[]>(ORDERS_STORAGE_KEY, [])
  );
  const [profile, setProfile] = useState<ProfileInfo>(() =>
    readJSON<ProfileInfo>(PROFILE_STORAGE_KEY, {
      fullName: 'Guest Shopper',
      email: 'guest@example.com',
      phone: '',
      city: 'Mumbai',
    })
  );

  const [isCartOpen, setIsCartOpen] = useState(false);
  const [isWishlistOpen, setIsWishlistOpen] = useState(false);
  const [isSearchOpen, setIsSearchOpen] = useState(false);
  const [isProfileOpen, setIsProfileOpen] = useState(false);
  const [quickViewProductId, setQuickViewProductId] = useState<string | null>(null);
  const [toast, setToast] = useState<ToastMessage | null>(null);

  useEffect(() => {
    try {
      window.localStorage.setItem(CART_STORAGE_KEY, JSON.stringify(cart));
    } catch {
      // Ignore storage quota errors
    }
  }, [cart]);

  useEffect(() => {
    try {
      window.localStorage.setItem(WISHLIST_STORAGE_KEY, JSON.stringify(wishlist));
    } catch {
      // Ignore storage quota errors
    }
  }, [wishlist]);

  useEffect(() => {
    try {
      window.localStorage.setItem(ORDERS_STORAGE_KEY, JSON.stringify(orders));
    } catch {
      // Ignore storage quota errors
    }
  }, [orders]);

  useEffect(() => {
    try {
      window.localStorage.setItem(PROFILE_STORAGE_KEY, JSON.stringify(profile));
    } catch {
      // Ignore storage quota errors
    }
  }, [profile]);

  const showToast = (text: string) => {
    const id = Date.now();
    setToast({ id, text });
    window.setTimeout(() => {
      setToast((current) => (current && current.id === id ? null : current));
    }, 2800);
  };

  const getProductById = (id: string) => PRODUCTS.find((p) => p.id === id);

  const addToCart = (productId: string, size: string, color: string, quantity = 1) => {
    const product = getProductById(productId);
    if (!product) return;
    const key = `${productId}__${size}__${color}`;
    setCart((prev) => {
      const existing = prev.find((item) => item.key === key);
      if (existing) {
        return prev.map((item) =>
          item.key === key ? { ...item, quantity: item.quantity + quantity } : item
        );
      }
      return [...prev, { key, productId, size, color, quantity }];
    });
    showToast(`Added ${product.name} (${size}) to bag`);
  };

  const removeFromCart = (itemKey: string) => {
    setCart((prev) => prev.filter((item) => item.key !== itemKey));
  };

  const updateCartQuantity = (itemKey: string, delta: number) => {
    setCart((prev) =>
      prev
        .map((item) =>
          item.key === itemKey ? { ...item, quantity: item.quantity + delta } : item
        )
        .filter((item) => item.quantity > 0)
    );
  };

  const clearCart = () => setCart([]);

  const toggleWishlist = (productId: string) => {
    const product = getProductById(productId);
    setWishlist((prev) => {
      const exists = prev.includes(productId);
      if (exists) {
        if (product) showToast(`Removed ${product.name} from wishlist`);
        return prev.filter((id) => id !== productId);
      }
      if (product) showToast(`Saved ${product.name} to wishlist`);
      return [...prev, productId];
    });
  };

  const removeFromWishlist = (productId: string) => {
    setWishlist((prev) => prev.filter((id) => id !== productId));
  };

  const isWishlisted = (productId: string) => wishlist.includes(productId);

  const { cartCount, cartSubtotal, cartSavings, cartShipping, cartTotal } = useMemo(() => {
    let count = 0;
    let subtotal = 0;
    let savings = 0;
    for (const item of cart) {
      const product = PRODUCTS.find((p) => p.id === item.productId);
      if (!product) continue;
      count += item.quantity;
      subtotal += product.price * item.quantity;
      savings += Math.max(0, product.originalPrice - product.price) * item.quantity;
    }
    const shipping =
      subtotal === 0 ? 0 : subtotal >= FREE_SHIPPING_THRESHOLD ? 0 : STANDARD_SHIPPING_FEE;
    return {
      cartCount: count,
      cartSubtotal: subtotal,
      cartSavings: savings,
      cartShipping: shipping,
      cartTotal: subtotal + shipping,
    };
  }, [cart]);

  const placeDemoOrder: StoreContextValue['placeDemoOrder'] = (details) => {
    const lineItems = cart
      .map((item) => {
        const product = getProductById(item.productId);
        if (!product) return null;
        return {
          name: product.name,
          size: item.size,
          color: item.color,
          quantity: item.quantity,
          price: product.price,
        };
      })
      .filter((x): x is NonNullable<typeof x> => x !== null);

    const record: OrderRecord = {
      orderId: `AUR-${Math.floor(1000 + Math.random() * 9000)}`,
      createdAt: new Date().toLocaleDateString('en-IN', {
        day: 'numeric',
        month: 'short',
        year: 'numeric',
      }),
      ...details,
      items: lineItems,
      subtotal: cartSubtotal,
      shipping: cartShipping,
      total: cartTotal,
    };

    setOrders((prev) => [record, ...prev]);
    setCart([]);
    showToast(`Order ${record.orderId} confirmed`);
    return record;
  };

  const updateProfile = (next: ProfileInfo) => {
    setProfile(next);
    showToast('Profile preferences saved');
  };

  // Close overlays cleanly on Escape key
  useEffect(() => {
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') {
        setIsCartOpen(false);
        setIsWishlistOpen(false);
        setIsSearchOpen(false);
        setIsProfileOpen(false);
        setQuickViewProductId(null);
      }
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, []);

  const value: StoreContextValue = {
    products: PRODUCTS,
    cart,
    wishlist,
    orders,
    profile,
    cartCount,
    cartSubtotal,
    cartSavings,
    cartShipping,
    cartTotal,
    addToCart,
    removeFromCart,
    updateCartQuantity,
    clearCart,
    toggleWishlist,
    removeFromWishlist,
    isWishlisted,
    placeDemoOrder,
    updateProfile,
    getProductById,
    isCartOpen,
    openCart: () => {
      setIsWishlistOpen(false);
      setIsSearchOpen(false);
      setIsProfileOpen(false);
      setIsCartOpen(true);
    },
    closeCart: () => setIsCartOpen(false),
    isWishlistOpen,
    openWishlist: () => {
      setIsCartOpen(false);
      setIsSearchOpen(false);
      setIsProfileOpen(false);
      setIsWishlistOpen(true);
    },
    closeWishlist: () => setIsWishlistOpen(false),
    isSearchOpen,
    openSearch: () => {
      setIsCartOpen(false);
      setIsWishlistOpen(false);
      setIsProfileOpen(false);
      setIsSearchOpen(true);
    },
    closeSearch: () => setIsSearchOpen(false),
    isProfileOpen,
    openProfile: () => {
      setIsCartOpen(false);
      setIsWishlistOpen(false);
      setIsSearchOpen(false);
      setIsProfileOpen(true);
    },
    closeProfile: () => setIsProfileOpen(false),
    quickViewProductId,
    openQuickView: (id: string) => setQuickViewProductId(id),
    closeQuickView: () => setQuickViewProductId(null),
    toast,
    showToast,
  };

  return <StoreContext.Provider value={value}>{children}</StoreContext.Provider>;
};

export function useStore(): StoreContextValue {
  const ctx = useContext(StoreContext);
  if (!ctx) throw new Error('useStore must be used inside StoreProvider');
  return ctx;
}
