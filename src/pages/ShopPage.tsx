import { useMemo, useState } from 'react';
import { useSearchParams } from 'react-router-dom';
import * as Dialog from '@radix-ui/react-dialog';
import { Filter, Search, SlidersHorizontal, X } from 'lucide-react';
import { useCatalog } from '@/hooks/useCatalog';
import { ProductCard } from '@/components/products/ProductCard';
import { Breadcrumbs } from '@/components/common/Breadcrumbs';
import { usePageMeta } from '@/utils/seo';
import { getEffectivePrice } from '@/utils/format';
import type { InteriorStyle, MainCategory, RoomType } from '@/types';

interface ShopPageProps {
  presetCategory?: MainCategory;
  pageTitle?: string;
  pageDescription?: string;
}

const CATEGORIES: MainCategory[] = ['Furniture', 'Home Décor', 'Lighting', 'Textiles'];
const ROOMS: RoomType[] = [
  'Living Room',
  'Bedroom',
  'Dining Room',
  'Home Office',
  'Outdoor Spaces',
  'Entryway',
];
const STYLES: InteriorStyle[] = [
  'Modern',
  'Minimalist',
  'Scandinavian',
  'Japandi',
  'Contemporary',
  'Classic',
  'Bohemian',
];
const MATERIALS = ['Linen', 'Oak', 'Walnut', 'Travertine', 'Bouclé', 'Ceramic', 'Brass', 'Wool'];

export function ShopPage({
  presetCategory,
  pageTitle,
  pageDescription,
}: ShopPageProps) {
  const catalog = useCatalog();
  const [searchParams, setSearchParams] = useSearchParams();
  const [mobileFiltersOpen, setMobileFiltersOpen] = useState(false);

  const query = searchParams.get('q') ?? '';
  const selectedCategory = presetCategory ?? (searchParams.get('category') as MainCategory | null);
  const selectedSub = searchParams.get('sub') ?? '';
  const selectedRoom = searchParams.get('room') as RoomType | null;
  const selectedStyle = searchParams.get('style') as InteriorStyle | null;
  const selectedMaterial = searchParams.get('material') ?? '';
  const selectedColor = searchParams.get('color') ?? '';
  const saleOnly = searchParams.get('sale') === 'true';
  const inStockOnly = searchParams.get('inStock') === 'true';
  const maxPrice = Number(searchParams.get('maxPrice') ?? 250000);
  const sort = searchParams.get('sort') ?? 'featured';
  const page = Math.max(1, Number(searchParams.get('page') ?? 1));
  const pageSize = 12;

  const title = pageTitle ?? (selectedCategory ? selectedCategory : saleOnly ? 'Seasonal Sale' : 'All Products');
  const description =
    pageDescription ??
    'Explore curated Scandinavian and Japandi furniture, lighting, textiles, and sculptural home accents.';

  usePageMeta({
    title,
    description,
    canonicalPath: presetCategory ? `/${presetCategory.toLowerCase().replace(/\s+/g, '-')}` : '/shop',
  });

  const updateParam = (key: string, value: string | null) => {
    const next = new URLSearchParams(searchParams);
    if (!value) {
      next.delete(key);
    } else {
      next.set(key, value);
    }
    next.delete('page');
    setSearchParams(next);
  };

  const clearAll = () => {
    setSearchParams(new URLSearchParams());
  };

  const allColors = useMemo(() => {
    const map = new Set<string>();
    catalog.forEach((p) => p.colors.forEach((c) => map.add(c.name)));
    return Array.from(map).slice(0, 14);
  }, [catalog]);

  const filtered = useMemo(() => {
    const q = query.trim().toLowerCase();
    const list = catalog.filter((p) => {
      if (selectedCategory && p.category !== selectedCategory) return false;
      if (selectedSub && p.subcategory.toLowerCase() !== selectedSub.toLowerCase()) return false;
      if (selectedRoom && p.roomType !== selectedRoom) return false;
      if (selectedStyle && p.interiorStyle !== selectedStyle) return false;
      if (selectedMaterial && !p.material.toLowerCase().includes(selectedMaterial.toLowerCase())) {
        return false;
      }
      if (
        selectedColor &&
        !p.colors.some((c) => c.name.toLowerCase().includes(selectedColor.toLowerCase()))
      ) {
        return false;
      }
      if (saleOnly && (!p.discountedPrice || p.discountedPrice >= p.price)) return false;
      if (inStockOnly && p.stock <= 0) return false;

      const price = getEffectivePrice(p.price, p.discountedPrice);
      if (price > maxPrice) return false;

      if (q) {
        const hay = `${p.name} ${p.category} ${p.subcategory} ${p.material} ${p.roomType} ${p.collection} ${p.sku}`.toLowerCase();
        if (!hay.includes(q)) return false;
      }
      return true;
    });

    return [...list].sort((a, b) => {
      if (sort === 'price-asc') {
        return (
          getEffectivePrice(a.price, a.discountedPrice) -
          getEffectivePrice(b.price, b.discountedPrice)
        );
      }
      if (sort === 'price-desc') {
        return (
          getEffectivePrice(b.price, b.discountedPrice) -
          getEffectivePrice(a.price, a.discountedPrice)
        );
      }
      if (sort === 'newest') {
        return new Date(b.createdAt).getTime() - new Date(a.createdAt).getTime();
      }
      if (sort === 'name-asc') {
        return a.name.localeCompare(b.name);
      }
      if (sort === 'popular') {
        return (b.demoSalesCount ?? 0) - (a.demoSalesCount ?? 0);
      }
      return Number(Boolean(b.isFeatured)) - Number(Boolean(a.isFeatured));
    });
  }, [
    catalog,
    query,
    selectedCategory,
    selectedSub,
    selectedRoom,
    selectedStyle,
    selectedMaterial,
    selectedColor,
    saleOnly,
    inStockOnly,
    maxPrice,
    sort,
  ]);

  const totalPages = Math.max(1, Math.ceil(filtered.length / pageSize));
  const paginated = filtered.slice(0, page * pageSize);

  const FilterControls = (
    <div className="space-y-6 text-xs">
      {/* Search inside listing */}
      <div>
        <label htmlFor="shop-filter-search" className="mb-2 block font-semibold uppercase tracking-[0.16em] text-charcoal/70">
          Search
        </label>
        <div className="relative">
          <Search className="pointer-events-none absolute left-3 top-1/2 h-3.5 w-3.5 -translate-y-1/2 text-charcoal/45" />
          <input
            id="shop-filter-search"
            type="search"
            value={query}
            onChange={(e) => updateParam('q', e.target.value || null)}
            placeholder="Keyword or SKU..."
            className="w-full border border-sand bg-white py-2 pl-9 pr-3 text-xs focus:border-olive focus:outline-none"
          />
        </div>
      </div>

      {/* Category */}
      {!presetCategory && (
        <div>
          <p className="mb-2 font-semibold uppercase tracking-[0.16em] text-charcoal/70">Category</p>
          <div className="space-y-1.5">
            {CATEGORIES.map((cat) => (
              <button
                key={cat}
                type="button"
                onClick={() => updateParam('category', selectedCategory === cat ? null : cat)}
                className={`block w-full py-1 text-left transition-colors ${
                  selectedCategory === cat ? 'font-semibold text-olive' : 'text-charcoal/75 hover:text-charcoal'
                }`}
              >
                {cat}
              </button>
            ))}
          </div>
        </div>
      )}

      {/* Room */}
      <div>
        <p className="mb-2 font-semibold uppercase tracking-[0.16em] text-charcoal/70">Room</p>
        <div className="space-y-1.5">
          {ROOMS.map((room) => (
            <button
              key={room}
              type="button"
              onClick={() => updateParam('room', selectedRoom === room ? null : room)}
              className={`block w-full py-1 text-left transition-colors ${
                selectedRoom === room ? 'font-semibold text-olive' : 'text-charcoal/75 hover:text-charcoal'
              }`}
            >
              {room}
            </button>
          ))}
        </div>
      </div>

      {/* Style */}
      <div>
        <p className="mb-2 font-semibold uppercase tracking-[0.16em] text-charcoal/70">
          Interior Style
        </p>
        <div className="flex flex-wrap gap-1.5">
          {STYLES.map((style) => (
            <button
              key={style}
              type="button"
              onClick={() => updateParam('style', selectedStyle === style ? null : style)}
              className={`border px-2.5 py-1 text-[11px] transition-colors ${
                selectedStyle === style
                  ? 'border-charcoal bg-charcoal text-ivory'
                  : 'border-sand bg-white text-charcoal/80 hover:border-charcoal'
              }`}
            >
              {style}
            </button>
          ))}
        </div>
      </div>

      {/* Material */}
      <div>
        <p className="mb-2 font-semibold uppercase tracking-[0.16em] text-charcoal/70">Material</p>
        <div className="flex flex-wrap gap-1.5">
          {MATERIALS.map((mat) => (
            <button
              key={mat}
              type="button"
              onClick={() => updateParam('material', selectedMaterial === mat ? null : mat)}
              className={`border px-2.5 py-1 text-[11px] transition-colors ${
                selectedMaterial === mat
                  ? 'border-olive bg-olive text-ivory'
                  : 'border-sand bg-white text-charcoal/80 hover:border-charcoal'
              }`}
            >
              {mat}
            </button>
          ))}
        </div>
      </div>

      {/* Color */}
      <div>
        <label htmlFor="color-select" className="mb-2 block font-semibold uppercase tracking-[0.16em] text-charcoal/70">
          Color Palette
        </label>
        <select
          id="color-select"
          value={selectedColor}
          onChange={(e) => updateParam('color', e.target.value || null)}
          className="w-full border border-sand bg-white px-3 py-2 text-xs focus:border-olive focus:outline-none"
        >
          <option value="">All Finishes &amp; Colors</option>
          {allColors.map((color) => (
            <option key={color} value={color}>
              {color}
            </option>
          ))}
        </select>
      </div>

      {/* Max Price */}
      <div>
        <div className="mb-2 flex items-center justify-between">
          <label htmlFor="max-price-range" className="font-semibold uppercase tracking-[0.16em] text-charcoal/70">
            Max Price
          </label>
          <span className="font-medium text-charcoal">₹{maxPrice.toLocaleString('en-IN')}</span>
        </div>
        <input
          id="max-price-range"
          type="range"
          min={5000}
          max={250000}
          step={5000}
          value={maxPrice}
          onChange={(e) => updateParam('maxPrice', e.target.value)}
          className="w-full accent-olive"
        />
      </div>

      {/* Availability & Offers */}
      <div className="space-y-2 border-t border-sand/60 pt-4">
        <label className="flex cursor-pointer items-center gap-2 text-charcoal/80">
          <input
            type="checkbox"
            checked={inStockOnly}
            onChange={(e) => updateParam('inStock', e.target.checked ? 'true' : null)}
            className="accent-olive"
          />
          In stock only
        </label>
        <label className="flex cursor-pointer items-center gap-2 text-charcoal/80">
          <input
            type="checkbox"
            checked={saleOnly}
            onChange={(e) => updateParam('sale', e.target.checked ? 'true' : null)}
            className="accent-olive"
          />
          On seasonal offer
        </label>
      </div>

      <button type="button" onClick={clearAll} className="btn-luxury-outline w-full py-2.5">
        Clear All Filters
      </button>
    </div>
  );

  return (
    <div className="luxury-container py-10 lg:py-14">
      <Breadcrumbs items={[{ label: title }]} />

      <div className="mb-8 border-b border-sand/70 pb-8">
        <p className="editorial-kicker">CASA LUXE Catalog</p>
        <h1 className="mt-2 font-serif text-3xl text-charcoal sm:text-4xl">
          {selectedSub ? `${title} — ${selectedSub}` : title}
        </h1>
        <p className="mt-2 max-w-2xl text-sm leading-relaxed text-charcoal/70">{description}</p>
      </div>

      <div className="mb-6 flex flex-wrap items-center justify-between gap-4">
        <div className="flex items-center gap-3">
          <button
            type="button"
            onClick={() => setMobileFiltersOpen(true)}
            className="inline-flex items-center gap-2 border border-charcoal/30 bg-white px-4 py-2 text-xs uppercase tracking-[0.15em] lg:hidden"
          >
            <SlidersHorizontal className="h-3.5 w-3.5" /> Filters
          </button>
          <p className="text-xs text-charcoal/65">
            Showing <strong>{paginated.length}</strong> of <strong>{filtered.length}</strong>{' '}
            curated pieces
          </p>
        </div>

        <div className="flex items-center gap-2">
          <label htmlFor="sort-select" className="text-xs uppercase tracking-[0.14em] text-charcoal/60">
            Sort by
          </label>
          <select
            id="sort-select"
            value={sort}
            onChange={(e) => updateParam('sort', e.target.value)}
            className="border border-sand bg-white px-3 py-2 text-xs text-charcoal focus:border-olive focus:outline-none"
          >
            <option value="featured">Featured Curation</option>
            <option value="newest">Newest Arrivals</option>
            <option value="popular">Popularity (Demo)</option>
            <option value="price-asc">Price: Low to High</option>
            <option value="price-desc">Price: High to Low</option>
            <option value="name-asc">Name: A to Z</option>
          </select>
        </div>
      </div>

      <div className="grid gap-10 lg:grid-cols-12">
        {/* Desktop Sidebar */}
        <aside className="hidden lg:col-span-3 lg:block">{FilterControls}</aside>

        {/* Product Grid */}
        <div className="lg:col-span-9">
          {filtered.length === 0 ? (
            <div className="border border-sand bg-white p-12 text-center">
              <Filter className="mx-auto mb-3 h-8 w-8 text-charcoal/35" aria-hidden="true" />
              <h2 className="font-serif text-2xl text-charcoal">No matching pieces found</h2>
              <p className="mx-auto mt-2 max-w-md text-xs leading-relaxed text-charcoal/65">
                Adjust your selected material, price ceiling, or room filter to explore the rest
                of the CASA LUXE demonstration catalog.
              </p>
              <button type="button" onClick={clearAll} className="btn-luxury-primary mt-6">
                Reset All Filters
              </button>
            </div>
          ) : (
            <>
              <div className="grid gap-6 sm:grid-cols-2 xl:grid-cols-3">
                {paginated.map((product) => (
                  <ProductCard key={product.id} product={product} />
                ))}
              </div>

              {page < totalPages && (
                <div className="mt-10 text-center">
                  <button
                    type="button"
                    onClick={() => updateParam('page', String(page + 1))}
                    className="btn-luxury-outline"
                  >
                    Load More Pieces ({filtered.length - paginated.length} remaining)
                  </button>
                </div>
              )}
            </>
          )}
        </div>
      </div>

      {/* Mobile Filters Drawer */}
      <Dialog.Root open={mobileFiltersOpen} onOpenChange={setMobileFiltersOpen}>
        <Dialog.Portal>
          <Dialog.Overlay className="fixed inset-0 z-50 bg-charcoal/45" />
          <Dialog.Content
            aria-describedby={undefined}
            className="fixed inset-y-0 left-0 z-50 w-80 max-w-[88vw] overflow-y-auto bg-ivory p-6 shadow-luxury"
          >
            <div className="mb-6 flex items-center justify-between border-b border-sand pb-4">
              <Dialog.Title className="font-serif text-lg">Filter Catalog</Dialog.Title>
              <Dialog.Close asChild>
                <button type="button" aria-label="Close filters">
                  <X className="h-5 w-5" />
                </button>
              </Dialog.Close>
            </div>
            {FilterControls}
          </Dialog.Content>
        </Dialog.Portal>
      </Dialog.Root>
    </div>
  );
}
