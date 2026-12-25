import { useMemo, useState } from 'react';
import { Link, useParams } from 'react-router-dom';
import { Sparkles } from 'lucide-react';
import { ROOMS_META } from '@/data/collections';
import { useCatalog } from '@/hooks/useCatalog';
import { Breadcrumbs } from '@/components/common/Breadcrumbs';
import { SmartImage } from '@/components/common/SmartImage';
import { ProductCard } from '@/components/products/ProductCard';
import { getEffectivePrice } from '@/utils/format';
import { usePageMeta } from '@/utils/seo';

export function RoomsPage() {
  usePageMeta({
    title: 'Shop by Room',
    description: 'Explore room-by-room furniture and décor curation for every space in your home.',
    canonicalPath: '/rooms',
  });

  return (
    <div className="luxury-container py-10 lg:py-14">
      <Breadcrumbs items={[{ label: 'Shop by Room' }]} />
      <div className="mb-10 max-w-2xl">
        <p className="editorial-kicker">Spatial Planning</p>
        <h1 className="mt-2 font-serif text-3xl text-charcoal sm:text-4xl">Shop by Room</h1>
        <p className="mt-3 text-sm leading-relaxed text-charcoal/70">
          Discover furniture, lighting, and textiles proportioned specifically for each room—from
          gathering spaces to calm private retreats.
        </p>
      </div>

      <div className="grid gap-8 md:grid-cols-2 lg:grid-cols-3">
        {ROOMS_META.map((room) => (
          <Link
            key={room.slug}
            to={`/rooms/${room.slug}`}
            className="group border border-sand bg-white transition-shadow hover:shadow-subtle"
          >
            <SmartImage src={room.image} alt={room.name} className="group-hover:scale-105" />
            <div className="p-6">
              <p className="text-[10px] uppercase tracking-[0.18em] text-walnut">Room Curation</p>
              <h2 className="mt-1 font-serif text-2xl text-charcoal group-hover:text-olive">
                {room.name}
              </h2>
              <p className="mt-2 text-xs leading-relaxed text-charcoal/70">{room.description}</p>
            </div>
          </Link>
        ))}
      </div>
    </div>
  );
}

export function RoomDetailsPage() {
  const { slug } = useParams();
  const catalog = useCatalog();
  const room = ROOMS_META.find((r) => r.slug === slug);
  const [maxBudget, setMaxBudget] = useState<number>(250000);
  const [subFilter, setSubFilter] = useState<string>('All');

  usePageMeta({
    title: room ? `${room.name} Furniture & Décor` : 'Room Guide',
    description: room?.description ?? 'Room-based furniture shopping at CASA LUXE.',
    canonicalPath: `/rooms/${slug ?? ''}`,
  });

  const roomProducts = useMemo(() => {
    if (!room) return [];
    return catalog.filter((p) => {
      if (p.roomType !== room.name) return false;
      if (subFilter !== 'All' && p.subcategory !== subFilter) return false;
      return getEffectivePrice(p.price, p.discountedPrice) <= maxBudget;
    });
  }, [catalog, room, maxBudget, subFilter]);

  if (!room) {
    return (
      <div className="luxury-container py-20 text-center">
        <h1 className="font-serif text-3xl">Room Not Found</h1>
        <Link to="/rooms" className="btn-luxury-primary mt-6">
          Explore All Rooms
        </Link>
      </div>
    );
  }

  return (
    <div>
      {/* Hero */}
      <section className="relative bg-charcoal text-ivory">
        <img
          src={room.image}
          alt={room.name}
          className="h-[46vh] min-h-[340px] w-full object-cover opacity-55"
        />
        <div className="absolute inset-0 bg-gradient-to-t from-charcoal/85 via-charcoal/35 to-transparent" />
        <div className="luxury-container absolute inset-x-0 bottom-0 pb-10">
          <p className="text-[11px] uppercase tracking-[0.22em] text-sand">Room Curation</p>
          <h1 className="mt-2 font-serif text-4xl text-ivory sm:text-5xl">{room.name}</h1>
          <p className="mt-2 max-w-2xl text-sm text-ivory/85">{room.description}</p>
        </div>
      </section>

      <div className="luxury-container py-10 lg:py-14">
        <Breadcrumbs items={[{ label: 'Shop by Room', href: '/rooms' }, { label: room.name }]} />

        {/* Architect Style Tip */}
        <div className="mb-10 flex flex-col justify-between gap-4 border border-sand bg-white p-6 md:flex-row md:items-center">
          <div className="flex items-start gap-3">
            <Sparkles className="mt-0.5 h-5 w-5 shrink-0 text-olive" aria-hidden="true" />
            <div>
              <p className="editorial-kicker">Stylist Note</p>
              <p className="mt-1 text-sm text-charcoal/80">{room.styleTip}</p>
            </div>
          </div>
          <Link to="/consultation" className="btn-luxury-outline whitespace-nowrap">
            Book Room Consultation
          </Link>
        </div>

        {/* Budget & Category Filter Bar */}
        <div className="mb-8 flex flex-wrap items-center justify-between gap-4 border-b border-sand/60 pb-5">
          <div className="flex flex-wrap gap-2">
            {['All', ...room.recommendedCategories].map((cat) => (
              <button
                key={cat}
                type="button"
                onClick={() => setSubFilter(cat)}
                className={`border px-3 py-1.5 text-xs transition-colors ${
                  subFilter === cat
                    ? 'border-charcoal bg-charcoal text-ivory'
                    : 'border-sand bg-white text-charcoal hover:border-charcoal'
                }`}
              >
                {cat}
              </button>
            ))}
          </div>

          <div className="flex items-center gap-3 text-xs">
            <label htmlFor="room-budget" className="uppercase tracking-wider text-charcoal/65">
              Budget Ceiling:
            </label>
            <select
              id="room-budget"
              value={maxBudget}
              onChange={(e) => setMaxBudget(Number(e.target.value))}
              className="border border-sand bg-white px-3 py-2 text-xs focus:border-olive focus:outline-none"
            >
              <option value={250000}>All Budgets</option>
              <option value={25000}>Under ₹25,000</option>
              <option value={60000}>Under ₹60,000</option>
              <option value={120000}>Under ₹1,20,000</option>
            </select>
          </div>
        </div>

        {roomProducts.length === 0 ? (
          <div className="border border-sand bg-white p-10 text-center">
            <p className="font-serif text-xl text-charcoal">No pieces match this budget filter</p>
            <button
              type="button"
              onClick={() => {
                setMaxBudget(250000);
                setSubFilter('All');
              }}
              className="btn-luxury-primary mt-4"
            >
              Show All {room.name} Pieces
            </button>
          </div>
        ) : (
          <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
            {roomProducts.map((p) => (
              <ProductCard key={p.id} product={p} />
            ))}
          </div>
        )}
      </div>
    </div>
  );
}
