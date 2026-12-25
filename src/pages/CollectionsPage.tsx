import { Link, useParams } from 'react-router-dom';
import { COLLECTIONS_META } from '@/data/collections';
import { useCatalog } from '@/hooks/useCatalog';
import { Breadcrumbs } from '@/components/common/Breadcrumbs';
import { SmartImage } from '@/components/common/SmartImage';
import { ProductCard } from '@/components/products/ProductCard';
import { usePageMeta } from '@/utils/seo';

export function CollectionsPage() {
  usePageMeta({
    title: 'Editorial Collections',
    description: 'Explore CASA LUXE signature furniture and décor collections.',
    canonicalPath: '/collections',
  });

  return (
    <div className="luxury-container py-10 lg:py-14">
      <Breadcrumbs items={[{ label: 'Collections' }]} />
      <div className="mb-10 max-w-2xl">
        <p className="editorial-kicker">Curated Worlds</p>
        <h1 className="mt-2 font-serif text-3xl text-charcoal sm:text-4xl">
          Editorial Collections
        </h1>
        <p className="mt-3 text-sm leading-relaxed text-charcoal/70">
          Six cohesive design worlds uniting European oak, smoked walnut, Belgian linen, and raw
          travertine across every room of the home.
        </p>
      </div>

      <div className="grid gap-8 md:grid-cols-2 lg:grid-cols-3">
        {COLLECTIONS_META.map((col) => (
          <Link
            key={col.slug}
            to={`/collections/${col.slug}`}
            className="group border border-sand bg-white transition-shadow hover:shadow-subtle"
          >
            <SmartImage src={col.image} alt={col.name} className="group-hover:scale-105" />
            <div className="p-6">
              <div className="mb-3 flex gap-1.5">
                {col.palette.map((hex) => (
                  <span
                    key={hex}
                    className="h-3.5 w-3.5 rounded-full border border-charcoal/15"
                    style={{ backgroundColor: hex }}
                  />
                ))}
              </div>
              <h2 className="font-serif text-2xl text-charcoal group-hover:text-olive">
                {col.name}
              </h2>
              <p className="mt-1 text-xs font-medium text-walnut">{col.tagline}</p>
              <p className="mt-2 text-xs leading-relaxed text-charcoal/70">{col.description}</p>
            </div>
          </Link>
        ))}
      </div>
    </div>
  );
}

export function CollectionDetailsPage() {
  const { slug } = useParams();
  const catalog = useCatalog();
  const meta = COLLECTIONS_META.find((c) => c.slug === slug);

  usePageMeta({
    title: meta ? meta.name : 'Collection',
    description: meta?.description ?? 'CASA LUXE curated collection.',
    canonicalPath: `/collections/${slug ?? ''}`,
  });

  if (!meta) {
    return (
      <div className="luxury-container py-20 text-center">
        <h1 className="font-serif text-3xl">Collection Not Found</h1>
        <Link to="/collections" className="btn-luxury-primary mt-6">
          View All Collections
        </Link>
      </div>
    );
  }

  const products = catalog.filter((p) => p.collection === meta.name);

  return (
    <div className="luxury-container py-10 lg:py-14">
      <Breadcrumbs items={[{ label: 'Collections', href: '/collections' }, { label: meta.name }]} />

      <div className="mb-12 grid items-center gap-8 border border-sand bg-white p-6 lg:grid-cols-12 lg:p-10">
        <div className="lg:col-span-6">
          <SmartImage src={meta.image} alt={meta.name} />
        </div>
        <div className="lg:col-span-6">
          <p className="editorial-kicker">Signature Collection</p>
          <h1 className="mt-2 font-serif text-3xl text-charcoal sm:text-4xl">{meta.name}</h1>
          <p className="mt-2 text-sm font-medium text-walnut">{meta.tagline}</p>
          <p className="mt-4 text-sm leading-relaxed text-charcoal/75">{meta.description}</p>
          <div className="mt-5 flex items-center gap-2">
            <span className="text-xs uppercase tracking-wider text-charcoal/60">Palette:</span>
            {meta.palette.map((hex) => (
              <span
                key={hex}
                className="h-5 w-5 rounded-full border border-charcoal/20"
                style={{ backgroundColor: hex }}
              />
            ))}
          </div>
        </div>
      </div>

      <h2 className="mb-6 font-serif text-2xl text-charcoal">
        Pieces in {meta.name} ({products.length})
      </h2>
      <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
        {products.map((product) => (
          <ProductCard key={product.id} product={product} />
        ))}
      </div>
    </div>
  );
}
