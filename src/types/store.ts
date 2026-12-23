export type CategorySlug =
  | 'western-wear'
  | 'traditional-wear'
  | 'sarees'
  | 'kurtis'
  | 'tops-shirts'
  | 'jeans-trousers'
  | 'dresses'
  | 'co-ord-sets'
  | 'ethnic-wear'
  | 'accessories';

export type CollectionKey =
  | 'trending-now'
  | 'best-sellers'
  | 'new-arrivals'
  | 'everyday-fashion'
  | 'party-wear'
  | 'premium-collection';

export interface ColorOption {
  name: string;
  hex: string;
}

export interface Product {
  id: string;
  name: string;
  category: CategorySlug;
  categoryLabel: string;
  price: number;
  originalPrice: number;
  image: string;
  imageClassName?: string;
  sizes: string[];
  colors: ColorOption[];
  collections: CollectionKey[];
  description: string;
  fabric: string;
  care: string;
  fit: string;
  rating: number;
  reviewsCount: number;
  tag?: string;
}

export interface CategoryItem {
  slug: CategorySlug;
  name: string;
  subtitle: string;
  image: string;
  imageClassName?: string;
}

export interface CollectionMeta {
  key: CollectionKey;
  title: string;
  subtitle: string;
  editorialNote: string;
  coverImage: string;
}

export interface CartItem {
  key: string; // productId__size__color
  productId: string;
  size: string;
  color: string;
  quantity: number;
}

export interface OrderRecord {
  orderId: string;
  createdAt: string;
  customerName: string;
  phone: string;
  address: string;
  city: string;
  postalCode: string;
  paymentMethod: 'Cash on Delivery' | 'UPI (Demo)';
  items: Array<{
    name: string;
    size: string;
    color: string;
    quantity: number;
    price: number;
  }>;
  subtotal: number;
  shipping: number;
  total: number;
}

export interface ProfileInfo {
  fullName: string;
  email: string;
  phone: string;
  city: string;
}
