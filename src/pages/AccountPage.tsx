import { useState } from 'react';
import { Link } from 'react-router-dom';
import * as Tabs from '@radix-ui/react-tabs';
import { LogOut, MapPin, Package, Plus, Trash2, User } from 'lucide-react';
import { useStore } from '@/store/useStore';
import { useCatalog } from '@/hooks/useCatalog';
import { Breadcrumbs } from '@/components/common/Breadcrumbs';
import { DemoNoticeBanner } from '@/components/common/DemoNoticeBanner';
import { ProductCard } from '@/components/products/ProductCard';
import { formatINR, formatShortDate } from '@/utils/format';
import { usePageMeta } from '@/utils/seo';

export function AccountPage() {
  usePageMeta({
    title: 'Customer Account Dashboard',
    description: 'Manage your CASA LUXE demonstration orders, saved addresses, and wishlist.',
    canonicalPath: '/account',
    noIndex: true,
  });

  const demoUser = useStore((s) => s.demoUser);
  const signInDemo = useStore((s) => s.signInDemo);
  const signOutDemo = useStore((s) => s.signOutDemo);
  const demoOrders = useStore((s) => s.demoOrders);
  const demoAddresses = useStore((s) => s.demoAddresses);
  const addDemoAddress = useStore((s) => s.addDemoAddress);
  const removeDemoAddress = useStore((s) => s.removeDemoAddress);
  const wishlist = useStore((s) => s.wishlist);
  const recentlyViewedIds = useStore((s) => s.recentlyViewedIds);
  const catalog = useCatalog();

  const [newCity, setNewCity] = useState('');
  const [newLine1, setNewLine1] = useState('');
  const [newPin, setNewPin] = useState('');

  if (!demoUser?.signedIn) {
    return (
      <div className="luxury-container max-w-xl py-16 text-center">
        <User className="mx-auto mb-3 h-10 w-10 text-charcoal/40" aria-hidden="true" />
        <h1 className="font-serif text-3xl text-charcoal">Client Account Dashboard</h1>
        <p className="mt-2 text-sm text-charcoal/70">
          Sign in to the demonstration client workspace to explore order history, tracking, saved
          addresses, and curated wishlists.
        </p>
        <div className="mt-6 flex flex-wrap justify-center gap-3">
          <button
            type="button"
            onClick={() =>
              signInDemo({
                name: 'Aarav Mehta (Demo)',
                email: 'demo.customer@casaluxe.example',
                role: 'customer',
              })
            }
            className="btn-luxury-primary"
          >
            Instant Demo Client Sign In
          </button>
          <Link to="/login" className="btn-luxury-outline">
            Sign In Page
          </Link>
        </div>
      </div>
    );
  }

  const wishlistProducts = catalog.filter((p) => wishlist.includes(p.id));
  const recentProducts = catalog.filter((p) => recentlyViewedIds.includes(p.id));

  const handleAddSampleAddress = (e: React.FormEvent) => {
    e.preventDefault();
    if (!newLine1.trim() || !newCity.trim() || !/^\d{6}$/.test(newPin.trim())) return;
    addDemoAddress({
      label: 'Saved Demo Address',
      fullName: demoUser.name,
      phone: '+91 98000 00000',
      line1: newLine1.trim(),
      city: newCity.trim(),
      state: 'India',
      pincode: newPin.trim(),
    });
    setNewLine1('');
    setNewCity('');
    setNewPin('');
  };

  return (
    <div className="luxury-container py-10 lg:py-14">
      <Breadcrumbs items={[{ label: 'Customer Account' }]} />

      <div className="mb-8 flex flex-wrap items-center justify-between gap-4 border-b border-sand/60 pb-6">
        <div>
          <p className="editorial-kicker">Client Workspace (Demo)</p>
          <h1 className="mt-1 font-serif text-3xl text-charcoal">{demoUser.name}</h1>
          <p className="text-xs text-charcoal/65">{demoUser.email}</p>
        </div>
        <div className="flex gap-3">
          <Link to="/admin" className="btn-luxury-outline px-4 py-2">
            Admin Demo View
          </Link>
          <button type="button" onClick={signOutDemo} className="btn-luxury-outline px-4 py-2">
            <LogOut className="h-3.5 w-3.5" /> Sign Out
          </button>
        </div>
      </div>

      <DemoNoticeBanner
        className="mb-8"
        message="This is a demonstration client account. Addresses, orders, and consultations shown here use sample data."
      />

      <Tabs.Root defaultValue="orders">
        <Tabs.List className="mb-8 flex flex-wrap gap-2 border-b border-sand pb-3">
          {[
            { value: 'orders', label: `Orders (${demoOrders.length})` },
            { value: 'addresses', label: `Addresses (${demoAddresses.length})` },
            { value: 'wishlist', label: `Wishlist (${wishlistProducts.length})` },
            { value: 'recent', label: `Recently Viewed (${recentProducts.length})` },
            { value: 'consultations', label: 'Consultations (Sample)' },
          ].map((tab) => (
            <Tabs.Trigger
              key={tab.value}
              value={tab.value}
              className="border border-transparent px-4 py-2 text-xs uppercase tracking-[0.14em] text-charcoal/70 data-[state=active]:border-charcoal data-[state=active]:bg-charcoal data-[state=active]:text-ivory"
            >
              {tab.label}
            </Tabs.Trigger>
          ))}
        </Tabs.List>

        <Tabs.Content value="orders" className="space-y-4">
          {demoOrders.map((order) => (
            <div key={order.id} className="border border-sand bg-white p-6">
              <div className="flex flex-wrap items-center justify-between gap-3 border-b border-sand/50 pb-4">
                <div>
                  <p className="font-serif text-lg text-charcoal">Order {order.id}</p>
                  <p className="text-xs text-charcoal/60">
                    Placed {formatShortDate(order.createdAt)} · {order.items.length} item(s)
                  </p>
                </div>
                <div className="flex items-center gap-3">
                  <span className="bg-olive/10 px-3 py-1 text-xs font-medium text-olive">
                    {order.status}
                  </span>
                  <span className="text-sm font-medium">{formatINR(order.total)}</span>
                  <Link
                    to={`/order-tracking?id=${order.id}`}
                    className="btn-luxury-outline px-3 py-1.5 text-[10px]"
                  >
                    <Package className="h-3.5 w-3.5" /> Track
                  </Link>
                </div>
              </div>
              <div className="mt-4 flex flex-wrap gap-4">
                {order.items.map((item) => (
                  <div key={item.key} className="flex items-center gap-3 text-xs">
                    <img src={item.image} alt={item.name} className="h-12 w-12 object-cover" />
                    <div>
                      <p className="font-medium">{item.name}</p>
                      <p className="text-charcoal/60">Qty {item.quantity}</p>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          ))}
        </Tabs.Content>

        <Tabs.Content value="addresses" className="space-y-6">
          <div className="grid gap-4 md:grid-cols-2">
            {demoAddresses.map((addr) => (
              <div key={addr.id} className="flex justify-between border border-sand bg-white p-5">
                <div className="text-xs leading-relaxed">
                  <p className="flex items-center gap-1.5 font-semibold uppercase tracking-wider text-olive">
                    <MapPin className="h-3.5 w-3.5" /> {addr.label}
                  </p>
                  <p className="mt-2 font-medium text-charcoal">{addr.fullName}</p>
                  <p className="text-charcoal/75">{addr.line1}</p>
                  <p className="text-charcoal/75">
                    {addr.city}, {addr.state} — {addr.pincode}
                  </p>
                </div>
                <button
                  type="button"
                  onClick={() => removeDemoAddress(addr.id)}
                  aria-label={`Delete ${addr.label}`}
                  className="self-start text-charcoal/45 hover:text-destructive"
                >
                  <Trash2 className="h-4 w-4" />
                </button>
              </div>
            ))}
          </div>

          <form onSubmit={handleAddSampleAddress} className="border border-sand bg-white p-5">
            <h2 className="font-serif text-lg text-charcoal">Add Sample Address</h2>
            <div className="mt-3 grid gap-3 sm:grid-cols-3">
              <input
                type="text"
                placeholder="Street line (sample)"
                value={newLine1}
                onChange={(e) => setNewLine1(e.target.value)}
                className="border border-sand px-3 py-2 text-xs"
              />
              <input
                type="text"
                placeholder="City"
                value={newCity}
                onChange={(e) => setNewCity(e.target.value)}
                className="border border-sand px-3 py-2 text-xs"
              />
              <input
                type="text"
                maxLength={6}
                placeholder="6-digit PIN"
                value={newPin}
                onChange={(e) => setNewPin(e.target.value)}
                className="border border-sand px-3 py-2 text-xs"
              />
            </div>
            <button type="submit" className="btn-luxury-outline mt-3 px-4 py-2 text-[11px]">
              <Plus className="h-3.5 w-3.5" /> Add Demo Address
            </button>
          </form>
        </Tabs.Content>

        <Tabs.Content value="wishlist">
          <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
            {wishlistProducts.map((p) => (
              <ProductCard key={p.id} product={p} />
            ))}
          </div>
        </Tabs.Content>

        <Tabs.Content value="recent">
          {recentProducts.length === 0 ? (
            <p className="text-sm text-charcoal/65">
              Browse product pages to populate your recently viewed pieces.
            </p>
          ) : (
            <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
              {recentProducts.map((p) => (
                <ProductCard key={p.id} product={p} />
              ))}
            </div>
          )}
        </Tabs.Content>

        <Tabs.Content value="consultations">
          <div className="border border-sand bg-white p-6 text-xs">
            <p className="font-semibold uppercase tracking-wider text-walnut">
              Sample Consultation Entry
            </p>
            <p className="mt-2 text-sm font-medium text-charcoal">
              Living Room Japandi Refresh — Scheduled (Demo)
            </p>
            <p className="mt-1 text-charcoal/70">
              Preferred Style: Japandi · Budget Range: ₹1,50,000 – ₹3,50,000
            </p>
            <Link to="/consultation" className="btn-luxury-outline mt-4 inline-flex px-4 py-2">
              Request New Consultation
            </Link>
          </div>
        </Tabs.Content>
      </Tabs.Root>
    </div>
  );
}
