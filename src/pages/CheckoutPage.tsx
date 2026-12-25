import { useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { useForm } from 'react-hook-form';
import { zodResolver } from '@hookform/resolvers/zod';
import { z } from 'zod';
import { Check, ShieldAlert } from 'lucide-react';
import { computeCartSummary, useStore } from '@/store/useStore';
import { Breadcrumbs } from '@/components/common/Breadcrumbs';
import { DemoNoticeBanner } from '@/components/common/DemoNoticeBanner';
import { formatINR } from '@/utils/format';
import { usePageMeta } from '@/utils/seo';

const checkoutSchema = z.object({
  customerName: z.string().min(2, 'Enter customer full name.'),
  customerEmail: z.string().email('Enter a valid email address.'),
  customerPhone: z.string().regex(/^[+\d\s-]{10,15}$/, 'Enter a valid 10-digit phone number.'),
  line1: z.string().min(5, 'Enter street address.'),
  line2: z.string().optional(),
  city: z.string().min(2, 'Enter city.'),
  state: z.string().min(2, 'Enter state.'),
  pincode: z.string().regex(/^\d{6}$/, 'Enter a valid 6-digit Indian PIN code.'),
  sameAsBilling: z.boolean().default(true),
  deliveryMethod: z.enum(['standard', 'white-glove']),
  assemblyRequested: z.boolean(),
  paymentMethod: z.enum(['demo-card', 'demo-upi', 'demo-cod']),
});

type CheckoutValues = z.infer<typeof checkoutSchema>;

const STEPS = ['Customer', 'Shipping', 'Delivery', 'Payment (Demo)'];

export function CheckoutPage() {
  usePageMeta({
    title: 'Demonstration Checkout',
    description: 'Multi-step demonstration checkout workflow for CASA LUXE.',
    canonicalPath: '/checkout',
    noIndex: true,
  });

  const navigate = useNavigate();
  const cart = useStore((s) => s.cart);
  const coupons = useStore((s) => s.coupons);
  const appliedCouponCode = useStore((s) => s.appliedCouponCode);
  const demoUser = useStore((s) => s.demoUser);
  const placeDemoOrder = useStore((s) => s.placeDemoOrder);

  const [step, setStep] = useState(0);

  const {
    register,
    handleSubmit,
    watch,
    trigger,
    formState: { errors },
  } = useForm<CheckoutValues>({
    resolver: zodResolver(checkoutSchema),
    defaultValues: {
      customerName: demoUser?.name ?? '',
      customerEmail: demoUser?.email ?? '',
      customerPhone: '',
      line1: '',
      line2: '',
      city: 'Mumbai',
      state: 'Maharashtra',
      pincode: '400050',
      sameAsBilling: true,
      deliveryMethod: 'standard',
      assemblyRequested: false,
      paymentMethod: 'demo-card',
    },
  });

  const deliveryMethod = watch('deliveryMethod');
  const assemblyRequested = watch('assemblyRequested');
  const paymentMethod = watch('paymentMethod');

  const summary = computeCartSummary(
    cart,
    coupons,
    appliedCouponCode,
    deliveryMethod,
    assemblyRequested,
  );

  if (cart.length === 0) {
    return (
      <div className="luxury-container py-20 text-center">
        <h1 className="font-serif text-3xl text-charcoal">Your Bag is Empty</h1>
        <p className="mt-2 text-sm text-charcoal/70">
          Add furniture or décor pieces to experience the multi-step demonstration checkout.
        </p>
        <Link to="/shop" className="btn-luxury-primary mt-6">
          Browse Catalog
        </Link>
      </div>
    );
  }

  const nextStep = async () => {
    const fieldsByStep: (keyof CheckoutValues)[][] = [
      ['customerName', 'customerEmail', 'customerPhone'],
      ['line1', 'city', 'state', 'pincode'],
      ['deliveryMethod'],
    ];
    const valid = await trigger(fieldsByStep[step]);
    if (valid) setStep((s) => Math.min(3, s + 1));
  };

  const onSubmit = (values: CheckoutValues) => {
    const orderId = `CLX-2026-${Math.floor(1000 + Math.random() * 9000)}`;
    const eta =
      values.deliveryMethod === 'white-glove'
        ? 'Scheduled within 5–7 business days (Demo)'
        : 'Expected within 7–10 business days (Demo)';

    placeDemoOrder({
      id: orderId,
      createdAt: new Date().toISOString(),
      customerName: values.customerName,
      customerEmail: values.customerEmail,
      customerPhone: values.customerPhone,
      shippingAddress: {
        fullName: values.customerName,
        phone: values.customerPhone,
        line1: values.line1,
        line2: values.line2,
        city: values.city,
        state: values.state,
        pincode: values.pincode,
      },
      deliveryMethod: values.deliveryMethod,
      assemblyRequested: values.assemblyRequested,
      paymentMethod: values.paymentMethod,
      items: cart,
      subtotal: summary.subtotal,
      discount: summary.discount,
      couponCode: summary.coupon?.code,
      shippingFee: summary.shippingFee,
      assemblyFee: summary.assemblyFee,
      gstAmount: summary.gstAmount,
      total: summary.total,
      status: 'Placed',
      estimatedDelivery: eta,
      isDemoOrder: true,
    });

    navigate(`/order-confirmation/${orderId}`);
  };

  return (
    <div className="luxury-container py-10 lg:py-14">
      <Breadcrumbs items={[{ label: 'Shopping Bag', href: '/cart' }, { label: 'Checkout' }]} />

      <div className="mb-8">
        <p className="editorial-kicker">Simulated Order Workflow</p>
        <h1 className="mt-2 font-serif text-3xl text-charcoal sm:text-4xl">
          Demonstration Checkout
        </h1>
      </div>

      <DemoNoticeBanner
        className="mb-8"
        title="Demonstration Checkout Only"
        message="Do not enter real credit card numbers, CVVs, or UPI PINs. Orders placed here generate illustrative demonstration receipts locally."
      />

      {/* Stepper */}
      <ol className="mb-8 grid grid-cols-4 gap-2 border border-sand bg-white p-3">
        {STEPS.map((label, idx) => (
          <li
            key={label}
            className={`flex items-center gap-2 px-2 py-1.5 text-xs ${
              idx === step
                ? 'bg-charcoal font-medium text-ivory'
                : idx < step
                  ? 'text-olive'
                  : 'text-charcoal/50'
            }`}
          >
            <span className="flex h-5 w-5 shrink-0 items-center justify-center rounded-full border border-current text-[10px]">
              {idx < step ? <Check className="h-3 w-3" /> : idx + 1}
            </span>
            <span className="hidden sm:inline">{label}</span>
          </li>
        ))}
      </ol>

      <div className="grid gap-10 lg:grid-cols-12">
        <form onSubmit={handleSubmit(onSubmit)} noValidate className="space-y-6 lg:col-span-8">
          {/* STEP 1 */}
          {step === 0 && (
            <div className="border border-sand bg-white p-6 sm:p-8">
              <h2 className="font-serif text-2xl text-charcoal">1. Customer Information</h2>
              <p className="mt-1 text-xs text-charcoal/65">
                Guest demonstration checkout — enter sample details to continue.
              </p>
              <div className="mt-6 grid gap-4 sm:grid-cols-2">
                <div className="sm:col-span-2">
                  <label htmlFor="chk-name" className="mb-1.5 block text-xs font-medium">
                    Full Name
                  </label>
                  <input
                    id="chk-name"
                    type="text"
                    {...register('customerName')}
                    placeholder="e.g. Ananya Sharma"
                    className="w-full border border-sand px-3.5 py-2.5 text-sm focus:border-olive focus:outline-none"
                  />
                  {errors.customerName && (
                    <p className="mt-1 text-xs text-destructive">{errors.customerName.message}</p>
                  )}
                </div>
                <div>
                  <label htmlFor="chk-email" className="mb-1.5 block text-xs font-medium">
                    Email Address
                  </label>
                  <input
                    id="chk-email"
                    type="email"
                    {...register('customerEmail')}
                    placeholder="ananya@example.com"
                    className="w-full border border-sand px-3.5 py-2.5 text-sm focus:border-olive focus:outline-none"
                  />
                  {errors.customerEmail && (
                    <p className="mt-1 text-xs text-destructive">{errors.customerEmail.message}</p>
                  )}
                </div>
                <div>
                  <label htmlFor="chk-phone" className="mb-1.5 block text-xs font-medium">
                    Phone Number
                  </label>
                  <input
                    id="chk-phone"
                    type="tel"
                    {...register('customerPhone')}
                    placeholder="+91 98000 00000"
                    className="w-full border border-sand px-3.5 py-2.5 text-sm focus:border-olive focus:outline-none"
                  />
                  {errors.customerPhone && (
                    <p className="mt-1 text-xs text-destructive">{errors.customerPhone.message}</p>
                  )}
                </div>
              </div>
              <div className="mt-6 flex justify-end">
                <button type="button" onClick={nextStep} className="btn-luxury-primary">
                  Continue to Shipping
                </button>
              </div>
            </div>
          )}

          {/* STEP 2 */}
          {step === 1 && (
            <div className="border border-sand bg-white p-6 sm:p-8">
              <h2 className="font-serif text-2xl text-charcoal">2. Shipping &amp; Billing Address</h2>
              <div className="mt-6 grid gap-4 sm:grid-cols-2">
                <div className="sm:col-span-2">
                  <label htmlFor="chk-line1" className="mb-1.5 block text-xs font-medium">
                    Street Address / Residence
                  </label>
                  <input
                    id="chk-line1"
                    type="text"
                    {...register('line1')}
                    placeholder="Apartment, building, street"
                    className="w-full border border-sand px-3.5 py-2.5 text-sm focus:border-olive focus:outline-none"
                  />
                  {errors.line1 && (
                    <p className="mt-1 text-xs text-destructive">{errors.line1.message}</p>
                  )}
                </div>
                <div className="sm:col-span-2">
                  <label htmlFor="chk-line2" className="mb-1.5 block text-xs font-medium">
                    Landmark (Optional)
                  </label>
                  <input
                    id="chk-line2"
                    type="text"
                    {...register('line2')}
                    className="w-full border border-sand px-3.5 py-2.5 text-sm focus:border-olive focus:outline-none"
                  />
                </div>
                <div>
                  <label htmlFor="chk-city" className="mb-1.5 block text-xs font-medium">
                    City
                  </label>
                  <input
                    id="chk-city"
                    type="text"
                    {...register('city')}
                    className="w-full border border-sand px-3.5 py-2.5 text-sm focus:border-olive focus:outline-none"
                  />
                  {errors.city && (
                    <p className="mt-1 text-xs text-destructive">{errors.city.message}</p>
                  )}
                </div>
                <div>
                  <label htmlFor="chk-state" className="mb-1.5 block text-xs font-medium">
                    State
                  </label>
                  <input
                    id="chk-state"
                    type="text"
                    {...register('state')}
                    className="w-full border border-sand px-3.5 py-2.5 text-sm focus:border-olive focus:outline-none"
                  />
                  {errors.state && (
                    <p className="mt-1 text-xs text-destructive">{errors.state.message}</p>
                  )}
                </div>
                <div>
                  <label htmlFor="chk-pin" className="mb-1.5 block text-xs font-medium">
                    PIN Code
                  </label>
                  <input
                    id="chk-pin"
                    type="text"
                    maxLength={6}
                    {...register('pincode')}
                    className="w-full border border-sand px-3.5 py-2.5 text-sm focus:border-olive focus:outline-none"
                  />
                  {errors.pincode && (
                    <p className="mt-1 text-xs text-destructive">{errors.pincode.message}</p>
                  )}
                </div>
                <label className="flex items-center gap-2 self-end pb-2 text-xs text-charcoal/80">
                  <input type="checkbox" {...register('sameAsBilling')} className="accent-olive" />
                  Billing address same as shipping address
                </label>
              </div>
              <div className="mt-6 flex justify-between">
                <button type="button" onClick={() => setStep(0)} className="btn-luxury-outline">
                  Back
                </button>
                <button type="button" onClick={nextStep} className="btn-luxury-primary">
                  Continue to Delivery
                </button>
              </div>
            </div>
          )}

          {/* STEP 3 */}
          {step === 2 && (
            <div className="border border-sand bg-white p-6 sm:p-8">
              <h2 className="font-serif text-2xl text-charcoal">3. Delivery &amp; Assembly Options</h2>
              <div className="mt-6 space-y-4">
                <label className="flex cursor-pointer items-start justify-between border border-sand p-4 has-[:checked]:border-olive has-[:checked]:bg-olive/5">
                  <span className="flex items-start gap-3">
                    <input
                      type="radio"
                      value="standard"
                      {...register('deliveryMethod')}
                      className="mt-1 accent-olive"
                    />
                    <span>
                      <strong className="block text-sm text-charcoal">
                        Standard Threshold Delivery
                      </strong>
                      <span className="text-xs text-charcoal/65">
                        7–10 business days · Free on orders above ₹45,000
                      </span>
                    </span>
                  </span>
                  <span className="text-sm font-medium">
                    {summary.discountedSubtotal >= summary.freeShippingThreshold
                      ? 'Free'
                      : formatINR(1500)}
                  </span>
                </label>

                <label className="flex cursor-pointer items-start justify-between border border-sand p-4 has-[:checked]:border-olive has-[:checked]:bg-olive/5">
                  <span className="flex items-start gap-3">
                    <input
                      type="radio"
                      value="white-glove"
                      {...register('deliveryMethod')}
                      className="mt-1 accent-olive"
                    />
                    <span>
                      <strong className="block text-sm text-charcoal">
                        White-Glove Room Placement
                      </strong>
                      <span className="text-xs text-charcoal/65">
                        5–7 business days · Unpacking &amp; placement in your chosen room
                      </span>
                    </span>
                  </span>
                  <span className="text-sm font-medium">{formatINR(2500)}</span>
                </label>

                <label className="flex cursor-pointer items-center justify-between border border-sand/70 bg-ivory/50 p-4">
                  <span className="flex items-center gap-3 text-xs text-charcoal/85">
                    <input
                      type="checkbox"
                      {...register('assemblyRequested')}
                      className="accent-olive"
                    />
                    Add precision carpenter furniture assembly (+{formatINR(1200)})
                  </span>
                </label>
              </div>
              <div className="mt-6 flex justify-between">
                <button type="button" onClick={() => setStep(1)} className="btn-luxury-outline">
                  Back
                </button>
                <button type="button" onClick={nextStep} className="btn-luxury-primary">
                  Continue to Payment
                </button>
              </div>
            </div>
          )}

          {/* STEP 4 */}
          {step === 3 && (
            <div className="border border-sand bg-white p-6 sm:p-8">
              <h2 className="font-serif text-2xl text-charcoal">4. Payment Method (Demonstration)</h2>
              <div className="mt-4 flex items-center gap-2 border border-walnut/30 bg-walnut/5 p-3 text-xs text-walnut">
                <ShieldAlert className="h-4 w-4 shrink-0" />
                No real card numbers, CVVs, or UPI PINs are collected. Select a simulated method to
                generate a demonstration order confirmation.
              </div>

              <div className="mt-5 space-y-3">
                {[
                  {
                    value: 'demo-card',
                    title: 'Simulated Card Payment (Demo)',
                    desc: 'Instant mock authorization—no card fields required.',
                  },
                  {
                    value: 'demo-upi',
                    title: 'Simulated UPI / QR (Demo)',
                    desc: 'Demonstrates UPI checkout confirmation flow without PIN entry.',
                  },
                  {
                    value: 'demo-cod',
                    title: 'Pay on Delivery (Demo)',
                    desc: 'Simulated cash/card on threshold delivery.',
                  },
                ].map((opt) => (
                  <label
                    key={opt.value}
                    className="flex cursor-pointer items-start gap-3 border border-sand p-4 has-[:checked]:border-olive has-[:checked]:bg-olive/5"
                  >
                    <input
                      type="radio"
                      value={opt.value}
                      {...register('paymentMethod')}
                      className="mt-1 accent-olive"
                    />
                    <span>
                      <strong className="block text-sm text-charcoal">{opt.title}</strong>
                      <span className="text-xs text-charcoal/65">{opt.desc}</span>
                    </span>
                  </label>
                ))}
              </div>

              <p className="mt-4 text-xs text-charcoal/60">
                Selected simulation mode: <strong>{paymentMethod}</strong>
              </p>

              <div className="mt-6 flex justify-between">
                <button type="button" onClick={() => setStep(2)} className="btn-luxury-outline">
                  Back
                </button>
                <button type="submit" className="btn-luxury-primary">
                  Place Demonstration Order
                </button>
              </div>
            </div>
          )}
        </form>

        {/* Order Summary Sidebar */}
        <aside className="lg:col-span-4">
          <div className="border border-sand bg-white p-6">
            <h2 className="font-serif text-xl text-charcoal">Order Summary</h2>
            <ul className="mt-4 divide-y divide-sand/50">
              {cart.map((item) => (
                <li key={item.key} className="flex items-center justify-between gap-3 py-3 text-xs">
                  <div className="flex items-center gap-3">
                    <img src={item.image} alt={item.name} className="h-12 w-12 object-cover" />
                    <div>
                      <p className="font-medium text-charcoal">{item.name}</p>
                      <p className="text-charcoal/60">
                        {item.colorName} × {item.quantity}
                      </p>
                    </div>
                  </div>
                  <span className="font-medium">{formatINR(item.unitPrice * item.quantity)}</span>
                </li>
              ))}
            </ul>

            <dl className="mt-4 space-y-2 border-t border-sand/60 pt-4 text-xs">
              <div className="flex justify-between">
                <dt className="text-charcoal/70">Subtotal</dt>
                <dd>{formatINR(summary.subtotal)}</dd>
              </div>
              {summary.discount > 0 && (
                <div className="flex justify-between text-olive">
                  <dt>Coupon ({summary.coupon?.code})</dt>
                  <dd>-{formatINR(summary.discount)}</dd>
                </div>
              )}
              <div className="flex justify-between">
                <dt className="text-charcoal/70">Delivery ({deliveryMethod})</dt>
                <dd>{summary.shippingFee === 0 ? 'Complimentary' : formatINR(summary.shippingFee)}</dd>
              </div>
              {summary.assemblyFee > 0 && (
                <div className="flex justify-between">
                  <dt className="text-charcoal/70">Assembly</dt>
                  <dd>{formatINR(summary.assemblyFee)}</dd>
                </div>
              )}
              <div className="flex justify-between">
                <dt className="text-charcoal/70">Illustrative GST (18%)</dt>
                <dd>{formatINR(summary.gstAmount)}</dd>
              </div>
              <div className="flex justify-between border-t border-sand/60 pt-3 text-base font-medium">
                <dt>Total (Demo)</dt>
                <dd>{formatINR(summary.total)}</dd>
              </div>
            </dl>
          </div>
        </aside>
      </div>
    </div>
  );
}
