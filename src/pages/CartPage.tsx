import { useState } from 'react';
import { Link } from 'react-router-dom';
import { Minus, Plus, ShoppingBag, Tag, Trash2, Truck } from 'lucide-react';
import { computeCartSummary, useStore } from '@/store/useStore';
import { Breadcrumbs } from '@/components/common/Breadcrumbs';
import { DemoNoticeBanner } from '@/components/common/DemoNoticeBanner';
import { formatINR } from '@/utils/format';
import { usePageMeta } from '@/utils/seo';

export function CartPage() {
  usePageMeta({
    title: 'Shopping Bag',
    description: 'Review your selected CASA LUXE furniture and home décor items.',
    canonicalPath: '/cart',
    noIndex: true,
  });

  const cart = useStore((s) => s.cart);
  const coupons = useStore((s) => s.coupons);
  const appliedCouponCode = useStore((s) => s.appliedCouponCode);
  const updateQty = useStore((s) => s.updateCartQuantity);
  const removeFromCart = useStore((s) => s.removeFromCart);
  const applyCoupon = useStore((s) => s.applyCoupon);
  const removeCoupon = useStore((s) => s.removeCoupon);

  const [couponInput, setCouponInput] = useState('');
  const [couponFeedback, setCouponFeedback] = useState<{ ok: boolean; msg: string } | null>(null);

  const summary = computeCartSummary(cart, coupons, appliedCouponCode);
  const progress = Math.min(
    100,
    Math.round((summary.discountedSubtotal / summary.freeShippingThreshold) * 100),
  );

  const handleApplyCoupon = (e: React.FormEvent) => {
    e.preventDefault();
    const res = applyCoupon(couponInput, summary.subtotal);
    setCouponFeedback({ ok: res.ok, msg: res.message });
    if (res.ok) setCouponInput('');
  };

  return (
    <div className="luxury-container py-10 lg:py-14">
      <Breadcrumbs items={[{ label: 'Shopping Bag' }]} />
      <div className="mb-8 border-b border-sand/60 pb-6">
        <p className="editorial-kicker">Your Selection</p>
        <h1 className="mt-2 font-serif text-3xl text-charcoal sm:text-4xl">
          Shopping Bag ({cart.reduce((sum, i) => sum + i.quantity, 0)})
        </h1>
      </div>

      {cart.length === 0 ? (
        <div className="border border-sand bg-white p-14 text-center">
          <ShoppingBag className="mx-auto mb-3 h-10 w-10 text-charcoal/30" aria-hidden="true" />
          <h2 className="font-serif text-2xl text-charcoal">Your shopping bag is empty</h2>
          <p className="mx-auto mt-2 max-w-md text-xs text-charcoal/65">
            Discover crafted oak tables, Belgian linen sofas, and architectural lighting.
          </p>
          <Link to="/shop" className="btn-luxury-primary mt-6">
            Continue Shopping
          </Link>
        </div>
      ) : (
        <div className="grid gap-10 lg:grid-cols-12">
          {/* Items Table */}
          <div className="lg:col-span-8">
            <div className="mb-6 border border-sand bg-white p-4">
              <div className="mb-2 flex items-center gap-2 text-xs text-charcoal/80">
                <Truck className="h-4 w-4 text-olive" aria-hidden="true" />
                {summary.amountToFreeShipping === 0 ? (
                  <span>Complimentary Standard Threshold Delivery unlocked (Demo Rule)</span>
                ) : (
                  <span>
                    Add <strong>{formatINR(summary.amountToFreeShipping)}</strong> more to unlock
                    free standard delivery
                  </span>
                )}
              </div>
              <div className="h-1.5 w-full overflow-hidden rounded-full bg-sand/40">
                <div className="h-full bg-olive transition-all" style={{ width: `${progress}%` }} />
              </div>
            </div>

            <div className="divide-y divide-sand/60 border border-sand bg-white">
              {cart.map((item) => (
                <div key={item.key} className="flex flex-col gap-4 p-5 sm:flex-row sm:items-center">
                  <Link
                    to={`/product/${item.slug}`}
                    className="h-28 w-36 shrink-0 overflow-hidden bg-sand/20"
                  >
                    <img src={item.image} alt={item.name} className="h-full w-full object-cover" />
                  </Link>

                  <div className="flex-1">
                    <Link
                      to={`/product/${item.slug}`}
                      className="font-serif text-lg text-charcoal hover:text-olive"
                    >
                      {item.name}
                    </Link>
                    <p className="mt-1 text-xs text-charcoal/60">
                      SKU: {item.sku} ·{' '}
                      {[item.colorName, item.fabric, item.woodFinish, item.size]
                        .filter(Boolean)
                        .join(' · ')}
                    </p>
                    <p className="mt-1 text-xs font-medium text-charcoal">
                      {formatINR(item.unitPrice)} each
                    </p>
                  </div>

                  <div className="flex items-center justify-between gap-5 sm:justify-end">
                    <div className="inline-flex items-center border border-sand bg-ivory/40">
                      <button
                        type="button"
                        onClick={() => updateQty(item.key, item.quantity - 1)}
                        aria-label={`Decrease quantity for ${item.name}`}
                        className="px-2.5 py-2 hover:text-olive"
                      >
                        <Minus className="h-3.5 w-3.5" />
                      </button>
                      <span className="min-w-[30px] text-center text-xs font-medium">
                        {item.quantity}
                      </span>
                      <button
                        type="button"
                        onClick={() => updateQty(item.key, item.quantity + 1)}
                        disabled={item.quantity >= item.maxStock}
                        aria-label={`Increase quantity for ${item.name}`}
                        className="px-2.5 py-2 hover:text-olive disabled:opacity-35"
                      >
                        <Plus className="h-3.5 w-3.5" />
                      </button>
                    </div>

                    <p className="min-w-[90px] text-right text-sm font-medium text-charcoal">
                      {formatINR(item.unitPrice * item.quantity)}
                    </p>

                    <button
                      type="button"
                      onClick={() => removeFromCart(item.key)}
                      aria-label={`Remove ${item.name}`}
                      className="text-charcoal/50 hover:text-destructive"
                    >
                      <Trash2 className="h-4 w-4" />
                    </button>
                  </div>
                </div>
              ))}
            </div>

            <div className="mt-5">
              <Link
                to="/shop"
                className="text-xs uppercase tracking-[0.16em] text-charcoal/75 underline underline-offset-4 hover:text-olive"
              >
                ← Continue Shopping
              </Link>
            </div>
          </div>

          {/* Summary Panel */}
          <aside className="lg:col-span-4">
            <div className="border border-sand bg-white p-6">
              <h2 className="font-serif text-xl text-charcoal">Order Summary (Demo)</h2>

              {/* Coupon Box */}
              <form onSubmit={handleApplyCoupon} className="mt-5">
                <label
                  htmlFor="cart-coupon-input"
                  className="mb-1.5 flex items-center gap-1.5 text-[11px] font-semibold uppercase tracking-[0.14em] text-charcoal/70"
                >
                  <Tag className="h-3.5 w-3.5 text-olive" /> Promotional Code
                </label>
                <div className="flex gap-2">
                  <input
                    id="cart-coupon-input"
                    type="text"
                    value={couponInput}
                    onChange={(e) => setCouponInput(e.target.value)}
                    placeholder="Try CASALUXE10"
                    className="flex-1 border border-sand px-3 py-2 text-xs uppercase focus:border-olive focus:outline-none"
                  />
                  <button type="submit" className="btn-luxury-outline px-4 py-2">
                    Apply
                  </button>
                </div>
                {couponFeedback && (
                  <p
                    className={`mt-1.5 text-xs ${
                      couponFeedback.ok ? 'text-olive' : 'text-destructive'
                    }`}
                  >
                    {couponFeedback.msg}
                  </p>
                )}
                {summary.coupon && (
                  <div className="mt-2 flex items-center justify-between bg-olive/10 px-2.5 py-1.5 text-xs text-olive">
                    <span>Applied: {summary.coupon.code}</span>
                    <button type="button" onClick={removeCoupon} className="underline">
                      Remove
                    </button>
                  </div>
                )}
                <p className="mt-2 text-[11px] text-charcoal/55">
                  Demo codes: <code>CASALUXE10</code>, <code>WELCOME2500</code>, <code>ROOM15</code>
                </p>
              </form>

              <dl className="mt-6 space-y-2.5 border-t border-sand/60 pt-4 text-xs">
                <div className="flex justify-between">
                  <dt className="text-charcoal/70">Subtotal</dt>
                  <dd className="font-medium text-charcoal">{formatINR(summary.subtotal)}</dd>
                </div>
                {summary.discount > 0 && (
                  <div className="flex justify-between text-olive">
                    <dt>Discount ({summary.coupon?.code})</dt>
                    <dd>-{formatINR(summary.discount)}</dd>
                  </div>
                )}
                <div className="flex justify-between">
                  <dt className="text-charcoal/70">Demo Standard Shipping</dt>
                  <dd className="font-medium text-charcoal">
                    {summary.shippingFee === 0 ? 'Complimentary' : formatINR(summary.shippingFee)}
                  </dd>
                </div>
                <div className="flex justify-between">
                  <dt className="text-charcoal/70">Illustrative GST (18%)</dt>
                  <dd className="font-medium text-charcoal">{formatINR(summary.gstAmount)}</dd>
                </div>
                <div className="flex justify-between border-t border-sand/60 pt-3 text-base font-medium text-charcoal">
                  <dt>Estimated Total</dt>
                  <dd>{formatINR(summary.total)}</dd>
                </div>
              </dl>

              <Link to="/checkout" className="btn-luxury-primary mt-6 w-full">
                Proceed to Demo Checkout
              </Link>

              <DemoNoticeBanner
                className="mt-4"
                message="Shipping, GST, and coupons use illustrative demonstration rules."
              />
            </div>
          </aside>
        </div>
      )}
    </div>
  );
}
