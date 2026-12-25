import { useEffect, useMemo, useState } from 'react';
import { Link, useNavigate, useParams } from 'react-router-dom';
import * as Accordion from '@radix-ui/react-accordion';
import {
  Check,
  ChevronDown,
  GitCompareArrows,
  Heart,
  MapPin,
  Minus,
  Plus,
  ShieldCheck,
  ShoppingBag,
  Sliders,
  Truck,
  ZoomIn,
} from 'lucide-react';
import { useCatalog, useProductBySlug } from '@/hooks/useCatalog';
import { useStore } from '@/store/useStore';
import { Breadcrumbs } from '@/components/common/Breadcrumbs';
import { ProductCard } from '@/components/products/ProductCard';
import { DemoNoticeBanner } from '@/components/common/DemoNoticeBanner';
import { formatINR, getDiscountPercent, getEffectivePrice } from '@/utils/format';
import { usePageMeta } from '@/utils/seo';
import { cn } from '@/lib/cn';

export function ProductDetailsPage() {
  const { slug } = useParams();
  const navigate = useNavigate();
  const catalog = useCatalog();
  const product = useProductBySlug(slug);

  const addToCart = useStore((s) => s.addToCart);
  const toggleWishlist = useStore((s) => s.toggleWishlist);
  const wishlist = useStore((s) => s.wishlist);
  const toggleCompare = useStore((s) => s.toggleCompare);
  const compareIds = useStore((s) => s.compareIds);
  const trackRecentlyViewed = useStore((s) => s.trackRecentlyViewed);
  const recentlyViewedIds = useStore((s) => s.recentlyViewedIds);

  const [selectedVariantId, setSelectedVariantId] = useState('');
  const [activeImageIndex, setActiveImageIndex] = useState(0);
  const [zoomed, setZoomed] = useState(false);
  const [quantity, setQuantity] = useState(1);
  const [pincode, setPincode] = useState('');
  const [pincodeResult, setPincodeResult] = useState<string | null>(null);

  useEffect(() => {
    if (!product) return;
    trackRecentlyViewed(product.id);
    const defaultVar = product.variants.find((v) => v.stock > 0) ?? product.variants[0];
    setSelectedVariantId(defaultVar?.id ?? '');
    setActiveImageIndex(0);
    setQuantity(1);
    setPincodeResult(null);
  }, [product, trackRecentlyViewed]);

  const activeVariant = useMemo(
    () => product?.variants.find((v) => v.id === selectedVariantId) ?? product?.variants[0],
    [product, selectedVariantId],
  );

  usePageMeta({
    title: product ? product.name : 'Product Not Found',
    description: product?.description ?? 'CASA LUXE luxury home & living product details.',
    canonicalPath: product ? `/product/${product.slug}` : '/shop',
    structuredData: product
      ? {
          '@context': 'https://schema.org',
          '@type': 'Product',
          name: product.name,
          sku: activeVariant?.sku ?? product.sku,
          description: product.description,
          category: product.category,
          brand: { '@type': 'Brand', name: 'CASA LUXE' },
        }
      : undefined,
  });

  if (!product) {
    return (
      <div className="luxury-container py-20 text-center">
        <h1 className="font-serif text-3xl text-charcoal">Piece Not Found</h1>
        <p className="mt-3 text-sm text-charcoal/70">
          This piece is not in the current demonstration catalog.
        </p>
        <Link to="/shop" className="btn-luxury-primary mt-6">
          Return to Shop
        </Link>
      </div>
    );
  }

  const gallery = Array.from(
    new Set([activeVariant?.image, ...product.images].filter(Boolean) as string[]),
  );
  const currentImg = gallery[activeImageIndex] ?? product.images[0];
  const basePrice = activeVariant?.price ?? product.price;
  const discPrice = activeVariant?.discountedPrice ?? product.discountedPrice;
  const effectivePrice = getEffectivePrice(basePrice, discPrice);
  const discountPct = getDiscountPercent(basePrice, discPrice);
  const availableStock = activeVariant ? activeVariant.stock : product.stock;
  const isWishlisted = wishlist.includes(product.id);
  const isCompared = compareIds.includes(product.id);

  const handleAddToCart = (redirectToCheckout = false) => {
    if (!activeVariant || availableStock <= 0) return;
    addToCart({
      key: `${product.id}::${activeVariant.id}`,
      productId: product.id,
      variantId: activeVariant.id,
      sku: activeVariant.sku,
      name: product.name,
      slug: product.slug,
      image: currentImg,
      colorName: activeVariant.colorName,
      fabric: activeVariant.fabric,
      woodFinish: activeVariant.woodFinish,
      size: activeVariant.size,
      unitPrice: effectivePrice,
      quantity,
      maxStock: availableStock,
    });
    if (redirectToCheckout) {
      navigate('/checkout');
    }
  };

  const checkPincode = (e: React.FormEvent) => {
    e.preventDefault();
    const cleaned = pincode.trim();
    if (!/^\d{6}$/.test(cleaned)) {
      setPincodeResult('Please enter a valid 6-digit Indian PIN code.');
      return;
    }
    const metroPrefixes = ['400', '110', '122', '560', '500', '380', '411', '600'];
    const isMetro = metroPrefixes.some((p) => cleaned.startsWith(p));
    setPincodeResult(
      isMetro
        ? `Demonstration estimate for PIN ${cleaned}: 5–8 business days · White-Glove placement available.`
        : `Demonstration estimate for PIN ${cleaned}: 9–14 business days via regional carrier.`,
    );
  };

  const relatedProducts = catalog.filter((p) => product.relatedIds.includes(p.id)).slice(0, 4);
  const completeLookProducts = catalog
    .filter((p) => p.roomType === product.roomType && p.id !== product.id)
    .slice(0, 4);
  const recentlyViewed = catalog
    .filter((p) => recentlyViewedIds.includes(p.id) && p.id !== product.id)
    .slice(0, 4);

  return (
    <div className="luxury-container py-10 lg:py-14">
      <Breadcrumbs
        items={[
          { label: product.category, href: `/shop?category=${encodeURIComponent(product.category)}` },
          { label: product.name },
        ]}
      />

      <div className="grid gap-10 lg:grid-cols-12">
        {/* Image Gallery */}
        <div className="lg:col-span-7">
          <div className="relative overflow-hidden border border-sand/60 bg-white">
            <img
              src={currentImg}
              alt={`${product.name} — ${activeVariant?.colorName ?? ''}`}
              onClick={() => setZoomed((z) => !z)}
              className={cn(
                'aspect-[4/3] w-full cursor-zoom-in object-cover transition-transform duration-500',
                zoomed && 'scale-125 cursor-zoom-out',
              )}
            />
            <button
              type="button"
              onClick={() => setZoomed((z) => !z)}
              aria-label={zoomed ? 'Reset image zoom' : 'Zoom image'}
              className="absolute bottom-4 right-4 inline-flex items-center gap-1.5 bg-white/90 px-3 py-1.5 text-[11px] uppercase tracking-wider text-charcoal shadow-sm"
            >
              <ZoomIn className="h-3.5 w-3.5" /> {zoomed ? 'Reset' : 'Zoom'}
            </button>
          </div>

          {gallery.length > 1 && (
            <div className="mt-4 flex gap-3 overflow-x-auto">
              {gallery.map((img, i) => (
                <button
                  key={`${img}-${i}`}
                  type="button"
                  onClick={() => {
                    setActiveImageIndex(i);
                    setZoomed(false);
                  }}
                  aria-label={`View image ${i + 1}`}
                  className={cn(
                    'h-20 w-24 shrink-0 overflow-hidden border-2 transition-opacity',
                    i === activeImageIndex ? 'border-olive' : 'border-transparent opacity-70 hover:opacity-100',
                  )}
                >
                  <img src={img} alt={`${product.name} angle ${i + 1}`} className="h-full w-full object-cover" />
                </button>
              ))}
            </div>
          )}
        </div>

        {/* Product Information & Configuration */}
        <div className="lg:col-span-5">
          <p className="editorial-kicker">
            {product.collection} · {product.roomType}
          </p>
          <h1 className="mt-2 font-serif text-3xl text-charcoal sm:text-4xl">{product.name}</h1>
          <p className="mt-1.5 text-xs text-charcoal/55">
            SKU: {activeVariant?.sku ?? product.sku} · Demonstration Catalog Item
          </p>

          <div className="mt-4 flex items-baseline gap-3">
            <span className="text-2xl font-medium text-charcoal">{formatINR(effectivePrice)}</span>
            {discountPct > 0 && (
              <>
                <span className="text-sm text-charcoal/45 line-through">{formatINR(basePrice)}</span>
                <span className="bg-walnut/10 px-2 py-0.5 text-[11px] font-medium text-walnut">
                  Save {discountPct}%
                </span>
              </>
            )}
          </div>

          <p className="mt-4 text-sm leading-relaxed text-charcoal/80">{product.description}</p>

          {/* Dynamic Variant Matrix */}
          <div className="mt-6 space-y-4 border-y border-sand/60 py-5">
            <div>
              <p className="mb-2 text-[11px] font-semibold uppercase tracking-[0.16em] text-charcoal/70">
                Configuration &amp; Finish
              </p>
              <div className="grid gap-2">
                {product.variants.map((v) => {
                  const selected = v.id === activeVariant?.id;
                  const unavailable = v.stock <= 0;
                  const desc = [v.colorName, v.fabric, v.woodFinish, v.size]
                    .filter(Boolean)
                    .join(' · ');
                  return (
                    <button
                      key={v.id}
                      type="button"
                      disabled={unavailable}
                      onClick={() => {
                        setSelectedVariantId(v.id);
                        setQuantity(1);
                      }}
                      className={cn(
                        'flex items-center justify-between border px-3.5 py-2.5 text-left text-xs transition-colors',
                        selected
                          ? 'border-charcoal bg-charcoal text-ivory'
                          : 'border-sand bg-white text-charcoal hover:border-charcoal',
                        unavailable && 'cursor-not-allowed bg-sand/15 opacity-45',
                      )}
                    >
                      <span className="flex items-center gap-2.5">
                        <span
                          className="h-3.5 w-3.5 shrink-0 rounded-full border border-black/20"
                          style={{ backgroundColor: v.colorHex }}
                        />
                        <span className={unavailable ? 'line-through' : ''}>{desc}</span>
                      </span>
                      <span className="ml-2 flex items-center gap-2">
                        <span>
                          {unavailable
                            ? 'Unavailable'
                            : formatINR(getEffectivePrice(v.price, v.discountedPrice))}
                        </span>
                        {selected && <Check className="h-3.5 w-3.5" />}
                      </span>
                    </button>
                  );
                })}
              </div>
            </div>

            {product.customizable && (
              <Link
                to={`/customize?product=${product.slug}`}
                className="inline-flex items-center gap-1.5 text-xs font-medium uppercase tracking-[0.16em] text-olive underline underline-offset-4"
              >
                <Sliders className="h-3.5 w-3.5" /> Open in Furniture Customizer Studio
              </Link>
            )}
          </div>

          {/* Stock & Actions */}
          <div className="mt-5">
            <p className="mb-3 text-xs text-charcoal/70">
              {availableStock > 0 ? (
                <span className="font-medium text-olive">
                  In stock ({availableStock} demonstration units available)
                </span>
              ) : (
                <span className="font-medium text-destructive">Currently unavailable</span>
              )}
            </p>

            <div className="flex flex-wrap items-center gap-3">
              <div className="inline-flex items-center border border-sand bg-white">
                <button
                  type="button"
                  onClick={() => setQuantity((q) => Math.max(1, q - 1))}
                  aria-label="Decrease quantity"
                  className="px-3 py-3 text-charcoal/75 hover:text-charcoal"
                >
                  <Minus className="h-3.5 w-3.5" />
                </button>
                <span className="min-w-[36px] text-center text-sm font-medium">{quantity}</span>
                <button
                  type="button"
                  onClick={() => setQuantity((q) => Math.min(availableStock || 1, q + 1))}
                  disabled={quantity >= availableStock}
                  aria-label="Increase quantity"
                  className="px-3 py-3 text-charcoal/75 hover:text-charcoal disabled:opacity-35"
                >
                  <Plus className="h-3.5 w-3.5" />
                </button>
              </div>

              <button
                type="button"
                onClick={() => handleAddToCart(false)}
                disabled={availableStock <= 0}
                className="btn-luxury-primary flex-1"
              >
                <ShoppingBag className="h-4 w-4" aria-hidden="true" />
                Add to Bag
              </button>

              <button
                type="button"
                onClick={() => handleAddToCart(true)}
                disabled={availableStock <= 0}
                className="btn-luxury-outline"
              >
                Buy Now
              </button>
            </div>

            <div className="mt-3 flex gap-4">
              <button
                type="button"
                onClick={() => toggleWishlist(product.id)}
                className="inline-flex items-center gap-1.5 text-xs text-charcoal/75 hover:text-walnut"
              >
                <Heart className={cn('h-4 w-4', isWishlisted && 'fill-walnut text-walnut')} />
                {isWishlisted ? 'Saved in Wishlist' : 'Add to Wishlist'}
              </button>
              <button
                type="button"
                onClick={() => toggleCompare(product.id)}
                className="inline-flex items-center gap-1.5 text-xs text-charcoal/75 hover:text-olive"
              >
                <GitCompareArrows className={cn('h-4 w-4', isCompared && 'text-olive')} />
                {isCompared ? 'In Comparison' : 'Compare Piece'}
              </button>
            </div>
          </div>

          {/* PIN Code Demonstration Checker */}
          <form onSubmit={checkPincode} className="mt-6 border border-sand/70 bg-white p-4">
            <label
              htmlFor="pincode-input"
              className="mb-2 flex items-center gap-1.5 text-[11px] font-semibold uppercase tracking-[0.16em] text-charcoal/70"
            >
              <MapPin className="h-3.5 w-3.5 text-olive" /> Delivery PIN Code Check (Demo)
            </label>
            <div className="flex gap-2">
              <input
                id="pincode-input"
                type="text"
                maxLength={6}
                value={pincode}
                onChange={(e) => setPincode(e.target.value)}
                placeholder="e.g. 400050 or 560038"
                className="flex-1 border border-sand px-3 py-2 text-xs focus:border-olive focus:outline-none"
              />
              <button type="submit" className="btn-luxury-outline px-4 py-2">
                Check
              </button>
            </div>
            {pincodeResult && <p className="mt-2 text-xs text-olive">{pincodeResult}</p>}
          </form>

          {/* Specifications & Sample Policy Accordions */}
          <Accordion.Root type="multiple" defaultValue={['specs']} className="mt-6 divide-y divide-sand/60 border-y border-sand/60">
            <Accordion.Item value="specs">
              <Accordion.Header>
                <Accordion.Trigger className="flex w-full items-center justify-between py-3.5 text-left text-xs font-semibold uppercase tracking-[0.16em] text-charcoal">
                  Dimensions, Material &amp; Care
                  <ChevronDown className="h-4 w-4" />
                </Accordion.Trigger>
              </Accordion.Header>
              <Accordion.Content className="pb-4 text-xs leading-relaxed text-charcoal/75 space-y-1.5">
                <p><strong>Material:</strong> {product.material}</p>
                <p><strong>Dimensions:</strong> {product.dimensions}</p>
                <p><strong>Weight:</strong> {product.weight}</p>
                <p><strong>Care:</strong> {product.careInstructions}</p>
                <p><strong>Assembly:</strong> {product.assemblyInfo}</p>
              </Accordion.Content>
            </Accordion.Item>

            <Accordion.Item value="shipping">
              <Accordion.Header>
                <Accordion.Trigger className="flex w-full items-center justify-between py-3.5 text-left text-xs font-semibold uppercase tracking-[0.16em] text-charcoal">
                  <span className="inline-flex items-center gap-2">
                    <Truck className="h-3.5 w-3.5 text-olive" /> Shipping &amp; Returns (Sample)
                  </span>
                  <ChevronDown className="h-4 w-4" />
                </Accordion.Trigger>
              </Accordion.Header>
              <Accordion.Content className="pb-4 text-xs leading-relaxed text-charcoal/75 space-y-1.5">
                <p>Complimentary Standard Threshold Delivery on demonstration orders over ₹45,000.</p>
                <p>White-Glove room placement &amp; assembly available at checkout for ₹2,500.</p>
                <p>Sample 14-day return window for unused décor, textiles, and lighting.</p>
              </Accordion.Content>
            </Accordion.Item>

            <Accordion.Item value="warranty">
              <Accordion.Header>
                <Accordion.Trigger className="flex w-full items-center justify-between py-3.5 text-left text-xs font-semibold uppercase tracking-[0.16em] text-charcoal">
                  <span className="inline-flex items-center gap-2">
                    <ShieldCheck className="h-3.5 w-3.5 text-olive" /> Craftsmanship Note (Demo)
                  </span>
                  <ChevronDown className="h-4 w-4" />
                </Accordion.Trigger>
              </Accordion.Header>
              <Accordion.Content className="pb-4 text-xs leading-relaxed text-charcoal/75">
                All specifications and warranty notes shown on CASA LUXE are illustrative portfolio
                content and do not constitute commercial warranty commitments.
              </Accordion.Content>
            </Accordion.Item>
          </Accordion.Root>

          <DemoNoticeBanner
            className="mt-5"
            message="Pricing, stock quantities, and PIN code estimates are demonstration portfolio values."
          />
        </div>
      </div>

      {/* Related Products */}
      {relatedProducts.length > 0 && (
        <section className="mt-20">
          <h2 className="mb-8 font-serif text-2xl text-charcoal sm:text-3xl">Related Pieces</h2>
          <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
            {relatedProducts.map((p) => (
              <ProductCard key={p.id} product={p} />
            ))}
          </div>
        </section>
      )}

      {/* Complete the Look */}
      {completeLookProducts.length > 0 && (
        <section className="mt-16">
          <h2 className="mb-8 font-serif text-2xl text-charcoal sm:text-3xl">
            Complete the {product.roomType}
          </h2>
          <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
            {completeLookProducts.map((p) => (
              <ProductCard key={p.id} product={p} />
            ))}
          </div>
        </section>
      )}

      {/* Recently Viewed */}
      {recentlyViewed.length > 0 && (
        <section className="mt-16">
          <h2 className="mb-8 font-serif text-2xl text-charcoal sm:text-3xl">Recently Viewed</h2>
          <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
            {recentlyViewed.map((p) => (
              <ProductCard key={p.id} product={p} />
            ))}
          </div>
        </section>
      )}
    </div>
  );
}
