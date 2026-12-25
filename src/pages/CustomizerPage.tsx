import { useMemo, useState } from 'react';
import { Link, useSearchParams } from 'react-router-dom';
import { Check, ShoppingBag } from 'lucide-react';
import { useCatalog } from '@/hooks/useCatalog';
import { useStore } from '@/store/useStore';
import { Breadcrumbs } from '@/components/common/Breadcrumbs';
import { DemoNoticeBanner } from '@/components/common/DemoNoticeBanner';
import { formatINR, getEffectivePrice } from '@/utils/format';
import { usePageMeta } from '@/utils/seo';
import { cn } from '@/lib/cn';

export function CustomizerPage() {
  usePageMeta({
    title: 'Furniture Customizer Studio',
    description:
      'Customize upholstery fabrics, wood finishes, colors, and dimensions across CASA LUXE signature furniture.',
    canonicalPath: '/customize',
  });

  const catalog = useCatalog();
  const addToCart = useStore((s) => s.addToCart);
  const [searchParams, setSearchParams] = useSearchParams();

  const customizableProducts = useMemo(
    () => catalog.filter((p) => p.variants.length > 1 || p.customizable),
    [catalog],
  );

  const initialSlug = searchParams.get('product');
  const activeProduct =
    customizableProducts.find((p) => p.slug === initialSlug) ?? customizableProducts[0];

  const [selectedColor, setSelectedColor] = useState<string>('');
  const [selectedFabric, setSelectedFabric] = useState<string>('');
  const [selectedWood, setSelectedWood] = useState<string>('');
  const [selectedSize, setSelectedSize] = useState<string>('');

  const availableColors = useMemo(
    () =>
      Array.from(
        new Map(activeProduct.variants.map((v) => [v.colorName, v.colorHex])).entries(),
      ),
    [activeProduct],
  );
  const availableFabrics = useMemo(
    () => Array.from(new Set(activeProduct.variants.map((v) => v.fabric).filter(Boolean) as string[])),
    [activeProduct],
  );
  const availableWoods = useMemo(
    () =>
      Array.from(new Set(activeProduct.variants.map((v) => v.woodFinish).filter(Boolean) as string[])),
    [activeProduct],
  );
  const availableSizes = useMemo(
    () => Array.from(new Set(activeProduct.variants.map((v) => v.size).filter(Boolean) as string[])),
    [activeProduct],
  );

  // Match closest valid variant based on selected attributes
  const matchedVariant = useMemo(() => {
    const exact = activeProduct.variants.find(
      (v) =>
        (!selectedColor || v.colorName === selectedColor) &&
        (!selectedFabric || v.fabric === selectedFabric) &&
        (!selectedWood || v.woodFinish === selectedWood) &&
        (!selectedSize || v.size === selectedSize),
    );
    if (exact) return exact;

    return (
      activeProduct.variants.find((v) => v.colorName === selectedColor) ??
      activeProduct.variants.find((v) => v.woodFinish === selectedWood) ??
      activeProduct.variants.find((v) => v.stock > 0) ??
      activeProduct.variants[0]
    );
  }, [activeProduct, selectedColor, selectedFabric, selectedWood, selectedSize]);

  const selectProduct = (slug: string) => {
    setSearchParams({ product: slug });
    setSelectedColor('');
    setSelectedFabric('');
    setSelectedWood('');
    setSelectedSize('');
  };

  const currentPrice = matchedVariant
    ? getEffectivePrice(matchedVariant.price, matchedVariant.discountedPrice)
    : getEffectivePrice(activeProduct.price, activeProduct.discountedPrice);

  const previewImg = matchedVariant?.image || activeProduct.images[0];

  const handleAddConfigured = () => {
    if (!matchedVariant || matchedVariant.stock <= 0) return;
    addToCart({
      key: `${activeProduct.id}::${matchedVariant.id}`,
      productId: activeProduct.id,
      variantId: matchedVariant.id,
      sku: matchedVariant.sku,
      name: activeProduct.name,
      slug: activeProduct.slug,
      image: previewImg,
      colorName: matchedVariant.colorName,
      fabric: matchedVariant.fabric,
      woodFinish: matchedVariant.woodFinish,
      size: matchedVariant.size,
      unitPrice: currentPrice,
      quantity: 1,
      maxStock: matchedVariant.stock,
    });
  };

  return (
    <div className="luxury-container py-10 lg:py-14">
      <Breadcrumbs items={[{ label: 'Furniture Customizer' }]} />

      <div className="mb-8 max-w-2xl">
        <p className="editorial-kicker">Bespoke Atelier</p>
        <h1 className="mt-2 font-serif text-3xl text-charcoal sm:text-4xl">
          Furniture Customization Studio
        </h1>
        <p className="mt-2 text-sm text-charcoal/70">
          Select a piece and combine supported upholstery fabrics, colors, timber finishes, and
          dimensions. Only valid, craftable combinations are active.
        </p>
      </div>

      {/* Product Selector Strip */}
      <div className="mb-8 flex gap-3 overflow-x-auto pb-2">
        {customizableProducts.map((p) => (
          <button
            key={p.id}
            type="button"
            onClick={() => selectProduct(p.slug)}
            className={cn(
              'shrink-0 border px-4 py-2.5 text-left text-xs transition-colors',
              p.id === activeProduct.id
                ? 'border-charcoal bg-charcoal text-ivory'
                : 'border-sand bg-white text-charcoal hover:border-charcoal',
            )}
          >
            <span className="block font-serif text-sm">{p.name}</span>
            <span className="opacity-70">{p.subcategory}</span>
          </button>
        ))}
      </div>

      <div className="grid gap-10 lg:grid-cols-12">
        {/* Live Preview */}
        <div className="lg:col-span-7">
          <div className="border border-sand bg-white p-4">
            <img
              src={previewImg}
              alt={`${activeProduct.name} customized in ${matchedVariant?.colorName}`}
              className="aspect-[4/3] w-full object-cover"
            />
            <div className="mt-4 flex flex-wrap items-center justify-between gap-3 border-t border-sand/50 pt-4 text-xs">
              <div>
                <p className="font-medium text-charcoal">
                  Configured SKU: {matchedVariant?.sku ?? activeProduct.sku}
                </p>
                <p className="text-charcoal/60">
                  {[
                    matchedVariant?.colorName,
                    matchedVariant?.fabric,
                    matchedVariant?.woodFinish,
                    matchedVariant?.size,
                  ]
                    .filter(Boolean)
                    .join(' · ')}
                </p>
              </div>
              <span className="text-lg font-medium text-charcoal">{formatINR(currentPrice)}</span>
            </div>
          </div>
        </div>

        {/* Attribute Controls */}
        <div className="space-y-6 border border-sand bg-white p-6 sm:p-8 lg:col-span-5">
          <div>
            <p className="editorial-kicker">{activeProduct.collection}</p>
            <h2 className="mt-1 font-serif text-2xl text-charcoal">{activeProduct.name}</h2>
          </div>

          {/* Color */}
          <div>
            <p className="mb-2 text-[11px] font-semibold uppercase tracking-[0.16em] text-charcoal/70">
              1. Upholstery / Finish Color
            </p>
            <div className="flex flex-wrap gap-2">
              {availableColors.map(([name, hex]) => {
                const active = matchedVariant?.colorName === name;
                return (
                  <button
                    key={name}
                    type="button"
                    onClick={() => setSelectedColor(name)}
                    className={cn(
                      'inline-flex items-center gap-2 border px-3 py-2 text-xs transition-colors',
                      active
                        ? 'border-charcoal bg-charcoal text-ivory'
                        : 'border-sand bg-ivory/40 text-charcoal hover:border-charcoal',
                    )}
                  >
                    <span
                      className="h-3.5 w-3.5 rounded-full border border-black/20"
                      style={{ backgroundColor: hex }}
                    />
                    {name}
                  </button>
                );
              })}
            </div>
          </div>

          {/* Fabric */}
          {availableFabrics.length > 0 && (
            <div>
              <p className="mb-2 text-[11px] font-semibold uppercase tracking-[0.16em] text-charcoal/70">
                2. Fabric &amp; Weave
              </p>
              <div className="flex flex-wrap gap-2">
                {availableFabrics.map((fab) => {
                  const hasValidCombo = activeProduct.variants.some(
                    (v) => v.fabric === fab && v.stock > 0,
                  );
                  const active = matchedVariant?.fabric === fab;
                  return (
                    <button
                      key={fab}
                      type="button"
                      disabled={!hasValidCombo}
                      onClick={() => setSelectedFabric(fab)}
                      className={cn(
                        'inline-flex items-center gap-1.5 border px-3 py-2 text-xs',
                        active
                          ? 'border-olive bg-olive text-ivory'
                          : 'border-sand bg-white text-charcoal hover:border-charcoal',
                        !hasValidCombo && 'cursor-not-allowed opacity-40',
                      )}
                    >
                      {fab}
                      {active && <Check className="h-3 w-3" />}
                    </button>
                  );
                })}
              </div>
            </div>
          )}

          {/* Wood Finish */}
          {availableWoods.length > 0 && (
            <div>
              <p className="mb-2 text-[11px] font-semibold uppercase tracking-[0.16em] text-charcoal/70">
                3. Timber Finish
              </p>
              <div className="flex flex-wrap gap-2">
                {availableWoods.map((wood) => {
                  const active = matchedVariant?.woodFinish === wood;
                  return (
                    <button
                      key={wood}
                      type="button"
                      onClick={() => setSelectedWood(wood)}
                      className={cn(
                        'border px-3 py-2 text-xs',
                        active
                          ? 'border-charcoal bg-charcoal text-ivory'
                          : 'border-sand bg-white text-charcoal hover:border-charcoal',
                      )}
                    >
                      {wood}
                    </button>
                  );
                })}
              </div>
            </div>
          )}

          {/* Size */}
          {availableSizes.length > 0 && (
            <div>
              <p className="mb-2 text-[11px] font-semibold uppercase tracking-[0.16em] text-charcoal/70">
                4. Size / Configuration
              </p>
              <div className="flex flex-wrap gap-2">
                {availableSizes.map((sz) => {
                  const matchingSizeVar = activeProduct.variants.find((v) => v.size === sz);
                  const unavailable = !matchingSizeVar || matchingSizeVar.stock <= 0;
                  const active = matchedVariant?.size === sz;
                  return (
                    <button
                      key={sz}
                      type="button"
                      disabled={unavailable}
                      onClick={() => setSelectedSize(sz)}
                      className={cn(
                        'border px-3 py-2 text-xs',
                        active
                          ? 'border-charcoal bg-charcoal text-ivory'
                          : 'border-sand bg-white text-charcoal hover:border-charcoal',
                        unavailable && 'cursor-not-allowed opacity-40 line-through',
                      )}
                    >
                      {sz}
                    </button>
                  );
                })}
              </div>
            </div>
          )}

          <div className="border-t border-sand/60 pt-4">
            <p className="mb-3 text-xs text-charcoal/70">
              Availability:{' '}
              {matchedVariant && matchedVariant.stock > 0 ? (
                <span className="font-medium text-olive">
                  Ready to craft ({matchedVariant.stock} demo units)
                </span>
              ) : (
                <span className="font-medium text-destructive">
                  Selected combination currently unavailable
                </span>
              )}
            </p>
            <button
              type="button"
              onClick={handleAddConfigured}
              disabled={!matchedVariant || matchedVariant.stock <= 0}
              className="btn-luxury-primary w-full"
            >
              <ShoppingBag className="h-4 w-4" /> Add Configured Piece — {formatINR(currentPrice)}
            </button>
            <Link
              to={`/product/${activeProduct.slug}`}
              className="mt-3 block text-center text-xs uppercase tracking-[0.16em] text-charcoal/70 underline underline-offset-4 hover:text-olive"
            >
              View Full Product Specifications
            </Link>
          </div>

          <DemoNoticeBanner message="Valid combinations dynamically update SKU, imagery, pricing, and stock." />
        </div>
      </div>
    </div>
  );
}
