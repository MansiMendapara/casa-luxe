import * as Dialog from '@radix-ui/react-dialog';
import { Link } from 'react-router-dom';
import { Minus, Plus, ShoppingBag, Trash2, Truck, X } from 'lucide-react';
import { computeCartSummary, useStore } from '@/store/useStore';
import { formatINR } from '@/utils/format';

export function CartDrawer() {
  const open = useStore((s) => s.cartDrawerOpen);
  const setOpen = useStore((s) => s.setCartDrawerOpen);
  const cart = useStore((s) => s.cart);
  const coupons = useStore((s) => s.coupons);
  const appliedCouponCode = useStore((s) => s.appliedCouponCode);
  const updateQty = useStore((s) => s.updateCartQuantity);
  const removeFromCart = useStore((s) => s.removeFromCart);

  const summary = computeCartSummary(cart, coupons, appliedCouponCode);
  const freeShippingProgress = Math.min(
    100,
    Math.round((summary.discountedSubtotal / summary.freeShippingThreshold) * 100),
  );

  return (
    <Dialog.Root open={open} onOpenChange={setOpen}>
      <Dialog.Portal>
        <Dialog.Overlay className="fixed inset-0 z-50 bg-charcoal/45 backdrop-blur-[2px] transition-opacity" />
        <Dialog.Content
          aria-describedby={undefined}
          className="fixed inset-y-0 right-0 z-50 flex w-full max-w-md flex-col bg-ivory shadow-luxury focus:outline-none"
        >
          <div className="flex items-center justify-between border-b border-sand/60 px-6 py-5">
            <Dialog.Title className="font-serif text-xl tracking-wide text-charcoal">
              Shopping Bag ({cart.reduce((sum, i) => sum + i.quantity, 0)})
            </Dialog.Title>
            <Dialog.Close asChild>
              <button
                type="button"
                aria-label="Close shopping bag"
                className="rounded-full p-1.5 text-charcoal/70 transition-colors hover:bg-sand/30 hover:text-charcoal"
              >
                <X className="h-5 w-5" />
              </button>
            </Dialog.Close>
          </div>

          {cart.length > 0 && (
            <div className="border-b border-sand/50 bg-white/60 px-6 py-3.5">
              <div className="mb-2 flex items-center gap-2 text-xs text-charcoal/80">
                <Truck className="h-4 w-4 text-olive" aria-hidden="true" />
                {summary.amountToFreeShipping === 0 ? (
                  <span>Complimentary Standard Threshold Delivery unlocked (Demo)</span>
                ) : (
                  <span>
                    Add <strong>{formatINR(summary.amountToFreeShipping)}</strong> more for free
                    standard delivery
                  </span>
                )}
              </div>
              <div className="h-1.5 w-full overflow-hidden rounded-full bg-sand/40">
                <div
                  className="h-full bg-olive transition-all duration-500"
                  style={{ width: `${freeShippingProgress}%` }}
                />
              </div>
            </div>
          )}

          <div className="flex-1 overflow-y-auto px-6 py-5">
            {cart.length === 0 ? (
              <div className="flex h-full flex-col items-center justify-center text-center">
                <ShoppingBag className="mb-4 h-10 w-10 text-charcoal/30" aria-hidden="true" />
                <p className="font-serif text-lg text-charcoal">Your bag is currently empty</p>
                <p className="mt-2 max-w-xs text-xs leading-relaxed text-charcoal/65">
                  Explore our Scandinavian and Japandi furniture, lighting, and natural textiles.
                </p>
                <Link
                  to="/shop"
                  onClick={() => setOpen(false)}
                  className="btn-luxury-primary mt-6"
                >
                  Explore Catalog
                </Link>
              </div>
            ) : (
              <ul className="divide-y divide-sand/50">
                {cart.map((item) => (
                  <li key={item.key} className="flex gap-4 py-4">
                    <Link
                      to={`/product/${item.slug}`}
                      onClick={() => setOpen(false)}
                      className="h-24 w-24 shrink-0 overflow-hidden bg-sand/20"
                    >
                      <img
                        src={item.image}
                        alt={item.name}
                        className="h-full w-full object-cover"
                      />
                    </Link>
                    <div className="flex flex-1 flex-col justify-between">
                      <div>
                        <div className="flex items-start justify-between gap-2">
                          <Link
                            to={`/product/${item.slug}`}
                            onClick={() => setOpen(false)}
                            className="font-serif text-sm font-medium text-charcoal hover:text-olive"
                          >
                            {item.name}
                          </Link>
                          <button
                            type="button"
                            onClick={() => removeFromCart(item.key)}
                            aria-label={`Remove ${item.name}`}
                            className="text-charcoal/45 transition-colors hover:text-destructive"
                          >
                            <Trash2 className="h-4 w-4" />
                          </button>
                        </div>
                        <p className="mt-1 text-[11px] text-charcoal/65">
                          {[item.colorName, item.fabric, item.woodFinish, item.size]
                            .filter(Boolean)
                            .join(' · ')}
                        </p>
                        {item.bundleName && (
                          <span className="mt-1 inline-block bg-olive/10 px-1.5 py-0.5 text-[10px] uppercase tracking-wider text-olive">
                            {item.bundleName}
                          </span>
                        )}
                      </div>

                      <div className="mt-3 flex items-center justify-between">
                        <div className="inline-flex items-center border border-sand bg-white">
                          <button
                            type="button"
                            onClick={() => updateQty(item.key, item.quantity - 1)}
                            aria-label={`Decrease quantity for ${item.name}`}
                            className="px-2 py-1 text-charcoal/70 hover:text-charcoal"
                          >
                            <Minus className="h-3 w-3" />
                          </button>
                          <span className="min-w-[26px] text-center text-xs font-medium">
                            {item.quantity}
                          </span>
                          <button
                            type="button"
                            onClick={() => updateQty(item.key, item.quantity + 1)}
                            disabled={item.quantity >= item.maxStock}
                            aria-label={`Increase quantity for ${item.name}`}
                            className="px-2 py-1 text-charcoal/70 hover:text-charcoal disabled:opacity-35"
                          >
                            <Plus className="h-3 w-3" />
                          </button>
                        </div>
                        <span className="text-sm font-medium text-charcoal">
                          {formatINR(item.unitPrice * item.quantity)}
                        </span>
                      </div>
                    </div>
                  </li>
                ))}
              </ul>
            )}
          </div>

          {cart.length > 0 && (
            <div className="border-t border-sand/60 bg-white px-6 py-5">
              <div className="mb-1 flex items-center justify-between text-sm">
                <span className="text-charcoal/75">Subtotal</span>
                <span className="font-medium text-charcoal">{formatINR(summary.subtotal)}</span>
              </div>
              {summary.discount > 0 && (
                <div className="mb-1 flex items-center justify-between text-xs text-olive">
                  <span>Promo ({summary.coupon?.code})</span>
                  <span>-{formatINR(summary.discount)}</span>
                </div>
              )}
              <p className="mb-4 text-[11px] text-charcoal/55">
                Illustrative demonstration GST & shipping calculated at checkout.
              </p>
              <div className="grid grid-cols-2 gap-3">
                <Link
                  to="/cart"
                  onClick={() => setOpen(false)}
                  className="btn-luxury-outline w-full px-3 text-center"
                >
                  View Bag
                </Link>
                <Link
                  to="/checkout"
                  onClick={() => setOpen(false)}
                  className="btn-luxury-primary w-full px-3 text-center"
                >
                  Checkout
                </Link>
              </div>
            </div>
          )}
        </Dialog.Content>
      </Dialog.Portal>
    </Dialog.Root>
  );
}
