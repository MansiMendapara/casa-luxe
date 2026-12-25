import { useMemo, useState } from 'react';
import { Link } from 'react-router-dom';
import { motion } from 'framer-motion';
import { useForm } from 'react-hook-form';
import { zodResolver } from '@hookform/resolvers/zod';
import { z } from 'zod';
import { ArrowRight, CheckCircle2, Compass, Layers, Sparkles } from 'lucide-react';
import { useCatalog } from '@/hooks/useCatalog';
import { COLLECTIONS_META, HOME_CATEGORIES, ROOMS_META } from '@/data/collections';
import { LOOKBOOK_SCENES } from '@/data/lookbooks';
import { BLOG_ARTICLES } from '@/data/blog';
import { ProductCard } from '@/components/products/ProductCard';
import { SmartImage } from '@/components/common/SmartImage';
import { useStore } from '@/store/useStore';
import { formatINR, getEffectivePrice } from '@/utils/format';
import { usePageMeta } from '@/utils/seo';
import { cn } from '@/lib/cn';

const newsletterSchema = z.object({
  email: z.string().email('Please enter a valid email address.'),
});

type NewsletterValues = z.infer<typeof newsletterSchema>;

export function HomePage() {
  usePageMeta({
    title: 'CASA LUXE — Beautiful Spaces. Timeless Living.',
    description:
      'Discover thoughtfully curated Scandinavian and Japandi luxury furniture, lighting, textiles, and home décor.',
    canonicalPath: '/',
  });

  const catalog = useCatalog();
  const addToCart = useStore((s) => s.addToCart);
  const [newsletterSubscribed, setNewsletterSubscribed] = useState<string | null>(null);

  const featuredProducts = useMemo(
    () => catalog.filter((p) => p.isFeatured).slice(0, 4),
    [catalog],
  );
  const newArrivals = useMemo(
    () =>
      [...catalog]
        .sort((a, b) => new Date(b.createdAt).getTime() - new Date(a.createdAt).getTime())
        .slice(0, 4),
    [catalog],
  );
  const bestSellers = useMemo(
    () =>
      [...catalog]
        .sort((a, b) => (b.demoSalesCount ?? 0) - (a.demoSalesCount ?? 0))
        .slice(0, 4),
    [catalog],
  );

  const primaryLookbook = LOOKBOOK_SCENES[0];
  const [activeHotspotId, setActiveHotspotId] = useState(primaryLookbook.hotspots[0].id);
  const activeHotspot =
    primaryLookbook.hotspots.find((h) => h.id === activeHotspotId) ?? primaryLookbook.hotspots[0];
  const hotspotProduct = catalog.find((p) => p.id === activeHotspot.productId);

  const {
    register,
    handleSubmit,
    reset,
    formState: { errors },
  } = useForm<NewsletterValues>({
    resolver: zodResolver(newsletterSchema),
  });

  const onSubscribe = (values: NewsletterValues) => {
    setNewsletterSubscribed(values.email);
    reset();
  };

  return (
    <div>
      {/* 1. HERO SECTION */}
      <section className="relative overflow-hidden bg-charcoal text-ivory">
        <div className="relative min-h-[76vh] lg:min-h-[84vh]">
          <img
            src="/images/hero-living.webp"
            alt="Sunlit Japandi luxury living room with oatmeal linen sofa and solid oak coffee table"
            className="absolute inset-0 h-full w-full object-cover object-center opacity-85"
          />
          <div className="absolute inset-0 bg-gradient-to-r from-charcoal/80 via-charcoal/45 to-transparent" />

          <div className="luxury-container relative z-10 flex min-h-[76vh] flex-col justify-center py-20 lg:min-h-[84vh]">
            <motion.div
              initial={{ opacity: 0, y: 22 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.7, ease: 'easeOut' }}
              className="max-w-xl"
            >
              <p className="text-[11px] font-medium uppercase tracking-[0.26em] text-sand">
                CASA LUXE · Elevate Everyday Living
              </p>
              <h1 className="mt-4 font-serif text-4xl font-normal leading-[1.12] tracking-tight text-ivory sm:text-5xl lg:text-6xl">
                Beautiful Spaces. Timeless Living.
              </h1>
              <p className="mt-5 max-w-md text-sm leading-relaxed text-ivory/85 sm:text-base">
                Discover thoughtfully curated furniture and home essentials designed to transform
                everyday spaces into extraordinary experiences.
              </p>
              <div className="mt-8 flex flex-wrap items-center gap-4">
                <Link to="/collections" className="btn-luxury-primary bg-ivory text-charcoal hover:bg-sand">
                  Explore Collection <ArrowRight className="h-4 w-4" />
                </Link>
                <Link
                  to="/rooms"
                  className="btn-luxury-outline border-ivory/75 text-ivory hover:bg-ivory hover:text-charcoal"
                >
                  Shop by Room
                </Link>
              </div>
            </motion.div>
          </div>
        </div>
      </section>

      {/* 2. SHOP BY CATEGORY */}
      <section className="luxury-container py-16 lg:py-24">
        <div className="mb-10 flex flex-col justify-between gap-4 sm:flex-row sm:items-end">
          <div>
            <p className="editorial-kicker">Curated Departments</p>
            <h2 className="mt-2 font-serif text-3xl text-charcoal sm:text-4xl">Shop by Category</h2>
          </div>
          <Link
            to="/shop"
            className="inline-flex items-center gap-1.5 text-xs uppercase tracking-[0.18em] text-charcoal/80 hover:text-olive"
          >
            View All 46 Pieces <ArrowRight className="h-3.5 w-3.5" />
          </Link>
        </div>

        <div className="grid grid-cols-2 gap-4 sm:gap-6 lg:grid-cols-4">
          {HOME_CATEGORIES.map((cat) => (
            <Link
              key={cat.slug}
              to={cat.href}
              className="group block border border-sand/50 bg-white transition-shadow hover:shadow-subtle"
            >
              <SmartImage src={cat.image} alt={cat.title} className="group-hover:scale-105" />
              <div className="p-4">
                <h3 className="font-serif text-base font-medium text-charcoal group-hover:text-olive sm:text-lg">
                  {cat.title}
                </h3>
                <p className="mt-0.5 text-xs text-charcoal/60">{cat.subtitle}</p>
              </div>
            </Link>
          ))}
        </div>
      </section>

      {/* 3. FEATURED PRODUCTS */}
      <section className="border-y border-sand/50 bg-white/60 py-16 lg:py-24">
        <div className="luxury-container">
          <div className="mb-10 flex flex-col justify-between gap-4 sm:flex-row sm:items-end">
            <div>
              <p className="editorial-kicker">Signature Editions</p>
              <h2 className="mt-2 font-serif text-3xl text-charcoal sm:text-4xl">
                Featured Pieces
              </h2>
            </div>
            <Link
              to="/shop"
              className="inline-flex items-center gap-1.5 text-xs uppercase tracking-[0.18em] text-charcoal/80 hover:text-olive"
            >
              Explore Full Catalog <ArrowRight className="h-3.5 w-3.5" />
            </Link>
          </div>
          <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
            {featuredProducts.map((product) => (
              <ProductCard key={product.id} product={product} />
            ))}
          </div>
        </div>
      </section>

      {/* 4. SHOP BY ROOM */}
      <section className="luxury-container py-16 lg:py-24">
        <div className="mb-10 flex flex-col justify-between gap-4 sm:flex-row sm:items-end">
          <div>
            <p className="editorial-kicker">Spatial Curation</p>
            <h2 className="mt-2 font-serif text-3xl text-charcoal sm:text-4xl">Shop by Room</h2>
          </div>
          <Link
            to="/rooms"
            className="inline-flex items-center gap-1.5 text-xs uppercase tracking-[0.18em] text-charcoal/80 hover:text-olive"
          >
            All Room Guides <ArrowRight className="h-3.5 w-3.5" />
          </Link>
        </div>

        <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-3">
          {ROOMS_META.map((room) => (
            <Link
              key={room.slug}
              to={`/rooms/${room.slug}`}
              className="group relative overflow-hidden border border-sand/60 bg-white"
            >
              <SmartImage src={room.image} alt={room.name} className="group-hover:scale-105" />
              <div className="p-5">
                <p className="text-[10px] uppercase tracking-[0.2em] text-walnut">Room Guide</p>
                <h3 className="mt-1 font-serif text-xl text-charcoal group-hover:text-olive">
                  {room.name}
                </h3>
                <p className="mt-1 text-xs leading-relaxed text-charcoal/65">{room.subtitle}</p>
              </div>
            </Link>
          ))}
        </div>
      </section>

      {/* 5. SHOP THE LOOK INTERACTIVE HOTSPOTS */}
      <section className="border-y border-sand/50 bg-sand/20 py-16 lg:py-24">
        <div className="luxury-container">
          <div className="mb-10 flex flex-col justify-between gap-4 sm:flex-row sm:items-end">
            <div>
              <p className="editorial-kicker">Interactive Lookbook</p>
              <h2 className="mt-2 font-serif text-3xl text-charcoal sm:text-4xl">Shop the Look</h2>
              <p className="mt-2 max-w-xl text-sm text-charcoal/70">
                Select any numbered hotspot within the sunlit Japandi living room to inspect materials,
                pricing, and add individual pieces straight to your bag.
              </p>
            </div>
            <Link to="/shop-the-look" className="btn-luxury-outline">
              Explore All 3 Lookbooks
            </Link>
          </div>

          <div className="grid items-center gap-8 lg:grid-cols-12">
            <div className="relative overflow-hidden border border-sand bg-charcoal/5 lg:col-span-8">
              <img
                src={primaryLookbook.image}
                alt={primaryLookbook.title}
                className="aspect-[16/9] w-full object-cover"
              />
              {primaryLookbook.hotspots.map((spot, idx) => {
                const isActive = spot.id === activeHotspot.id;
                return (
                  <button
                    key={spot.id}
                    type="button"
                    onClick={() => setActiveHotspotId(spot.id)}
                    aria-label={`Inspect hotspot ${idx + 1}: ${spot.note ?? 'Product'}`}
                    style={{ left: `${spot.xPercent}%`, top: `${spot.yPercent}%` }}
                    className={cn(
                      'absolute flex h-8 w-8 -translate-x-1/2 -translate-y-1/2 items-center justify-center rounded-full border-2 text-xs font-semibold shadow-md transition-transform hover:scale-110',
                      isActive
                        ? 'scale-110 border-ivory bg-olive text-ivory'
                        : 'border-charcoal bg-ivory/95 text-charcoal',
                    )}
                  >
                    {idx + 1}
                  </button>
                );
              })}
            </div>

            <div className="border border-sand bg-white p-6 lg:col-span-4">
              <p className="editorial-kicker">Selected Piece</p>
              {hotspotProduct ? (
                <div className="mt-4">
                  <SmartImage src={hotspotProduct.images[0]} alt={hotspotProduct.name} />
                  <h3 className="mt-4 font-serif text-xl text-charcoal">{hotspotProduct.name}</h3>
                  <p className="mt-1 text-xs text-charcoal/60">{activeHotspot.note}</p>
                  <p className="mt-2 text-base font-medium text-charcoal">
                    {formatINR(
                      getEffectivePrice(hotspotProduct.price, hotspotProduct.discountedPrice),
                    )}
                  </p>
                  <div className="mt-5 grid grid-cols-2 gap-3">
                    <Link
                      to={`/product/${hotspotProduct.slug}`}
                      className="btn-luxury-outline px-3 text-center"
                    >
                      View Product
                    </Link>
                    <button
                      type="button"
                      onClick={() => {
                        const v = hotspotProduct.variants[0];
                        if (!v) return;
                        addToCart({
                          key: `${hotspotProduct.id}::${v.id}`,
                          productId: hotspotProduct.id,
                          variantId: v.id,
                          sku: v.sku,
                          name: hotspotProduct.name,
                          slug: hotspotProduct.slug,
                          image: hotspotProduct.images[0],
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
              ) : null}
            </div>
          </div>
        </div>
      </section>

      {/* 6. NEW ARRIVALS & BEST SELLERS */}
      <section className="luxury-container py-16 lg:py-24">
        <div className="mb-10 flex flex-col justify-between gap-4 sm:flex-row sm:items-end">
          <div>
            <p className="editorial-kicker">Just Added</p>
            <h2 className="mt-2 font-serif text-3xl text-charcoal sm:text-4xl">New Arrivals</h2>
          </div>
          <Link
            to="/shop?sort=newest"
            className="inline-flex items-center gap-1.5 text-xs uppercase tracking-[0.18em] text-charcoal/80 hover:text-olive"
          >
            Shop Latest Pieces <ArrowRight className="h-3.5 w-3.5" />
          </Link>
        </div>
        <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
          {newArrivals.map((product) => (
            <ProductCard key={product.id} product={product} />
          ))}
        </div>

        <div className="mb-10 mt-20 flex flex-col justify-between gap-4 sm:flex-row sm:items-end">
          <div>
            <p className="editorial-kicker">Demonstration Popularity Ranking</p>
            <h2 className="mt-2 font-serif text-3xl text-charcoal sm:text-4xl">Best Sellers</h2>
          </div>
          <Link
            to="/shop?sort=popular"
            className="inline-flex items-center gap-1.5 text-xs uppercase tracking-[0.18em] text-charcoal/80 hover:text-olive"
          >
            View All Popular <ArrowRight className="h-3.5 w-3.5" />
          </Link>
        </div>
        <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
          {bestSellers.map((product) => (
            <ProductCard key={product.id} product={product} />
          ))}
        </div>
      </section>

      {/* 7. FEATURED COLLECTIONS */}
      <section className="border-y border-sand/50 bg-white/70 py-16 lg:py-24">
        <div className="luxury-container">
          <div className="mb-10 flex flex-col justify-between gap-4 sm:flex-row sm:items-end">
            <div>
              <p className="editorial-kicker">Editorial Worlds</p>
              <h2 className="mt-2 font-serif text-3xl text-charcoal sm:text-4xl">
                Featured Collections
              </h2>
            </div>
            <Link
              to="/collections"
              className="inline-flex items-center gap-1.5 text-xs uppercase tracking-[0.18em] text-charcoal/80 hover:text-olive"
            >
              All 6 Collections <ArrowRight className="h-3.5 w-3.5" />
            </Link>
          </div>
          <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
            {COLLECTIONS_META.map((col) => (
              <Link
                key={col.slug}
                to={`/collections/${col.slug}`}
                className="group border border-sand/60 bg-ivory transition-shadow hover:shadow-subtle"
              >
                <SmartImage src={col.image} alt={col.name} className="group-hover:scale-105" />
                <div className="p-6">
                  <h3 className="font-serif text-xl text-charcoal group-hover:text-olive">
                    {col.name}
                  </h3>
                  <p className="mt-1.5 text-xs leading-relaxed text-charcoal/65">{col.tagline}</p>
                </div>
              </Link>
            ))}
          </div>
        </div>
      </section>

      {/* 8. INTERACTIVE TOOLS CALLOUT BAND */}
      <section className="luxury-container py-16">
        <div className="grid gap-6 md:grid-cols-3">
          <Link
            to="/customize"
            className="group border border-sand bg-white p-7 transition-colors hover:border-olive"
          >
            <Layers className="h-6 w-6 text-olive" aria-hidden="true" />
            <h3 className="mt-4 font-serif text-xl text-charcoal group-hover:text-olive">
              Furniture Customizer
            </h3>
            <p className="mt-2 text-xs leading-relaxed text-charcoal/70">
              Tailor Belgian linen, textured bouclé, smoked walnut finishes, and seating dimensions
              with live SKU and INR pricing.
            </p>
          </Link>
          <Link
            to="/style-finder"
            className="group border border-sand bg-white p-7 transition-colors hover:border-olive"
          >
            <Compass className="h-6 w-6 text-olive" aria-hidden="true" />
            <h3 className="mt-4 font-serif text-xl text-charcoal group-hover:text-olive">
              Interior Style Finder
            </h3>
            <p className="mt-2 text-xs leading-relaxed text-charcoal/70">
              Answer 6 spatial and material questions to receive a rule-based palette and furniture
              curation tailored to your home.
            </p>
          </Link>
          <Link
            to="/bundles"
            className="group border border-sand bg-white p-7 transition-colors hover:border-olive"
          >
            <Sparkles className="h-6 w-6 text-olive" aria-hidden="true" />
            <h3 className="mt-4 font-serif text-xl text-charcoal group-hover:text-olive">
              Coordinated Room Bundles
            </h3>
            <p className="mt-2 text-xs leading-relaxed text-charcoal/70">
              Discover complete living, bedroom, dining, and home office suites with illustrative
              bundle savings up to 15%.
            </p>
          </Link>
        </div>
      </section>

      {/* 9. BRAND STORY */}
      <section className="border-y border-sand/50 bg-charcoal text-ivory">
        <div className="luxury-container grid items-center gap-12 py-16 lg:grid-cols-2 lg:py-24">
          <div className="overflow-hidden border border-ivory/15">
            <img
              src="/images/atelier-craft.webp"
              alt="CASA LUXE woodworking atelier with walnut joinery and Belgian linen swatches"
              className="aspect-[4/3] w-full object-cover"
            />
          </div>
          <div className="max-w-lg">
            <p className="text-[11px] font-medium uppercase tracking-[0.22em] text-sand">
              Our Philosophy
            </p>
            <h2 className="mt-3 font-serif text-3xl font-normal text-ivory sm:text-4xl">
              Crafted for Quiet Longevity
            </h2>
            <p className="mt-5 text-sm leading-relaxed text-ivory/80">
              CASA LUXE unites Scandinavian proportion with Japandi restraint—celebrating honest
              solid oak and smoked walnut joinery, stonewashed Belgian flax, hand-thrown stoneware,
              and natural travertine. Every silhouette is conceived to age gracefully alongside
              daily rituals rather than chase fleeting seasonal trends.
            </p>
            <div className="mt-8 flex flex-wrap gap-4">
              <Link to="/about" className="btn-luxury-primary bg-ivory text-charcoal hover:bg-sand">
                Read Our Story
              </Link>
              <Link
                to="/consultation"
                className="btn-luxury-outline border-ivory/60 text-ivory hover:bg-ivory hover:text-charcoal"
              >
                Book Interior Consultation
              </Link>
            </div>
          </div>
        </div>
      </section>

      {/* 10. INTERIOR INSPIRATION JOURNAL */}
      <section className="luxury-container py-16 lg:py-24">
        <div className="mb-10 flex flex-col justify-between gap-4 sm:flex-row sm:items-end">
          <div>
            <p className="editorial-kicker">The Journal</p>
            <h2 className="mt-2 font-serif text-3xl text-charcoal sm:text-4xl">
              Interior Inspiration
            </h2>
          </div>
          <Link
            to="/journal"
            className="inline-flex items-center gap-1.5 text-xs uppercase tracking-[0.18em] text-charcoal/80 hover:text-olive"
          >
            Read All Articles <ArrowRight className="h-3.5 w-3.5" />
          </Link>
        </div>

        <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-4">
          {BLOG_ARTICLES.map((post) => (
            <Link
              key={post.id}
              to={`/journal/${post.slug}`}
              className="group border border-sand/50 bg-white"
            >
              <SmartImage src={post.coverImage} alt={post.title} className="group-hover:scale-105" />
              <div className="p-5">
                <p className="text-[10px] uppercase tracking-[0.18em] text-walnut">
                  {post.category} · {post.readTime}
                </p>
                <h3 className="mt-2 font-serif text-lg leading-snug text-charcoal group-hover:text-olive">
                  {post.title}
                </h3>
                <p className="mt-2 line-clamp-2 text-xs leading-relaxed text-charcoal/65">
                  {post.excerpt}
                </p>
              </div>
            </Link>
          ))}
        </div>
      </section>

      {/* 11. NEWSLETTER SUBSCRIPTION */}
      <section className="border-t border-sand/60 bg-sand/25 py-16">
        <div className="luxury-container max-w-2xl text-center">
          <p className="editorial-kicker">Private Atelier Notes</p>
          <h2 className="mt-2 font-serif text-3xl text-charcoal">
            Receive Seasonal Lookbooks &amp; Design Essays
          </h2>
          <p className="mt-2 text-xs leading-relaxed text-charcoal/70">
            Demonstration newsletter sign-up—validated locally with no external marketing list
            enrollment.
          </p>

          {newsletterSubscribed ? (
            <div className="mt-6 inline-flex items-center gap-2 border border-olive/40 bg-white px-5 py-3 text-xs text-olive">
              <CheckCircle2 className="h-4 w-4" aria-hidden="true" />
              Thank you — demonstration subscription confirmed for {newsletterSubscribed}.
            </div>
          ) : (
            <form
              onSubmit={handleSubmit(onSubscribe)}
              noValidate
              className="mt-6 flex flex-col gap-3 sm:flex-row"
            >
              <label htmlFor="newsletter-email" className="sr-only">
                Email address
              </label>
              <input
                id="newsletter-email"
                type="email"
                placeholder="Enter your email address"
                {...register('email')}
                className="flex-1 border border-sand bg-white px-4 py-3 text-sm text-charcoal placeholder:text-charcoal/45 focus:border-olive focus:outline-none"
              />
              <button type="submit" className="btn-luxury-primary whitespace-nowrap">
                Subscribe
              </button>
            </form>
          )}
          {errors.email && (
            <p role="alert" className="mt-2 text-xs text-destructive">
              {errors.email.message}
            </p>
          )}
        </div>
      </section>
    </div>
  );
}
