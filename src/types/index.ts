export type MainCategory = 'Furniture' | 'Home Décor' | 'Lighting' | 'Textiles';

export type RoomType =
  | 'Living Room'
  | 'Bedroom'
  | 'Dining Room'
  | 'Home Office'
  | 'Outdoor Spaces'
  | 'Entryway';

export type CollectionName =
  | 'Modern Minimalism'
  | 'Scandinavian Living'
  | 'Japandi Collection'
  | 'Contemporary Luxury'
  | 'Natural Living'
  | 'Timeless Classics';

export type InteriorStyle =
  | 'Modern'
  | 'Minimalist'
  | 'Scandinavian'
  | 'Japandi'
  | 'Contemporary'
  | 'Classic'
  | 'Bohemian';

export interface ProductVariant {
  id: string;
  sku: string;
  colorName: string;
  colorHex: string;
  fabric?: string;
  woodFinish?: string;
  size?: string;
  price: number;
  discountedPrice?: number;
  stock: number;
  image?: string;
}

export interface Product {
  id: string;
  sku: string;
  name: string;
  slug: string;
  category: MainCategory;
  subcategory: string;
  collection: CollectionName;
  roomType: RoomType;
  interiorStyle: InteriorStyle;
  description: string;
  price: number;
  discountedPrice?: number;
  material: string;
  dimensions: string;
  weight: string;
  colors: { name: string; hex: string }[];
  variants: ProductVariant[];
  stock: number;
  careInstructions: string;
  assemblyInfo: string;
  images: string[];
  relatedIds: string[];
  isFeatured?: boolean;
  isBestSeller?: boolean;
  demoSalesCount?: number;
  createdAt: string;
  customizable?: boolean;
}

export interface CartItem {
  key: string;
  productId: string;
  variantId: string;
  sku: string;
  name: string;
  slug: string;
  image: string;
  colorName: string;
  fabric?: string;
  woodFinish?: string;
  size?: string;
  unitPrice: number;
  quantity: number;
  maxStock: number;
  bundleName?: string;
}

export interface Coupon {
  code: string;
  description: string;
  type: 'percentage' | 'fixed';
  value: number;
  minSubtotal: number;
  active: boolean;
}

export interface DemoAddress {
  id: string;
  label: string;
  fullName: string;
  phone: string;
  line1: string;
  line2?: string;
  city: string;
  state: string;
  pincode: string;
  isDefault?: boolean;
}

export type OrderStatus = 'Placed' | 'Confirmed' | 'In Transit' | 'Delivered' | 'Cancelled';

export interface OrderRecord {
  id: string;
  createdAt: string;
  customerName: string;
  customerEmail: string;
  customerPhone: string;
  shippingAddress: Omit<DemoAddress, 'id' | 'label' | 'isDefault'>;
  deliveryMethod: 'standard' | 'white-glove';
  assemblyRequested: boolean;
  paymentMethod: 'demo-card' | 'demo-upi' | 'demo-cod';
  items: CartItem[];
  subtotal: number;
  discount: number;
  couponCode?: string;
  shippingFee: number;
  assemblyFee: number;
  gstAmount: number;
  total: number;
  status: OrderStatus;
  estimatedDelivery: string;
  isDemoOrder: true;
}

export interface ConsultationRequest {
  id: string;
  createdAt: string;
  name: string;
  email: string;
  phone: string;
  roomType: RoomType;
  preferredStyle: InteriorStyle;
  budgetRange: string;
  preferredDate: string;
  requirements: string;
  status: 'Scheduled' | 'Reviewed' | 'Completed';
  isDemo: boolean;
}

export interface LookbookHotspot {
  id: string;
  productId: string;
  xPercent: number;
  yPercent: number;
  note?: string;
}

export interface LookbookScene {
  id: string;
  slug: string;
  title: string;
  roomType: RoomType;
  style: InteriorStyle;
  description: string;
  image: string;
  bundleDiscountPercent: number;
  hotspots: LookbookHotspot[];
}

export interface RoomBundle {
  id: string;
  slug: string;
  title: string;
  roomType: RoomType;
  style: InteriorStyle;
  description: string;
  image: string;
  productIds: string[];
  discountPercent: number;
}

export interface BlogArticle {
  id: string;
  slug: string;
  title: string;
  category: string;
  readTime: string;
  publishedAt: string;
  author: string;
  excerpt: string;
  coverImage: string;
  content: string[];
  featuredProductIds: string[];
}
