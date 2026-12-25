import { useState } from 'react';
import { useSearchParams } from 'react-router-dom';
import { Check, Package, Search } from 'lucide-react';
import { useStore } from '@/store/useStore';
import { Breadcrumbs } from '@/components/common/Breadcrumbs';
import { DemoNoticeBanner } from '@/components/common/DemoNoticeBanner';
import { formatINR, formatShortDate } from '@/utils/format';
import { usePageMeta } from '@/utils/seo';

const TRACKING_STAGES = ['Placed', 'Confirmed', 'In Transit', 'Delivered'] as const;

export function OrderTrackingPage() {
  usePageMeta({
    title: 'Order Tracking (Demo)',
    description: 'Track demonstration CASA LUXE orders.',
    canonicalPath: '/order-tracking',
  });

  const [searchParams] = useSearchParams();
  const demoOrders = useStore((s) => s.demoOrders);
  const [queryId, setQueryId] = useState(searchParams.get('id') ?? demoOrders[0]?.id ?? '');

  const matchedOrder = demoOrders.find(
    (o) => o.id.toLowerCase() === queryId.trim().toLowerCase(),
  );

  const stageIdx = matchedOrder
    ? TRACKING_STAGES.indexOf(matchedOrder.status as (typeof TRACKING_STAGES)[number])
    : -1;

  return (
    <div className="luxury-container max-w-3xl py-10 lg:py-14">
      <Breadcrumbs items={[{ label: 'Order Tracking' }]} />

      <div className="mb-8">
        <p className="editorial-kicker">Shipment Timeline</p>
        <h1 className="mt-2 font-serif text-3xl text-charcoal sm:text-4xl">
          Track Demonstration Order
        </h1>
        <p className="mt-2 text-xs text-charcoal/65">
          Try sample order IDs <code>CLX-2026-4812</code>, <code>CLX-2026-5094</code>, or any
          order ID created in checkout.
        </p>
      </div>

      <form
        onSubmit={(e) => e.preventDefault()}
        className="mb-8 flex gap-3 border border-sand bg-white p-4"
      >
        <label htmlFor="track-id" className="sr-only">
          Order ID
        </label>
        <input
          id="track-id"
          type="text"
          value={queryId}
          onChange={(e) => setQueryId(e.target.value)}
          placeholder="Enter CLX-2026-XXXX"
          className="flex-1 border border-sand px-3.5 py-2.5 text-sm uppercase focus:border-olive focus:outline-none"
        />
        <button type="submit" className="btn-luxury-primary px-5">
          <Search className="h-4 w-4" /> Lookup
        </button>
      </form>

      {matchedOrder ? (
        <div className="border border-sand bg-white p-6 sm:p-8">
          <div className="flex flex-wrap items-center justify-between gap-3 border-b border-sand/60 pb-4">
            <div>
              <p className="font-serif text-2xl text-charcoal">{matchedOrder.id}</p>
              <p className="text-xs text-charcoal/65">
                Placed {formatShortDate(matchedOrder.createdAt)} · {matchedOrder.estimatedDelivery}
              </p>
            </div>
            <span className="bg-olive/10 px-3 py-1 text-xs font-medium text-olive">
              {matchedOrder.status}
            </span>
          </div>

          {matchedOrder.status === 'Cancelled' ? (
            <p className="my-6 text-sm text-destructive">
              This demonstration order has been marked as Cancelled.
            </p>
          ) : (
            <ol className="my-8 grid grid-cols-4 gap-3">
              {TRACKING_STAGES.map((stage, idx) => {
                const done = idx <= stageIdx;
                return (
                  <li key={stage} className="text-center">
                    <div
                      className={`mx-auto flex h-8 w-8 items-center justify-center rounded-full border text-xs ${
                        done
                          ? 'border-olive bg-olive text-ivory'
                          : 'border-sand bg-ivory text-charcoal/45'
                      }`}
                    >
                      {done ? <Check className="h-4 w-4" /> : idx + 1}
                    </div>
                    <p
                      className={`mt-2 text-xs ${done ? 'font-medium text-charcoal' : 'text-charcoal/50'}`}
                    >
                      {stage}
                    </p>
                  </li>
                );
              })}
            </ol>
          )}

          <div className="border-t border-sand/60 pt-4 text-xs">
            <p className="font-medium text-charcoal">
              Destination: {matchedOrder.shippingAddress.city}, {matchedOrder.shippingAddress.state}{' '}
              — {matchedOrder.shippingAddress.pincode}
            </p>
            <p className="mt-1 text-charcoal/70">Total (Demo): {formatINR(matchedOrder.total)}</p>
          </div>
        </div>
      ) : (
        <div className="border border-sand bg-white p-10 text-center">
          <Package className="mx-auto mb-2 h-8 w-8 text-charcoal/35" />
          <p className="text-sm text-charcoal/70">No demonstration order found for “{queryId}”.</p>
        </div>
      )}

      <DemoNoticeBanner
        className="mt-6"
        message="Shipment statuses are illustrative demonstration states editable inside the Admin Demo Dashboard."
      />
    </div>
  );
}
