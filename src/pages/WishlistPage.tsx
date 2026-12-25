import { Link } from 'react-router-dom';
import { Heart, ShoppingBag, Trash2 } from 'lucide-react';
import { useCatalog } from '@/hooks/useCatalog';
import { useStore } from '@/store/useStore';
import { Breadcrumbs } from '@/components/common/Breadcrumbs';
import { SmartImage } from '@/components/common/SmartImage';
import { formatINR, getEffectivePrice } from '@/utils/format';
import { usePageMeta } from '@/utils/seo';

export function WishlistPage() {
  usePageMeta({
    title: 'Saved Wishlist',
    description: 'View your curated CASA LUXE furniture and home décor wishlist.',
    canonicalPath: '/wishlist',
  });

  const catalog = useCatalog();
  const wishlist = useStore((s) => s.wishlist);
  const toggleWishlist = useStore((s) => s.toggleWishlist);
  const addToCart = useStore((s) => s.addToCart);

  const items = catalog.filter((p) => wishlist.includes(p.id));

  const moveToBag = (productId: string) => {
    const product = catalog.find((p) => p.id === productId);
    const variant = product?.variants.find((v) => v.stock > 0) ?? product?.variants[0];
    if (!product || !variant || variant.stock <= 0) return;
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
      unitPrice: getEffectivePrice(variant.price, variant.discountedPrice),
      quantity: 1,
      maxStock: variant.stock,
    });
    toggleWishlist(product.id);
  };

  return (
    <div className="luxury-container py-10 lg:py-14">
      <Breadcrumbs items={[{ label: 'Wishlist' }]} />
      <div className="mb-8 border-b border-sand/60 pb-6">
        <p className="editorial-kicker">Saved Curation</p>
        <h1 className="mt-2 font-serif text-3xl text-charcoal sm:text-4xl">
          Your Wishlist ({items.length})
        </h1>
      </div>

      {items.length === 0 ? (
        <div className="border border-sand bg-white p-14 text-center">
          <Heart className="mx-auto mb-3 h-10 w-10 text-charcoal/30" aria-hidden="true" />
          <h2 className="font-serif text-2xl text-charcoal">No saved pieces yet</h2>
          <p className="mx-auto mt-2 max-w-md text-xs text-charcoal/65">
            Tap the heart icon on any sofa, dining table, or lighting fixture to bookmark it here.
          </p>
          <Link to="/shop" className="btn-luxury-primary mt-6">
            Explore Catalog
          </Link>
        </div>
      ) : (
        <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
          {items.map((product) => {
            const avail = product.variants.some((v) => v.stock > 0);
            return (
              <article key={product.id} className="flex flex-col border border-sand bg-white">
                <Link to={`/product/${product.slug}`}>
                  <SmartImage src={product.images[0]} alt={product.name} />
                </Link>
                <div className="flex flex-1 flex-col justify-between p-5">
                  <div>
                    <p className="text-[10px] uppercase tracking-[0.18em] text-charcoal/55">
                      {product.subcategory}
                    </p>
                    <h2 className="mt-1 font-serif text-lg text-charcoal">
                      <Link to={`/product/${product.slug}`} className="hover:text-olive">
                        {product.name}
                      </Link>
                    </h2>
                    <p className="mt-1.5 text-sm font-medium text-charcoal">
                      {formatINR(getEffectivePrice(product.price, product.discountedPrice))}
                    </p>
                    <p className="mt-1 text-xs text-olive">
                      {avail ? `In stock (${product.stock} demo units)` : 'Out of stock'}
                    </p>
                  </div>

                  <div className="mt-4 flex gap-2">
                    <button
                      type="button"
                      disabled={!avail}
                      onClick={() => moveToBag(product.id)}
                      className="btn-luxury-primary flex-1 px-3 py-2.5 text-[10px]"
                    >
                      <ShoppingBag className="h-3.5 w-3.5" /> Move to Bag
                    </button>
                    <button
                      type="button"
                      onClick={() => toggleWishlist(product.id)}
                      aria-label={`Remove ${product.name} from wishlist`}
                      className="border border-sand px-3 text-charcoal/65 hover:border-destructive hover:text-destructive"
                    >
                      <Trash2 className="h-4 w-4" />
                    </button>
                  </div>
                </div>
              </article>
            );
          })}
        </div>
      )}
    </div>
  );
}
