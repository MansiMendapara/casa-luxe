import { beforeEach, describe, expect, it } from 'vitest';
import { computeCartSummary, useStore } from '@/store/useStore';
import { PRODUCTS } from '@/data/products';
import { INITIAL_COUPONS } from '@/data/coupons';
import { formatINR, getDiscountPercent, getEffectivePrice } from '@/utils/format';

describe('CASA LUXE Catalog & Utilities', () => {
  it('contains at least 40 demonstration products with unique IDs and SKUs', () => {
    expect(PRODUCTS.length).toBeGreaterThanOrEqual(40);
    const ids = new Set(PRODUCTS.map((p) => p.id));
    const skus = new Set(PRODUCTS.map((p) => p.sku));
    expect(ids.size).toBe(PRODUCTS.length);
    expect(skus.size).toBe(PRODUCTS.length);
  });

  it('formats INR prices and calculates discounts accurately', () => {
    expect(formatINR(124900)).toContain('1,24,900');
    expect(getEffectivePrice(138000, 124900)).toBe(124900);
    expect(getEffectivePrice(50000, undefined)).toBe(50000);
    expect(getDiscountPercent(100000, 85000)).toBe(15);
  });
});

describe('Zustand Cart, Coupon, Wishlist & Compare Store', () => {
  beforeEach(() => {
    useStore.setState({
      cart: [],
      appliedCouponCode: null,
      coupons: INITIAL_COUPONS,
      wishlist: [],
      compareIds: [],
    });
  });

  it('adds items, respects maxStock, updates quantity, and computes totals', () => {
    const store = useStore.getState();
    store.addToCart({
      key: 'prod-aurelia-sofa::var-aurelia-oatmeal',
      productId: 'prod-aurelia-sofa',
      variantId: 'var-aurelia-oatmeal',
      sku: 'CLX-SOF-001-OAT',
      name: 'Aurelia Linen Sofa',
      slug: 'aurelia-linen-sofa',
      image: '/images/sofa-studio.webp',
      colorName: 'Oatmeal Linen',
      unitPrice: 124900,
      quantity: 1,
      maxStock: 3,
    });

    expect(useStore.getState().cart).toHaveLength(1);
    useStore.getState().updateCartQuantity('prod-aurelia-sofa::var-aurelia-oatmeal', 10);
    expect(useStore.getState().cart[0].quantity).toBe(3);

    const couponRes = useStore.getState().applyCoupon('CASALUXE10', 374700);
    expect(couponRes.ok).toBe(true);

    const summary = computeCartSummary(
      useStore.getState().cart,
      INITIAL_COUPONS,
      useStore.getState().appliedCouponCode,
    );
    expect(summary.subtotal).toBe(374700);
    expect(summary.discount).toBe(37470);
    expect(summary.shippingFee).toBe(0);
    expect(summary.total).toBeGreaterThan(summary.discountedSubtotal);
  });

  it('rejects invalid or below-minimum coupons', () => {
    const bad = useStore.getState().applyCoupon('FAKECODE', 50000);
    expect(bad.ok).toBe(false);

    const low = useStore.getState().applyCoupon('ROOM15', 20000);
    expect(low.ok).toBe(false);
  });

  it('toggles wishlist and caps product comparison at 4 items', () => {
    useStore.getState().toggleWishlist('prod-luna-vase');
    expect(useStore.getState().wishlist).toContain('prod-luna-vase');
    useStore.getState().toggleWishlist('prod-luna-vase');
    expect(useStore.getState().wishlist).not.toContain('prod-luna-vase');

    ['p1', 'p2', 'p3', 'p4'].forEach((id) => {
      expect(useStore.getState().toggleCompare(id).ok).toBe(true);
    });
    expect(useStore.getState().toggleCompare('p5').ok).toBe(false);
    expect(useStore.getState().compareIds).toHaveLength(4);
  });
});
