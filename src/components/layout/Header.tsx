import { useState } from 'react';
import { Link, NavLink } from 'react-router-dom';
import {
  ChevronDown,
  GitCompareArrows,
  Heart,
  Menu,
  Search,
  ShoppingBag,
  User,
  X,
} from 'lucide-react';
import * as Dialog from '@radix-ui/react-dialog';
import { useStore } from '@/store/useStore';
import { cn } from '@/lib/cn';
import { ROOMS_META } from '@/data/collections';

const FURNITURE_MENU = [
  {
    heading: 'Seating',
    links: [
      { label: 'Sofas', to: '/shop?category=Furniture&sub=Sofas' },
      { label: 'Sectional Sofas', to: '/shop?category=Furniture&sub=Sectional+Sofas' },
      { label: 'Armchairs', to: '/shop?category=Furniture&sub=Armchairs' },
      { label: 'Accent Chairs', to: '/shop?category=Furniture&sub=Accent+Chairs' },
      { label: 'Dining Chairs', to: '/shop?category=Furniture&sub=Dining+Chairs' },
    ],
  },
  {
    heading: 'Tables & Desks',
    links: [
      { label: 'Coffee Tables', to: '/shop?category=Furniture&sub=Coffee+Tables' },
      { label: 'Side Tables', to: '/shop?category=Furniture&sub=Side+Tables' },
      { label: 'Dining Tables', to: '/shop?category=Furniture&sub=Dining+Tables' },
      { label: 'Console Tables', to: '/shop?category=Furniture&sub=Console+Tables' },
      { label: 'Office Desks', to: '/shop?category=Furniture&sub=Office+Desks' },
    ],
  },
  {
    heading: 'Bedroom & Storage',
    links: [
      { label: 'Beds', to: '/shop?category=Furniture&sub=Beds' },
      { label: 'Bedside Tables', to: '/shop?category=Furniture&sub=Bedside+Tables' },
      { label: 'Wardrobes', to: '/shop?category=Furniture&sub=Wardrobes' },
      { label: 'Bookshelves', to: '/shop?category=Furniture&sub=Bookshelves' },
      { label: 'TV Units', to: '/shop?category=Furniture&sub=TV+Units' },
    ],
  },
  {
    heading: 'Interactive Studio',
    links: [
      { label: 'Customize Furniture', to: '/customize' },
      { label: 'Shop the Look', to: '/shop-the-look' },
      { label: 'Interior Style Finder', to: '/style-finder' },
      { label: 'Room Bundles', to: '/bundles' },
      { label: 'Book Consultation', to: '/consultation' },
    ],
  },
];

export function Header() {
  const [megaMenu, setMegaMenu] = useState<'furniture' | 'rooms' | null>(null);
  const [mobileOpen, setMobileOpen] = useState(false);

  const cartCount = useStore((s) => s.cart.reduce((sum, item) => sum + item.quantity, 0));
  const wishlistCount = useStore((s) => s.wishlist.length);
  const compareCount = useStore((s) => s.compareIds.length);
  const setCartDrawerOpen = useStore((s) => s.setCartDrawerOpen);
  const setSearchOpen = useStore((s) => s.setSearchOpen);

  const navClass = ({ isActive }: { isActive: boolean }) =>
    cn(
      'whitespace-nowrap text-[11px] font-medium uppercase tracking-[0.16em] transition-colors hover:text-olive',
      isActive ? 'text-olive' : 'text-charcoal/85',
    );

  return (
    <header
      className="sticky top-0 z-40 border-b border-sand/60 bg-ivory/95 backdrop-blur-md"
      onMouseLeave={() => setMegaMenu(null)}
    >
      <div className="luxury-container flex h-[72px] items-center justify-between gap-4">
        {/* Mobile Menu Trigger */}
        <div className="flex items-center gap-2 lg:hidden">
          <button
            type="button"
            onClick={() => setMobileOpen(true)}
            aria-label="Open navigation menu"
            className="p-2 text-charcoal hover:text-olive"
          >
            <Menu className="h-5 w-5" />
          </button>
        </div>

        {/* Brand Wordmark */}
        <Link
          to="/"
          className="font-serif text-xl font-medium tracking-[0.22em] text-charcoal sm:text-2xl"
        >
          CASA LUXE
        </Link>

        {/* Desktop Primary Navigation */}
        <nav aria-label="Primary navigation" className="hidden items-center gap-5 xl:gap-7 lg:flex">
          <NavLink to="/" end className={navClass}>
            Home
          </NavLink>

          <div
            className="relative py-6"
            onMouseEnter={() => setMegaMenu('furniture')}
          >
            <Link
              to="/furniture"
              className="inline-flex items-center gap-1 whitespace-nowrap text-[11px] font-medium uppercase tracking-[0.16em] text-charcoal/85 transition-colors hover:text-olive"
            >
              Furniture <ChevronDown className="h-3 w-3" aria-hidden="true" />
            </Link>
          </div>

          <NavLink to="/home-decor" className={navClass}>
            Home Décor
          </NavLink>
          <NavLink to="/lighting" className={navClass}>
            Lighting
          </NavLink>
          <NavLink to="/textiles" className={navClass}>
            Textiles
          </NavLink>

          <div
            className="relative py-6"
            onMouseEnter={() => setMegaMenu('rooms')}
          >
            <Link
              to="/rooms"
              className="inline-flex items-center gap-1 whitespace-nowrap text-[11px] font-medium uppercase tracking-[0.16em] text-charcoal/85 transition-colors hover:text-olive"
            >
              Shop by Room <ChevronDown className="h-3 w-3" aria-hidden="true" />
            </Link>
          </div>

          <NavLink to="/collections" className={navClass}>
            Collections
          </NavLink>
          <NavLink
            to="/shop?sale=true"
            className="whitespace-nowrap text-[11px] font-medium uppercase tracking-[0.16em] text-walnut transition-colors hover:text-olive"
          >
            Sale
          </NavLink>
        </nav>

        {/* Utility Icons */}
        <div className="flex items-center gap-1 sm:gap-2.5">
          <button
            type="button"
            onClick={() => setSearchOpen(true)}
            aria-label="Search catalog"
            className="p-2 text-charcoal/85 transition-colors hover:text-olive"
          >
            <Search className="h-[18px] w-[18px]" />
          </button>

          <Link
            to="/account"
            aria-label="Customer account"
            className="hidden p-2 text-charcoal/85 transition-colors hover:text-olive sm:inline-flex"
          >
            <User className="h-[18px] w-[18px]" />
          </Link>

          <Link
            to="/compare"
            aria-label={`Compare products (${compareCount})`}
            className="relative hidden p-2 text-charcoal/85 transition-colors hover:text-olive sm:inline-flex"
          >
            <GitCompareArrows className="h-[18px] w-[18px]" />
            {compareCount > 0 && (
              <span className="absolute right-0.5 top-0.5 flex h-4 min-w-4 items-center justify-center rounded-full bg-walnut px-1 text-[9px] font-semibold text-ivory">
                {compareCount}
              </span>
            )}
          </Link>

          <Link
            to="/wishlist"
            aria-label={`Wishlist (${wishlistCount})`}
            className="relative p-2 text-charcoal/85 transition-colors hover:text-olive"
          >
            <Heart className="h-[18px] w-[18px]" />
            {wishlistCount > 0 && (
              <span className="absolute right-0.5 top-0.5 flex h-4 min-w-4 items-center justify-center rounded-full bg-olive px-1 text-[9px] font-semibold text-ivory">
                {wishlistCount}
              </span>
            )}
          </Link>

          <button
            type="button"
            onClick={() => setCartDrawerOpen(true)}
            aria-label={`Open shopping bag (${cartCount} items)`}
            className="relative p-2 text-charcoal/85 transition-colors hover:text-olive"
          >
            <ShoppingBag className="h-[18px] w-[18px]" />
            {cartCount > 0 && (
              <span className="absolute right-0.5 top-0.5 flex h-4 min-w-4 items-center justify-center rounded-full bg-charcoal px-1 text-[9px] font-semibold text-ivory">
                {cartCount}
              </span>
            )}
          </button>
        </div>
      </div>

      {/* Desktop Mega Menu */}
      {megaMenu === 'furniture' && (
        <div className="hidden border-t border-sand/60 bg-ivory shadow-luxury lg:block">
          <div className="luxury-container grid grid-cols-5 gap-8 py-8">
            {FURNITURE_MENU.map((group) => (
              <div key={group.heading}>
                <p className="mb-3 text-[11px] font-semibold uppercase tracking-[0.2em] text-walnut">
                  {group.heading}
                </p>
                <ul className="space-y-2">
                  {group.links.map((item) => (
                    <li key={item.label}>
                      <Link
                        to={item.to}
                        onClick={() => setMegaMenu(null)}
                        className="text-xs text-charcoal/80 transition-colors hover:text-olive"
                      >
                        {item.label}
                      </Link>
                    </li>
                  ))}
                </ul>
              </div>
            ))}
            <div className="overflow-hidden border border-sand/70 bg-white p-3">
              <img
                src="/images/sofa-studio.webp"
                alt="Aurelia Linen Sofa featured editorial"
                className="aspect-[4/3] w-full object-cover"
              />
              <p className="mt-3 font-serif text-sm text-charcoal">Aurelia Linen Collection</p>
              <Link
                to="/customize"
                onClick={() => setMegaMenu(null)}
                className="mt-1 inline-block text-[11px] uppercase tracking-[0.16em] text-olive underline underline-offset-4"
              >
                Customize Upholstery
              </Link>
            </div>
          </div>
        </div>
      )}

      {megaMenu === 'rooms' && (
        <div className="hidden border-t border-sand/60 bg-ivory shadow-luxury lg:block">
          <div className="luxury-container grid grid-cols-6 gap-5 py-8">
            {ROOMS_META.map((room) => (
              <Link
                key={room.slug}
                to={`/rooms/${room.slug}`}
                onClick={() => setMegaMenu(null)}
                className="group block"
              >
                <div className="overflow-hidden bg-sand/20">
                  <img
                    src={room.image}
                    alt={room.name}
                    className="aspect-[4/3] w-full object-cover transition-transform duration-500 group-hover:scale-105"
                  />
                </div>
                <p className="mt-2.5 font-serif text-sm text-charcoal group-hover:text-olive">
                  {room.name}
                </p>
                <p className="mt-0.5 line-clamp-1 text-[11px] text-charcoal/60">{room.subtitle}</p>
              </Link>
            ))}
          </div>
        </div>
      )}

      {/* Mobile Navigation Drawer */}
      <Dialog.Root open={mobileOpen} onOpenChange={setMobileOpen}>
        <Dialog.Portal>
          <Dialog.Overlay className="fixed inset-0 z-50 bg-charcoal/45 backdrop-blur-[2px]" />
          <Dialog.Content
            aria-describedby={undefined}
            className="fixed inset-y-0 left-0 z-50 flex w-80 max-w-[86vw] flex-col bg-ivory p-6 shadow-luxury focus:outline-none"
          >
            <div className="mb-6 flex items-center justify-between border-b border-sand/60 pb-4">
              <Dialog.Title className="font-serif text-lg tracking-[0.2em] text-charcoal">
                CASA LUXE
              </Dialog.Title>
              <Dialog.Close asChild>
                <button type="button" aria-label="Close navigation menu" className="p-1 text-charcoal">
                  <X className="h-5 w-5" />
                </button>
              </Dialog.Close>
            </div>

            <nav className="flex-1 space-y-4 overflow-y-auto text-sm">
              {[
                { label: 'Home', to: '/' },
                { label: 'Shop All', to: '/shop' },
                { label: 'Furniture', to: '/furniture' },
                { label: 'Home Décor', to: '/home-decor' },
                { label: 'Lighting', to: '/lighting' },
                { label: 'Textiles', to: '/textiles' },
                { label: 'Shop by Room', to: '/rooms' },
                { label: 'Collections', to: '/collections' },
                { label: 'Shop the Look', to: '/shop-the-look' },
                { label: 'Furniture Customizer', to: '/customize' },
                { label: 'Interior Style Finder', to: '/style-finder' },
                { label: 'Room Bundles', to: '/bundles' },
                { label: 'Interior Consultation', to: '/consultation' },
                { label: 'Journal', to: '/journal' },
                { label: 'Sale', to: '/shop?sale=true' },
              ].map((link) => (
                <Link
                  key={link.to}
                  to={link.to}
                  onClick={() => setMobileOpen(false)}
                  className="block border-b border-sand/30 pb-2.5 text-xs uppercase tracking-[0.16em] text-charcoal/85 hover:text-olive"
                >
                  {link.label}
                </Link>
              ))}
            </nav>

            <div className="mt-6 grid grid-cols-2 gap-3 border-t border-sand/60 pt-4">
              <Link
                to="/account"
                onClick={() => setMobileOpen(false)}
                className="btn-luxury-outline px-3 py-2.5 text-center text-[10px]"
              >
                Account
              </Link>
              <Link
                to="/admin"
                onClick={() => setMobileOpen(false)}
                className="btn-luxury-primary px-3 py-2.5 text-center text-[10px]"
              >
                Admin Demo
              </Link>
            </div>
          </Dialog.Content>
        </Dialog.Portal>
      </Dialog.Root>
    </header>
  );
}
