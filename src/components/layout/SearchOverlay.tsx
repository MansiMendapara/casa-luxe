import { useMemo, useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import * as Dialog from '@radix-ui/react-dialog';
import { ArrowRight, Search, X } from 'lucide-react';
import { useCatalog } from '@/hooks/useCatalog';
import { useStore } from '@/store/useStore';
import { formatINR, getEffectivePrice } from '@/utils/format';

export function SearchOverlay() {
  const open = useStore((s) => s.searchOpen);
  const setOpen = useStore((s) => s.setSearchOpen);
  const catalog = useCatalog();
  const navigate = useNavigate();
  const [query, setQuery] = useState('');

  const matches = useMemo(() => {
    const q = query.trim().toLowerCase();
    if (!q) return catalog.slice(0, 6);
    return catalog
      .filter(
        (p) =>
          p.name.toLowerCase().includes(q) ||
          p.category.toLowerCase().includes(q) ||
          p.subcategory.toLowerCase().includes(q) ||
          p.material.toLowerCase().includes(q) ||
          p.roomType.toLowerCase().includes(q) ||
          p.sku.toLowerCase().includes(q),
      )
      .slice(0, 8);
  }, [catalog, query]);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setOpen(false);
    navigate(query.trim() ? `/shop?q=${encodeURIComponent(query.trim())}` : '/shop');
  };

  return (
    <Dialog.Root open={open} onOpenChange={setOpen}>
      <Dialog.Portal>
        <Dialog.Overlay className="fixed inset-0 z-50 bg-charcoal/50 backdrop-blur-[2px]" />
        <Dialog.Content
          aria-describedby={undefined}
          className="fixed inset-x-0 top-0 z-50 border-b border-sand bg-ivory p-6 shadow-luxury focus:outline-none sm:p-10"
        >
          <div className="luxury-container max-w-4xl">
            <div className="mb-6 flex items-center justify-between">
              <Dialog.Title className="editorial-kicker">Search CASA LUXE Catalog</Dialog.Title>
              <Dialog.Close asChild>
                <button
                  type="button"
                  aria-label="Close search"
                  className="rounded-full p-1.5 text-charcoal/70 hover:bg-sand/30 hover:text-charcoal"
                >
                  <X className="h-5 w-5" />
                </button>
              </Dialog.Close>
            </div>

            <form onSubmit={handleSubmit} className="relative flex items-center border-b-2 border-charcoal pb-3">
              <Search className="mr-3 h-5 w-5 text-charcoal/55" aria-hidden="true" />
              <input
                type="search"
                value={query}
                onChange={(e) => setQuery(e.target.value)}
                placeholder="Search sofas, walnut dining tables, travertine, lighting..."
                autoFocus
                className="w-full bg-transparent font-serif text-lg text-charcoal placeholder:text-charcoal/45 focus:outline-none sm:text-2xl"
              />
              <button
                type="submit"
                className="ml-3 inline-flex items-center gap-1.5 whitespace-nowrap text-xs font-medium uppercase tracking-[0.16em] text-olive hover:text-charcoal"
              >
                View Results <ArrowRight className="h-3.5 w-3.5" />
              </button>
            </form>

            <div className="mt-6">
              <p className="mb-3 text-[11px] font-medium uppercase tracking-[0.18em] text-charcoal/55">
                {query.trim() ? `Matching Pieces (${matches.length})` : 'Curated Suggestions'}
              </p>
              {matches.length === 0 ? (
                <p className="py-6 text-sm text-charcoal/65">
                  No pieces matched “{query}”. Try searching for “oak”, “linen”, “walnut”, or “lamp”.
                </p>
              ) : (
                <div className="grid gap-3 sm:grid-cols-2 md:grid-cols-4">
                  {matches.map((product) => (
                    <Link
                      key={product.id}
                      to={`/product/${product.slug}`}
                      onClick={() => setOpen(false)}
                      className="group flex items-center gap-3 border border-sand/50 bg-white p-2.5 transition-colors hover:border-olive"
                    >
                      <img
                        src={product.images[0]}
                        alt={product.name}
                        className="h-14 w-14 shrink-0 object-cover"
                      />
                      <div className="min-w-0">
                        <p className="truncate font-serif text-xs font-medium text-charcoal group-hover:text-olive">
                          {product.name}
                        </p>
                        <p className="text-[10px] text-charcoal/55">{product.subcategory}</p>
                        <p className="mt-0.5 text-xs font-medium text-charcoal">
                          {formatINR(getEffectivePrice(product.price, product.discountedPrice))}
                        </p>
                      </div>
                    </Link>
                  ))}
                </div>
              )}
            </div>
          </div>
        </Dialog.Content>
      </Dialog.Portal>
    </Dialog.Root>
  );
}
