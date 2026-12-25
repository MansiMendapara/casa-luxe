import { useState } from 'react';
import { Link } from 'react-router-dom';
import { ShoppingBag, Sparkles } from 'lucide-react';
import { LOOKBOOK_SCENES } from '@/data/lookbooks';
import { useCatalog } from '@/hooks/useCatalog';
import { useStore } from '@/store/useStore';
import { Breadcrumbs } from '@/components/common/Breadcrumbs';
import { SmartImage } from '@/components/common/SmartImage';
import { formatINR, getEffectivePrice } from '@/utils/format';
import { usePageMeta } from '@/utils/seo';
import { cn } from '@/lib/cn';

export function ShopTheLookPage() {
  usePageMeta({
    title: 'Shop the Look',
    description:
      'Interactive interior lookbooks with clickable hotspots to inspect and shop complete room compositions.',
    canonicalPath: '/shop-the-look',
  });

  const catalog = useCatalog();
  const addToCart = useStore((s) => s.addToCart);
  const addManyToCart = useStore((s) => s.addManyToCart);

  const [sceneIndex, setSceneIndex] = useState(0);
  const scene = LOOKBOOK_SCENES[sceneIndex];
  const [selectedHotspotId, setSelectedHotspotId] = useState(scene.hotspots[0].id);

  const activeHotspot =
    scene.hotspots.find((h) => h.id === selectedHotspotId) ?? scene.hotspots[0];
  const activeProduct = catalog.find((p) => p.id === activeHotspot.productId);

  const sceneProducts = scene.hotspots
    .map((h) => catalog.find((p) => p.id === h.productId))
    .filter((p): p is NonNullable<typeof p> => Boolean(p));

  const rawTotal = sceneProducts.reduce(
    (sum, p) => sum + getEffectivePrice(p.price, p.discountedPrice),
    0,
  );
  const discountedRoomTotal = Math.round(rawTotal * (1 - scene.bundleDiscountPercent / 100));

  const handleAddSceneBundle = () => {
    const items = sceneProducts
      .map((product) => {
        const v = product.variants.find((x) => x.stock > 0) ?? product.variants[0];
        if (!v || v.stock <= 0) return null;
        const unit = Math.round(
          getEffectivePrice(v.price, v.discountedPrice) *
            (1 - scene.bundleDiscountPercent / 100),
        );
        return {
          key: `${product.id}::${v.id}::lookbook`,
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
          unitPrice: unit,
          quantity: 1,
          maxStock: v.stock,
          bundleName: `${scene.title} (${scene.bundleDiscountPercent}% Off)`,
        };
      })
      .filter((x): x is NonNullable<typeof x> => Boolean(x));

    if (items.length > 0) {
      addManyToCart(items);
    }
  };

  return (
    <div className="luxury-container py-10 lg:py-14">
      <Breadcrumbs items={[{ label: 'Shop the Look' }]} />

      <div className="mb-8 flex flex-col justify-between gap-4 sm:flex-row sm:items-end">
        <div>
          <p className="editorial-kicker">Interactive Interior Studio</p>
          <h1 className="mt-2 font-serif text-3xl text-charcoal sm:text-4xl">Shop the Look</h1>
          <p className="mt-2 max-w-xl text-sm text-charcoal/70">
            Select a room photograph and tap numbered hotspots to explore individual silhouettes or
            add the entire styled room with {scene.bundleDiscountPercent}% demonstration lookbook savings.
          </p>
        </div>

        <div className="flex flex-wrap gap-2">
          {LOOKBOOK_SCENES.map((item, idx) => (
            <button
              key={item.id}
              type="button"
              onClick={() => {
                setSceneIndex(idx);
                setSelectedHotspotId(item.hotspots[0].id);
              }}
              className={cn(
                'border px-4 py-2 text-xs uppercase tracking-[0.14em] transition-colors',
                idx === sceneIndex
                  ? 'border-charcoal bg-charcoal text-ivory'
                  : 'border-sand bg-white text-charcoal hover:border-charcoal',
              )}
            >
              {item.roomType}
            </button>
          ))}
        </div>
      </div>

      <div className="grid items-start gap-8 lg:grid-cols-12">
        {/* Interactive Hotspot Canvas */}
        <div className="relative overflow-hidden border border-sand bg-white lg:col-span-8">
          <img
            src={scene.image}
            alt={scene.title}
            className="aspect-[16/10] w-full object-cover"
          />
          {scene.hotspots.map((spot, idx) => {
            const isSelected = spot.id === activeHotspot.id;
            return (
              <button
                key={spot.id}
                type="button"
                onClick={() => setSelectedHotspotId(spot.id)}
                aria-label={`Select hotspot ${idx + 1}: ${spot.note ?? 'Product'}`}
                style={{ left: `${spot.xPercent}%`, top: `${spot.yPercent}%` }}
                className={cn(
                  'absolute flex h-9 w-9 -translate-x-1/2 -translate-y-1/2 items-center justify-center rounded-full border-2 text-xs font-semibold shadow-md transition-transform hover:scale-110',
                  isSelected
                    ? 'scale-110 border-ivory bg-olive text-ivory'
                    : 'border-charcoal bg-ivory/95 text-charcoal',
                )}
              >
                {idx + 1}
              </button>
            );
          })}
        </div>

        {/* Selected Hotspot Card + Room Bundle Action */}
        <div className="space-y-6 lg:col-span-4">
          {activeProduct && (
            <div className="border border-sand bg-white p-6">
              <p className="editorial-kicker">Hotspot Details</p>
              <div className="mt-4">
                <SmartImage src={activeProduct.images[0]} alt={activeProduct.name} />
              </div>
              <h2 className="mt-4 font-serif text-2xl text-charcoal">{activeProduct.name}</h2>
              <p className="mt-1 text-xs text-charcoal/60">{activeHotspot.note}</p>
              <p className="mt-2 text-base font-medium text-charcoal">
                {formatINR(getEffectivePrice(activeProduct.price, activeProduct.discountedPrice))}
              </p>

              <div className="mt-5 grid grid-cols-2 gap-3">
                <Link
                  to={`/product/${activeProduct.slug}`}
                  className="btn-luxury-outline px-3 text-center"
                >
                  View Product
                </Link>
                <button
                  type="button"
                  onClick={() => {
                    const v = activeProduct.variants[0];
                    if (!v) return;
                    addToCart({
                      key: `${activeProduct.id}::${v.id}`,
                      productId: activeProduct.id,
                      variantId: v.id,
                      sku: v.sku,
                      name: activeProduct.name,
                      slug: activeProduct.slug,
                      image: activeProduct.images[0],
                      colorName: v.colorName,
                      unitPrice: getEffectivePrice(v.price, v.discountedPrice),
                      quantity: 1,
                      maxStock: v.stock,
                    });
                  }}
                  className="btn-luxury-primary px-3"
                >
                  Add to Bag
                </button>
              </div>
            </div>
          )}

          <div className="border border-olive/40 bg-white p-6">
            <div className="flex items-center gap-2 text-olive">
              <Sparkles className="h-4 w-4" aria-hidden="true" />
              <p className="editorial-kicker text-olive">Complete Room Collection</p>
            </div>
            <h3 className="mt-2 font-serif text-xl text-charcoal">{scene.title}</h3>
            <p className="mt-1 text-xs text-charcoal/65">{scene.description}</p>
            <div className="mt-4 flex items-baseline gap-2.5">
              <span className="text-lg font-medium text-charcoal">
                {formatINR(discountedRoomTotal)}
              </span>
              <span className="text-xs text-charcoal/45 line-through">{formatINR(rawTotal)}</span>
              <span className="text-xs font-medium text-olive">
                Save {scene.bundleDiscountPercent}% (Demo)
              </span>
            </div>
            <button
              type="button"
              onClick={handleAddSceneBundle}
              className="btn-luxury-primary mt-5 w-full"
            >
              <ShoppingBag className="h-4 w-4" aria-hidden="true" />
              Add Complete Room to Bag
            </button>
          </div>
        </div>
      </div>

      {/* Room Collection Strip */}
      <section className="mt-14">
        <h2 className="mb-6 font-serif text-2xl text-charcoal">
          Featured in This Photograph ({sceneProducts.length} Pieces)
        </h2>
        <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-5">
          {sceneProducts.map((p, idx) => (
            <button
              key={p.id}
              type="button"
              onClick={() => setSelectedHotspotId(scene.hotspots[idx].id)}
              className={cn(
                'border p-3 text-left transition-colors',
                scene.hotspots[idx].id === activeHotspot.id
                  ? 'border-olive bg-white shadow-subtle'
                  : 'border-sand/60 bg-white/70 hover:border-charcoal',
              )}
            >
              <SmartImage src={p.images[0]} alt={p.name} />
              <p className="mt-2.5 text-[10px] uppercase tracking-wider text-walnut">
                Hotspot #{idx + 1}
              </p>
              <p className="font-serif text-sm text-charcoal">{p.name}</p>
              <p className="mt-0.5 text-xs font-medium text-charcoal">
                {formatINR(getEffectivePrice(p.price, p.discountedPrice))}
              </p>
            </button>
          ))}
        </div>
      </section>
    </div>
  );
}
