import { Link, useParams } from 'react-router-dom';
import { CheckCircle2, PackageCheck } from 'lucide-react';
import { useStore } from '@/store/useStore';
import { DemoNoticeBanner } from '@/components/common/DemoNoticeBanner';
import { formatINR, formatShortDate } from '@/utils/format';
import { usePageMeta } from '@/utils/seo';

export function OrderConfirmationPage() {
  usePageMeta({
    title: 'Order Confirmation',
    description: 'CASA LUXE demonstration order confirmation receipt.',
    canonicalPath: '/order-confirmation',
    noIndex: true,
  });

  const { orderId } = useParams();
  const demoOrders = useStore((s) => s.demoOrders);
  const order = demoOrders.find((o) => o.id === orderId) ?? demoOrders[0];

  if (!order) {
    return (
      <div className="luxury-container py-20 text-center">
        <h1 className="font-serif text-3xl">Order Not Found</h1>
        <Link to="/shop" className="btn-luxury-primary mt-6">
          Continue Shopping
        </Link>
      </div>
    );
  }

  return (
    <div className="luxury-container max-w-3xl py-12 lg:py-16">
      <div className="border border-sand bg-white p-8 sm:p-10">
        <div className="flex items-center gap-3 text-olive">
          <CheckCircle2 className="h-7 w-7" aria-hidden="true" />
          <p className="editorial-kicker text-olive">Demonstration Order Confirmed</p>
        </div>

        <h1 className="mt-3 font-serif text-3xl text-charcoal sm:text-4xl">
          Thank you, {order.customerName}
        </h1>
        <p className="mt-2 text-sm text-charcoal/70">
          Your simulated order <strong>{order.id}</strong> was recorded on{' '}
          {formatShortDate(order.createdAt)}. {order.estimatedDelivery}.
        </p>

        <DemoNoticeBanner
          className="mt-6"
          message="This is a demonstration confirmation. No payment was charged and no physical shipment has been scheduled."
        />

        <div className="mt-8 border-t border-sand/60 pt-6">
          <h2 className="font-serif text-xl text-charcoal">Items in This Order</h2>
          <ul className="mt-4 divide-y divide-sand/50">
            {order.items.map((item) => (
              <li key={item.key} className="flex items-center justify-between py-3 text-xs">
                <div className="flex items-center gap-3">
                  <img src={item.image} alt={item.name} className="h-14 w-14 object-cover" />
                  <div>
                    <p className="font-medium text-charcoal">{item.name}</p>
                    <p className="text-charcoal/60">
                      {item.colorName} · Qty {item.quantity}
                    </p>
                  </div>
                </div>
                <span className="font-medium">{formatINR(item.unitPrice * item.quantity)}</span>
              </li>
            ))}
          </ul>

          <div className="mt-4 space-y-1.5 border-t border-sand/60 pt-4 text-xs">
            <div className="flex justify-between">
              <span className="text-charcoal/70">Shipping To</span>
              <span className="text-right font-medium">
                {order.shippingAddress.line1}, {order.shippingAddress.city} —{' '}
                {order.shippingAddress.pincode}
              </span>
            </div>
            <div className="flex justify-between text-base font-medium text-charcoal pt-2">
              <span>Total (Demo)</span>
              <span>{formatINR(order.total)}</span>
            </div>
          </div>
        </div>

        <div className="mt-8 flex flex-wrap gap-3">
          <Link to={`/order-tracking?id=${order.id}`} className="btn-luxury-primary">
            <PackageCheck className="h-4 w-4" /> Track Demonstration Order
          </Link>
          <Link to="/shop" className="btn-luxury-outline">
            Continue Shopping
          </Link>
        </div>
      </div>
    </div>
  );
}
