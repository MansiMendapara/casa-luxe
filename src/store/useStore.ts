import { create } from 'zustand';
import { persist } from 'zustand/middleware';
import type {
  CartItem,
  Coupon,
  DemoAddress,
  OrderRecord,
  OrderStatus,
  Product,
} from '@/types';
import { INITIAL_COUPONS } from '@/data/coupons';

export interface DemoUser {
  signedIn: boolean;
  name: string;
  email: string;
  role: 'customer' | 'admin';
}

const INITIAL_DEMO_ORDERS: OrderRecord[] = [
  {
    id: 'CLX-2026-4812',
    createdAt: '2026-11-18T10:30:00.000Z',
    customerName: 'Aarav Mehta (Demo)',
    customerEmail: 'demo.customer@casaluxe.example',
    customerPhone: '+91 98000 00001',
    shippingAddress: {
      fullName: 'Aarav Mehta (Demo)',
      phone: '+91 98000 00001',
      line1: '402 Horizon Crest, Bandra West',
      city: 'Mumbai',
      state: 'Maharashtra',
      pincode: '400050',
    },
    deliveryMethod: 'white-glove',
    assemblyRequested: true,
    paymentMethod: 'demo-card',
    items: [
      {
        key: 'prod-aurelia-sofa::var-aurelia-oatmeal',
        productId: 'prod-aurelia-sofa',
        variantId: 'var-aurelia-oatmeal',
        sku: 'CLX-SOF-001-OAT',
        name: 'Aurelia Linen Sofa',
        slug: 'aurelia-linen-sofa',
        image: '/images/sofa-studio.webp',
        colorName: 'Oatmeal Linen',
        fabric: 'Belgian Linen',
        woodFinish: 'Natural European Oak',
        size: '3-Seater (220 cm)',
        unitPrice: 124900,
        quantity: 1,
        maxStock: 8,
      },
      {
        key: 'prod-luna-vase::var-luna-ivory',
        productId: 'prod-luna-vase',
        variantId: 'var-luna-ivory',
        sku: 'CLX-DEC-025-IVR',
        name: 'Luna Ceramic Vase',
        slug: 'luna-ceramic-vase',
        image: '/images/decor-studio.webp',
        colorName: 'Matte Ivory',
        unitPrice: 4800,
        quantity: 2,
        maxStock: 24,
      },
    ],
    subtotal: 134500,
    discount: 13450,
    couponCode: 'CASALUXE10',
    shippingFee: 0,
    assemblyFee: 2500,
    gstAmount: 21789,
    total: 145339,
    status: 'Delivered',
    estimatedDelivery: 'Delivered on 28 Nov 2026',
    isDemoOrder: true,
  },
  {
    id: 'CLX-2026-5094',
    createdAt: '2026-12-12T14:15:00.000Z',
    customerName: 'Diya Kapoor (Demo)',
    customerEmail: 'diya.demo@casaluxe.example',
    customerPhone: '+91 98000 00002',
    shippingAddress: {
      fullName: 'Diya Kapoor (Demo)',
      phone: '+91 98000 00002',
      line1: '18 Indiranagar 100 Feet Road',
      city: 'Bengaluru',
      state: 'Karnataka',
      pincode: '560038',
    },
    deliveryMethod: 'standard',
    assemblyRequested: false,
    paymentMethod: 'demo-upi',
    items: [
      {
        key: 'prod-oslo-coffee-table::var-oslo-oak',
        productId: 'prod-oslo-coffee-table',
        variantId: 'var-oslo-oak',
        sku: 'CLX-TBL-009-OAK',
        name: 'Oslo Oak Coffee Table',
        slug: 'oslo-oak-coffee-table',
        image: '/images/coffee-table-studio.webp',
        colorName: 'Natural Oak',
        woodFinish: 'Natural European Oak',
        size: '120 × 70 cm',
        unitPrice: 38900,
        quantity: 1,
        maxStock: 12,
      },
    ],
    subtotal: 38900,
    discount: 0,
    shippingFee: 1500,
    assemblyFee: 0,
    gstAmount: 7002,
    total: 47402,
    status: 'In Transit',
    estimatedDelivery: 'Expected 29 Dec 2026',
    isDemoOrder: true,
  },
];

const INITIAL_DEMO_ADDRESSES: DemoAddress[] = [
  {
    id: 'addr-demo-1',
    label: 'Home (Demo)',
    fullName: 'Mansi Studio Sample',
    phone: '+91 98000 00000',
    line1: '14 Pali Hill Residences, Bandra West',
    city: 'Mumbai',
    state: 'Maharashtra',
    pincode: '400050',
    isDefault: true,
  },
  {
    id: 'addr-demo-2',
    label: 'Design Studio (Demo)',
    fullName: 'Mansi Studio Sample',
    phone: '+91 98000 00000',
    line1: '27 Lavelle Road, Suite 4B',
    city: 'Bengaluru',
    state: 'Karnataka',
    pincode: '560001',
    isDefault: false,
  },
];

interface StoreState {
  // Cart & Promotions
  cart: CartItem[];
  appliedCouponCode: string | null;
  coupons: Coupon[];

  // Wishlist, Comparison, Recently Viewed
  wishlist: string[];
  compareIds: string[];
  recentlyViewedIds: string[];

  // Demo Orders & Account
  demoOrders: OrderRecord[];
  demoUser: DemoUser | null;
  demoAddresses: DemoAddress[];

  // Admin Catalog Overrides & Storefront Announcements (non-sensitive demo state)
  productOverrides: Record<string, Partial<Product>>;
  customProducts: Product[];
  deletedProductIds: string[];
  announcementText: string;

  // Ephemeral UI State
  cartDrawerOpen: boolean;
  searchOpen: boolean;
  quickViewProductId: string | null;
  toastMessage: string | null;

  // Actions
  addToCart: (item: CartItem) => void;
  addManyToCart: (items: CartItem[]) => void;
  removeFromCart: (key: string) => void;
  updateCartQuantity: (key: string, quantity: number) => void;
  clearCart: () => void;
  applyCoupon: (code: string, subtotal: number) => { ok: boolean; message: string };
  removeCoupon: () => void;

  toggleWishlist: (productId: string) => void;
  toggleCompare: (productId: string) => { ok: boolean; message: string };
  removeFromCompare: (productId: string) => void;
  clearCompare: () => void;
  trackRecentlyViewed: (productId: string) => void;

  placeDemoOrder: (order: OrderRecord) => void;
  updateOrderStatus: (orderId: string, status: OrderStatus) => void;

  signInDemo: (user: Omit<DemoUser, 'signedIn'>) => void;
  signOutDemo: () => void;
  addDemoAddress: (address: Omit<DemoAddress, 'id'>) => void;
  removeDemoAddress: (id: string) => void;

  // Admin Demo Mutations
  upsertAdminProduct: (product: Product, isNew: boolean) => void;
  deleteAdminProduct: (productId: string) => void;
  addCoupon: (coupon: Coupon) => void;
  toggleCouponActive: (code: string) => void;
  setAnnouncementText: (text: string) => void;

  // UI Helpers
  setCartDrawerOpen: (open: boolean) => void;
  setSearchOpen: (open: boolean) => void;
  setQuickViewProductId: (id: string | null) => void;
  showToast: (msg: string) => void;
  clearToast: () => void;
}

export const useStore = create<StoreState>()(
  persist(
    (set, get) => ({
      cart: [],
      appliedCouponCode: null,
      coupons: INITIAL_COUPONS,
      wishlist: ['prod-aurelia-sofa', 'prod-kyoto-bed', 'prod-luna-vase'],
      compareIds: ['prod-aurelia-sofa', 'prod-solstice-chair'],
      recentlyViewedIds: [],
      demoOrders: INITIAL_DEMO_ORDERS,
      demoUser: null,
      demoAddresses: INITIAL_DEMO_ADDRESSES,
      productOverrides: {},
      customProducts: [],
      deletedProductIds: [],
      announcementText:
        'Complimentary White-Glove Threshold Delivery on orders above ₹45,000 · Use code CASALUXE10 for 10% off (Demo)',

      cartDrawerOpen: false,
      searchOpen: false,
      quickViewProductId: null,
      toastMessage: null,

      addToCart: (incoming) => {
        set((state) => {
          const existing = state.cart.find((item) => item.key === incoming.key);
          if (existing) {
            const nextQty = Math.min(existing.quantity + incoming.quantity, incoming.maxStock);
            return {
              cart: state.cart.map((item) =>
                item.key === incoming.key ? { ...item, quantity: nextQty } : item,
              ),
              cartDrawerOpen: true,
              toastMessage: `Updated ${incoming.name} quantity in your bag`,
            };
          }
          return {
            cart: [...state.cart, incoming],
            cartDrawerOpen: true,
            toastMessage: `Added ${incoming.name} to your bag`,
          };
        });
      },

      addManyToCart: (incomingList) => {
        set((state) => {
          const nextCart = [...state.cart];
          for (const incoming of incomingList) {
            const idx = nextCart.findIndex((i) => i.key === incoming.key);
            if (idx >= 0) {
              nextCart[idx] = {
                ...nextCart[idx],
                quantity: Math.min(nextCart[idx].quantity + incoming.quantity, incoming.maxStock),
              };
            } else {
              nextCart.push(incoming);
            }
          }
          return {
            cart: nextCart,
            cartDrawerOpen: true,
            toastMessage: `Added ${incomingList.length} curated pieces to your bag`,
          };
        });
      },

      removeFromCart: (key) =>
        set((state) => ({
          cart: state.cart.filter((item) => item.key !== key),
        })),

      updateCartQuantity: (key, quantity) =>
        set((state) => {
          if (quantity <= 0) {
            return { cart: state.cart.filter((item) => item.key !== key) };
          }
          return {
            cart: state.cart.map((item) =>
              item.key === key
                ? { ...item, quantity: Math.min(quantity, item.maxStock) }
                : item,
            ),
          };
        }),

      clearCart: () => set({ cart: [], appliedCouponCode: null }),

      applyCoupon: (rawCode, subtotal) => {
        const normalized = rawCode.trim().toUpperCase();
        const coupon = get().coupons.find((c) => c.code === normalized && c.active);
        if (!coupon) {
          return { ok: false, message: 'Coupon code not found or inactive.' };
        }
        if (subtotal < coupon.minSubtotal) {
          return {
            ok: false,
            message: `Minimum subtotal of ₹${coupon.minSubtotal.toLocaleString('en-IN')} required for ${coupon.code}.`,
          };
        }
        set({ appliedCouponCode: coupon.code, toastMessage: `Applied coupon ${coupon.code}` });
        return { ok: true, message: coupon.description };
      },

      removeCoupon: () => set({ appliedCouponCode: null }),

      toggleWishlist: (productId) =>
        set((state) => {
          const exists = state.wishlist.includes(productId);
          return {
            wishlist: exists
              ? state.wishlist.filter((id) => id !== productId)
              : [...state.wishlist, productId],
            toastMessage: exists ? 'Removed from wishlist' : 'Saved to wishlist',
          };
        }),

      toggleCompare: (productId) => {
        const current = get().compareIds;
        if (current.includes(productId)) {
          set({
            compareIds: current.filter((id) => id !== productId),
            toastMessage: 'Removed from comparison',
          });
          return { ok: true, message: 'Removed from comparison.' };
        }
        if (current.length >= 4) {
          set({ toastMessage: 'You can compare up to 4 products at a time.' });
          return { ok: false, message: 'Comparison limit is 4 products.' };
        }
        set({
          compareIds: [...current, productId],
          toastMessage: 'Added to product comparison',
        });
        return { ok: true, message: 'Added to comparison.' };
      },

      removeFromCompare: (productId) =>
        set((state) => ({
          compareIds: state.compareIds.filter((id) => id !== productId),
        })),

      clearCompare: () => set({ compareIds: [] }),

      trackRecentlyViewed: (productId) =>
        set((state) => {
          const filtered = state.recentlyViewedIds.filter((id) => id !== productId);
          return { recentlyViewedIds: [productId, ...filtered].slice(0, 8) };
        }),

      placeDemoOrder: (order) =>
        set((state) => ({
          demoOrders: [order, ...state.demoOrders],
          cart: [],
          appliedCouponCode: null,
        })),

      updateOrderStatus: (orderId, status) =>
        set((state) => ({
          demoOrders: state.demoOrders.map((order) =>
            order.id === orderId ? { ...order, status } : order,
          ),
          toastMessage: `Order ${orderId} marked as ${status}`,
        })),

      signInDemo: (user) =>
        set({
          demoUser: { ...user, signedIn: true },
          toastMessage: `Signed in to Demonstration Account (${user.name})`,
        }),

      signOutDemo: () =>
        set({
          demoUser: null,
          toastMessage: 'Signed out of Demonstration Account',
        }),

      addDemoAddress: (addr) =>
        set((state) => ({
          demoAddresses: [
            ...state.demoAddresses.map((a) => (addr.isDefault ? { ...a, isDefault: false } : a)),
            { ...addr, id: `addr-${Date.now()}` },
          ],
          toastMessage: 'Added demonstration delivery address',
        })),

      removeDemoAddress: (id) =>
        set((state) => ({
          demoAddresses: state.demoAddresses.filter((a) => a.id !== id),
        })),

      upsertAdminProduct: (product, isNew) =>
        set((state) => {
          if (isNew) {
            return {
              customProducts: [product, ...state.customProducts],
              toastMessage: `Created demonstration product ${product.name}`,
            };
          }
          const isCustom = state.customProducts.some((p) => p.id === product.id);
          if (isCustom) {
            return {
              customProducts: state.customProducts.map((p) => (p.id === product.id ? product : p)),
              toastMessage: `Updated ${product.name}`,
            };
          }
          return {
            productOverrides: {
              ...state.productOverrides,
              [product.id]: product,
            },
            toastMessage: `Updated ${product.name}`,
          };
        }),

      deleteAdminProduct: (productId) =>
        set((state) => ({
          customProducts: state.customProducts.filter((p) => p.id !== productId),
          deletedProductIds: state.deletedProductIds.includes(productId)
            ? state.deletedProductIds
            : [...state.deletedProductIds, productId],
          toastMessage: 'Removed product from demonstration catalog',
        })),

      addCoupon: (coupon) =>
        set((state) => ({
          coupons: [coupon, ...state.coupons.filter((c) => c.code !== coupon.code)],
          toastMessage: `Saved coupon ${coupon.code}`,
        })),

      toggleCouponActive: (code) =>
        set((state) => ({
          coupons: state.coupons.map((c) => (c.code === code ? { ...c, active: !c.active } : c)),
        })),

      setAnnouncementText: (text) =>
        set({ announcementText: text, toastMessage: 'Updated storefront announcement banner' }),

      setCartDrawerOpen: (open) => set({ cartDrawerOpen: open }),
      setSearchOpen: (open) => set({ searchOpen: open }),
      setQuickViewProductId: (id) => set({ quickViewProductId: id }),
      showToast: (msg) => set({ toastMessage: msg }),
      clearToast: () => set({ toastMessage: null }),
    }),
    {
      name: 'casa-luxe-demo-store-v1',
      partialize: (state) => ({
        cart: state.cart,
        appliedCouponCode: state.appliedCouponCode,
        coupons: state.coupons,
        wishlist: state.wishlist,
        compareIds: state.compareIds,
        recentlyViewedIds: state.recentlyViewedIds,
        demoOrders: state.demoOrders,
        demoUser: state.demoUser,
        demoAddresses: state.demoAddresses,
        productOverrides: state.productOverrides,
        customProducts: state.customProducts,
        deletedProductIds: state.deletedProductIds,
        announcementText: state.announcementText,
      }),
    },
  ),
);

export function computeCartSummary(
  cart: CartItem[],
  coupons: Coupon[],
  appliedCouponCode: string | null,
  deliveryMethod: 'standard' | 'white-glove' = 'standard',
  assemblyRequested = false,
) {
  const subtotal = cart.reduce((sum, item) => sum + item.unitPrice * item.quantity, 0);
  const coupon = appliedCouponCode
    ? coupons.find((c) => c.code === appliedCouponCode && c.active)
    : undefined;

  let discount = 0;
  if (coupon && subtotal >= coupon.minSubtotal) {
    discount =
      coupon.type === 'percentage'
        ? Math.round((subtotal * coupon.value) / 100)
        : Math.min(coupon.value, subtotal);
  }

  const discountedSubtotal = Math.max(0, subtotal - discount);
  const freeShippingThreshold = 45000;
  const standardFee = subtotal === 0 || discountedSubtotal >= freeShippingThreshold ? 0 : 1500;
  const shippingFee =
    subtotal === 0 ? 0 : deliveryMethod === 'white-glove' ? 2500 : standardFee;
  const assemblyFee = subtotal === 0 || !assemblyRequested ? 0 : 1200;
  // Illustrative GST (18% included or shown transparently as demo tax breakdown)
  const gstAmount = Math.round(discountedSubtotal * 0.18);
  const total = discountedSubtotal + shippingFee + assemblyFee + gstAmount;
  const amountToFreeShipping = Math.max(0, freeShippingThreshold - discountedSubtotal);

  return {
    subtotal,
    discount,
    coupon,
    discountedSubtotal,
    shippingFee,
    assemblyFee,
    gstAmount,
    total,
    freeShippingThreshold,
    amountToFreeShipping,
  };
}
