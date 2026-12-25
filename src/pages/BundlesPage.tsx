import { Link } from 'react-router-dom';
import { ShoppingBag, Sparkles } from 'lucide-react';
import { ROOM_BUNDLES } from '@/data/bundles';
import { useCatalog } from '@/hooks/useCatalog';
import { useStore } from '@/store/useStore';
import { Breadcrumbs } from '@/components/common/Breadcrumbs';
import { SmartImage } from '@/components/common/SmartImage';
import { DemoNoticeBanner } from '@/components/common/DemoNoticeBanner';
import { formatINR, getEffectivePrice } from '@/utils/format';
import { usePageMeta } from '@/utils/seo';

export function BundlesPage() {
  usePageMeta({
    title: 'Curated Room Bundles',
    description:
      'Shop coordinated living, bedroom, dining, and home office furniture suites with bundle savings.',
    canonicalPath: '/bundles',
  });

  const catalog = useCatalog();
  const addManyToCart = useStore((s) => s.addManyToCart);

  return (
    <div className="luxury-container py-10 lg:py-14">
      <Breadcrumbs items={[{ label: 'Room Bundles' }]} />

      <div className="mb-8 max-w-2xl">
        <p className="editorial-kicker">Coordinated Room Suites</p>
        <h1 className="mt-2 font-serif text-3xl text-charcoal sm:text-4xl">
          Room Bundle Shopping
        </h1>
        <p className="mt-2 text-sm text-charcoal/70">
          Complete room packages thoughtfully composed by material and proportion, with
          illustrative bundle discounts applied when adding the full set.
        </p>
      </div>

      <DemoNoticeBanner
        className="mb-10"
        message="Bundle pricing and percentage savings shown below are illustrative demonstration offers."
      />

      <div className="space-y-10">
        {ROOM_BUNDLES.map((bundle) => {
          const items = bundle.productIds
            .map((id) => catalog.find((p) => p.id === id))
            .filter((p): p is NonNullable<typeof p> => Boolean(p));

          const rawTotal = items.reduce(
            (sum, p) => sum + getEffectivePrice(p.price, p.discountedPrice),
            0,
          );
          const bundleTotal = Math.round(rawTotal * (1 - bundle.discountPercent / 100));

          const handleAddBundle = () => {
            const cartItems = items
              .map((product) => {
                const v = product.variants.find((x) => x.stock > 0) ?? product.variants[0];
                if (!v || v.stock <= 0) return null;
                return {
                  key: `${product.id}::${v.id}::${bundle.id}`,
                  productId: product.id,
                  variantId: v.id,
                  sku: v.sku,
                  name: product.name,
                  slug: product.slug,
                  image: product.images[0],
                  colorName: v.colorName,
                  fabric: v.fabric,
                  woodFinish: v.woodFinish,
                  size: v.size,
                  unitPrice: Math.round(
                    getEffectivePrice(v.price, v.discountedPrice) *
                      (1 - bundle.discountPercent / 100),
                  ),
                  quantity: 1,
                  maxStock: v.stock,
                  bundleName: `${bundle.title} (-${bundle.discountPercent}%)`,
                };
              })
              .filter((x): x is NonNullable<typeof x> => Boolean(x));

            if (cartItems.length > 0) {
              addManyToCart(cartItems);
            }
          };

          return (
            <section
              key={bundle.id}
              className="grid gap-8 border border-sand bg-white p-6 lg:grid-cols-12 lg:p-8"
            >
              <div className="lg:col-span-5">
                <SmartImage src={bundle.image} alt={bundle.title} />
              </div>

              <div className="flex flex-col justify-between lg:col-span-7">
                <div>
                  <div className="flex flex-wrap items-center justify-between gap-2">
                    <span className="editorial-kicker">
                      {bundle.roomType} · {bundle.style}
                    </span>
                    <span className="inline-flex items-center gap-1 bg-olive/10 px-2.5 py-1 text-[11px] font-medium text-olive">
                      <Sparkles className="h-3 w-3" /> Save {bundle.discountPercent}% Bundle
                    </span>
                  </div>

                  <h2 className="mt-2 font-serif text-2xl text-charcoal sm:text-3xl">
                    {bundle.title}
                  </h2>
                  <p className="mt-2 text-sm leading-relaxed text-charcoal/70">
                    {bundle.description}
                  </p>

                  <ul className="mt-5 divide-y divide-sand/50 border-y border-sand/60">
                    {items.map((p) => (
                      <li key={p.id} className="flex items-center justify-between py-2.5 text-xs">
                        <Link
                          to={`/product/${p.slug}`}
                          className="font-medium text-charcoal hover:text-olive"
                        >
                          {p.name} <span className="text-charcoal/50">({p.subcategory})</span>
                        </Link>
                        <span>{formatINR(getEffectivePrice(p.price, p.discountedPrice))}</span>
                      </li>
                    ))}
                  </ul>
                </div>

                <div className="mt-6 flex flex-wrap items-center justify-between gap-4">
                  <div>
                    <p className="text-xs text-charcoal/55">
                      Individual Total: <span className="line-through">{formatINR(rawTotal)}</span>
                    </p>
                    <p className="text-xl font-medium text-charcoal">
                      Bundle Total: {formatINR(bundleTotal)}
                    </p>
                  </div>
                  <button type="button" onClick={handleAddBundle} className="btn-luxury-primary">
                    <ShoppingBag className="h-4 w-4" /> Add All {items.length} Pieces to Bag
                  </button>
                </div>
              </div>
            </section>
          );
        })}
      </div>
    </div>
  );
}
