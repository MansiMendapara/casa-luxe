import { Link } from 'react-router-dom';
import { GitCompareArrows, Plus, ShoppingBag, X } from 'lucide-react';
import { useCatalog } from '@/hooks/useCatalog';
import { useStore } from '@/store/useStore';
import { Breadcrumbs } from '@/components/common/Breadcrumbs';
import { formatINR, getEffectivePrice } from '@/utils/format';
import { usePageMeta } from '@/utils/seo';

export function ComparePage() {
  usePageMeta({
    title: 'Compare Products',
    description: 'Compare up to four CASA LUXE furniture and home décor products side by side.',
    canonicalPath: '/compare',
  });

  const catalog = useCatalog();
  const compareIds = useStore((s) => s.compareIds);
  const toggleCompare = useStore((s) => s.toggleCompare);
  const removeFromCompare = useStore((s) => s.removeFromCompare);
  const clearCompare = useStore((s) => s.clearCompare);
  const addToCart = useStore((s) => s.addToCart);

  const products = catalog.filter((p) => compareIds.includes(p.id));
  const addable = catalog.filter((p) => !compareIds.includes(p.id)).slice(0, 10);

  const allSame = (values: string[]) => new Set(values).size <= 1;

  return (
    <div className="luxury-container py-10 lg:py-14">
      <Breadcrumbs items={[{ label: 'Compare Products' }]} />

      <div className="mb-8 flex flex-col justify-between gap-4 border-b border-sand/60 pb-6 sm:flex-row sm:items-end">
        <div>
          <p className="editorial-kicker">Side-by-Side Evaluation</p>
          <h1 className="mt-2 font-serif text-3xl text-charcoal sm:text-4xl">
            Product Comparison ({products.length}/4)
          </h1>
        </div>
        {products.length > 0 && (
          <button type="button" onClick={clearCompare} className="btn-luxury-outline px-4 py-2">
            Clear All
          </button>
        )}
      </div>

      {products.length < 4 && (
        <div className="mb-8 flex flex-wrap items-center gap-3 border border-sand bg-white p-4">
          <span className="text-xs font-medium uppercase tracking-wider text-charcoal/70">
            Add piece to compare:
          </span>
          <select
            aria-label="Add a product to comparison"
            defaultValue=""
            onChange={(e) => {
              if (e.target.value) toggleCompare(e.target.value);
              e.target.value = '';
            }}
            className="border border-sand bg-ivory/40 px-3 py-2 text-xs focus:border-olive focus:outline-none"
          >
            <option value="" disabled>
              Select from catalog...
            </option>
            {addable.map((p) => (
              <option key={p.id} value={p.id}>
                {p.name} ({formatINR(getEffectivePrice(p.price, p.discountedPrice))})
              </option>
            ))}
          </select>
        </div>
      )}

      {products.length === 0 ? (
        <div className="border border-sand bg-white p-14 text-center">
          <GitCompareArrows className="mx-auto mb-3 h-10 w-10 text-charcoal/30" />
          <h2 className="font-serif text-2xl text-charcoal">No products selected for comparison</h2>
          <p className="mx-auto mt-2 max-w-md text-xs text-charcoal/65">
            Tap the compare icon on any product card to compare dimensions, materials, finishes,
            and pricing side by side.
          </p>
          <Link to="/shop" className="btn-luxury-primary mt-6">
            <Plus className="h-4 w-4" /> Browse Products
          </Link>
        </div>
      ) : (
        <div className="overflow-x-auto border border-sand bg-white">
          <table className="w-full min-w-[680px] border-collapse text-left text-xs">
            <thead>
              <tr className="border-b border-sand bg-ivory/50">
                <th className="w-44 p-4 font-semibold uppercase tracking-[0.15em] text-charcoal/65">
                  Attribute
                </th>
                {products.map((p) => (
                  <th key={p.id} className="min-w-[200px] border-l border-sand/60 p-4 align-top">
                    <div className="relative">
                      <button
                        type="button"
                        onClick={() => removeFromCompare(p.id)}
                        aria-label={`Remove ${p.name} from comparison`}
                        className="absolute right-0 top-0 rounded-full bg-white p-1 text-charcoal/60 shadow-sm hover:text-destructive"
                      >
                        <X className="h-3.5 w-3.5" />
                      </button>
                      <Link to={`/product/${p.slug}`}>
                        <img
                          src={p.images[0]}
                          alt={p.name}
                          className="aspect-[4/3] w-full object-cover"
                        />
                      </Link>
                      <Link
                        to={`/product/${p.slug}`}
                        className="mt-3 block font-serif text-base font-medium text-charcoal hover:text-olive"
                      >
                        {p.name}
                      </Link>
                    </div>
                  </th>
                ))}
              </tr>
            </thead>
            <tbody className="divide-y divide-sand/50">
              {[
                {
                  label: 'Price',
                  values: products.map((p) =>
                    formatINR(getEffectivePrice(p.price, p.discountedPrice)),
                  ),
                },
                { label: 'Material', values: products.map((p) => p.material) },
                { label: 'Dimensions', values: products.map((p) => p.dimensions) },
                { label: 'Weight', values: products.map((p) => p.weight) },
                {
                  label: 'Available Colors',
                  values: products.map((p) => p.colors.map((c) => c.name).join(', ')),
                },
                {
                  label: 'Finishes / Styles',
                  values: products.map(
                    (p) =>
                      Array.from(
                        new Set(
                          p.variants.map((v) => v.woodFinish || v.fabric || p.interiorStyle),
                        ),
                      ).join(', '),
                  ),
                },
                { label: 'Assembly', values: products.map((p) => p.assemblyInfo) },
                {
                  label: 'Availability',
                  values: products.map((p) =>
                    p.stock > 0 ? `In stock (${p.stock} demo)` : 'Unavailable',
                  ),
                },
              ].map((row) => {
                const differs = products.length > 1 && !allSame(row.values);
                return (
                  <tr key={row.label} className={differs ? 'bg-sand/15' : ''}>
                    <th className="p-4 font-semibold uppercase tracking-[0.12em] text-charcoal/70">
                      {row.label}
                      {differs && (
                        <span className="ml-1.5 inline-block h-1.5 w-1.5 rounded-full bg-olive" title="Differs" />
                      )}
                    </th>
                    {row.values.map((val, idx) => (
                      <td key={`${row.label}-${idx}`} className="border-l border-sand/60 p-4 text-charcoal/85">
                        {val}
                      </td>
                    ))}
                  </tr>
                );
              })}

              <tr>
                <th className="p-4 font-semibold uppercase tracking-[0.12em] text-charcoal/70">
                  Action
                </th>
                {products.map((p) => {
                  const v = p.variants.find((x) => x.stock > 0) ?? p.variants[0];
                  return (
                    <td key={`act-${p.id}`} className="border-l border-sand/60 p-4">
                      <button
                        type="button"
                        disabled={!v || v.stock <= 0}
                        onClick={() => {
                          if (!v) return;
                          addToCart({
                            key: `${p.id}::${v.id}`,
                            productId: p.id,
                            variantId: v.id,
                            sku: v.sku,
                            name: p.name,
                            slug: p.slug,
                            image: p.images[0],
                            colorName: v.colorName,
                            unitPrice: getEffectivePrice(v.price, v.discountedPrice),
                            quantity: 1,
                            maxStock: v.stock,
                          });
                        }}
                        className="btn-luxury-primary w-full px-3 py-2 text-[10px]"
                      >
                        <ShoppingBag className="h-3.5 w-3.5" /> Add to Bag
                      </button>
                    </td>
                  );
                })}
              </tr>
            </tbody>
          </table>
        </div>
      )}
    </div>
  );
}
