import { useEffect, useState } from 'react';
import { Link } from 'react-router-dom';
import * as Dialog from '@radix-ui/react-dialog';
import { ArrowRight, Check, ShoppingBag, X } from 'lucide-react';
import { useCatalog } from '@/hooks/useCatalog';
import { useStore } from '@/store/useStore';
import { formatINR, getEffectivePrice } from '@/utils/format';
import { cn } from '@/lib/cn';

export function QuickViewModal() {
  const productId = useStore((s) => s.quickViewProductId);
  const setQuickViewProductId = useStore((s) => s.setQuickViewProductId);
  const addToCart = useStore((s) => s.addToCart);
  const catalog = useCatalog();

  const product = catalog.find((p) => p.id === productId);
  const [selectedVariantId, setSelectedVariantId] = useState<string>('');

  useEffect(() => {
    if (product) {
      const firstAvail = product.variants.find((v) => v.stock > 0) ?? product.variants[0];
      setSelectedVariantId(firstAvail?.id ?? '');
    }
  }, [product]);

  if (!product) return null;

  const variant =
    product.variants.find((v) => v.id === selectedVariantId) ?? product.variants[0];
  const price = variant
    ? getEffectivePrice(variant.price, variant.discountedPrice)
    : getEffectivePrice(product.price, product.discountedPrice);

  const handleAdd = () => {
    if (!variant || variant.stock <= 0) return;
    addToCart({
      key: `${product.id}::${variant.id}`,
      productId: product.id,
      variantId: variant.id,
      sku: variant.sku,
      name: product.name,
      slug: product.slug,
      image: variant.image || product.images[0],
      colorName: variant.colorName,
      fabric: variant.fabric,
      woodFinish: variant.woodFinish,
      size: variant.size,
      unitPrice: price,
      quantity: 1,
      maxStock: variant.stock,
    });
    setQuickViewProductId(null);
  };

  return (
    <Dialog.Root
      open={Boolean(productId)}
      onOpenChange={(open) => !open && setQuickViewProductId(null)}
    >
      <Dialog.Portal>
        <Dialog.Overlay className="fixed inset-0 z-50 bg-charcoal/50 backdrop-blur-[2px]" />
        <Dialog.Content
          aria-describedby={undefined}
          className="fixed left-1/2 top-1/2 z-50 w-[94vw] max-w-3xl -translate-x-1/2 -translate-y-1/2 overflow-hidden bg-ivory shadow-luxury focus:outline-none"
        >
          <Dialog.Close asChild>
            <button
              type="button"
              aria-label="Close quick view"
              className="absolute right-4 top-4 z-10 rounded-full bg-white/90 p-2 text-charcoal shadow-sm hover:text-olive"
            >
              <X className="h-4 w-4" />
            </button>
          </Dialog.Close>

          <div className="grid md:grid-cols-2">
            <div className="aspect-[4/3] bg-sand/20 md:aspect-auto md:h-full">
              <img
                src={variant?.image || product.images[0]}
                alt={product.name}
                className="h-full w-full object-cover"
              />
            </div>

            <div className="flex flex-col justify-between p-6 sm:p-8">
              <div>
                <p className="editorial-kicker">
                  {product.category} · {product.collection}
                </p>
                <Dialog.Title className="mt-2 font-serif text-2xl text-charcoal">
                  {product.name}
                </Dialog.Title>
                <p className="mt-1 text-xs text-charcoal/55">SKU: {variant?.sku ?? product.sku}</p>

                <p className="mt-3 text-lg font-medium text-charcoal">{formatINR(price)}</p>
                <p className="mt-3 text-xs leading-relaxed text-charcoal/75">{product.description}</p>

                {/* Variant Selector */}
                <div className="mt-5">
                  <p className="mb-2 text-[11px] font-medium uppercase tracking-[0.16em] text-charcoal/70">
                    Select Finish / Configuration
                  </p>
                  <div className="flex flex-wrap gap-2">
                    {product.variants.map((v) => {
                      const active = v.id === variant?.id;
                      const label = [v.colorName, v.size].filter(Boolean).join(' · ');
                      return (
                        <button
                          key={v.id}
                          type="button"
                          disabled={v.stock <= 0}
                          onClick={() => setSelectedVariantId(v.id)}
                          className={cn(
                            'inline-flex items-center gap-1.5 border px-2.5 py-1.5 text-xs transition-colors',
                            active
                              ? 'border-charcoal bg-charcoal text-ivory'
                              : 'border-sand bg-white text-charcoal hover:border-charcoal',
                            v.stock <= 0 && 'cursor-not-allowed opacity-40 line-through',
                          )}
                        >
                          <span
                            className="h-2.5 w-2.5 rounded-full border border-black/20"
                            style={{ backgroundColor: v.colorHex }}
                          />
                          {label}
                          {active && <Check className="h-3 w-3" />}
                        </button>
                      );
                    })}
                  </div>
                </div>

                <div className="mt-4 space-y-1 text-xs text-charcoal/65">
                  <p>
                    <strong>Material:</strong> {product.material}
                  </p>
                  <p>
                    <strong>Dimensions:</strong> {product.dimensions}
                  </p>
                </div>
              </div>

              <div className="mt-6 space-y-3">
                <button
                  type="button"
                  onClick={handleAdd}
                  disabled={!variant || variant.stock <= 0}
                  className="btn-luxury-primary w-full"
                >
                  <ShoppingBag className="h-4 w-4" aria-hidden="true" />
                  {variant && variant.stock > 0 ? 'Add to Bag' : 'Out of Stock'}
                </button>
                <Link
                  to={`/product/${product.slug}`}
                  onClick={() => setQuickViewProductId(null)}
                  className="inline-flex w-full items-center justify-center gap-1.5 text-xs uppercase tracking-[0.16em] text-charcoal/75 hover:text-olive"
                >
                  View Full Details &amp; Customizations <ArrowRight className="h-3.5 w-3.5" />
                </Link>
              </div>
            </div>
          </div>
        </Dialog.Content>
      </Dialog.Portal>
    </Dialog.Root>
  );
}
