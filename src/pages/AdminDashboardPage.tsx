import { useMemo, useState } from 'react';
import { Link } from 'react-router-dom';
import {
  Area,
  AreaChart,
  Bar,
  BarChart,
  CartesianGrid,
  ResponsiveContainer,
  Tooltip,
  XAxis,
  YAxis,
} from 'recharts';
import {
  ArrowLeft,
  Download,
  Edit2,
  Layers,
  Megaphone,
  MessageSquare,
  Package,
  Plus,
  ShieldAlert,
  Trash2,
  TrendingUp,
} from 'lucide-react';
import { useCatalog } from '@/hooks/useCatalog';
import { useStore } from '@/store/useStore';
import { formatINR, formatShortDate, getEffectivePrice, slugify } from '@/utils/format';
import { isSupabaseConfigured } from '@/lib/supabase';
import { usePageMeta } from '@/utils/seo';
import type { MainCategory, OrderStatus, Product, RoomType } from '@/types';
import { cn } from '@/lib/cn';

type AdminTab = 'overview' | 'products' | 'orders' | 'marketing' | 'consultations' | 'reports';

const SAMPLE_MONTHLY_TRENDS = [
  { month: 'Jul', revenue: 425000, orders: 6 },
  { month: 'Aug', revenue: 518000, orders: 8 },
  { month: 'Sep', revenue: 482000, orders: 7 },
  { month: 'Oct', revenue: 690000, orders: 11 },
  { month: 'Nov', revenue: 812000, orders: 13 },
  { month: 'Dec', revenue: 945000, orders: 15 },
];

const SAMPLE_CONSULTATIONS = [
  {
    id: 'CON-DEMO-101',
    name: 'Kabir Malhotra (Sample)',
    roomType: 'Living Room',
    style: 'Japandi',
    budget: '₹3,50,000 – ₹7,50,000',
    date: '2026-12-28',
    status: 'Scheduled',
  },
  {
    id: 'CON-DEMO-102',
    name: 'Meera Nair (Sample)',
    roomType: 'Bedroom',
    style: 'Scandinavian',
    budget: '₹1,50,000 – ₹3,50,000',
    date: '2027-01-04',
    status: 'Reviewed',
  },
];

export function AdminDashboardPage() {
  usePageMeta({
    title: 'Admin Demonstration Dashboard',
    description: 'CASA LUXE operational demonstration dashboard.',
    canonicalPath: '/admin',
    noIndex: true,
  });

  const catalog = useCatalog();
  const demoOrders = useStore((s) => s.demoOrders);
  const coupons = useStore((s) => s.coupons);
  const announcementText = useStore((s) => s.announcementText);
  const upsertAdminProduct = useStore((s) => s.upsertAdminProduct);
  const deleteAdminProduct = useStore((s) => s.deleteAdminProduct);
  const updateOrderStatus = useStore((s) => s.updateOrderStatus);
  const addCoupon = useStore((s) => s.addCoupon);
  const toggleCouponActive = useStore((s) => s.toggleCouponActive);
  const setAnnouncementText = useStore((s) => s.setAnnouncementText);

  const [tab, setTab] = useState<AdminTab>('overview');
  const [searchProd, setSearchProd] = useState('');
  const [editingId, setEditingId] = useState<string | null>(null);
  const [reportWindow, setReportWindow] = useState<'30d' | '90d' | 'all'>('all');

  // Product Form State
  const [prodName, setProdName] = useState('');
  const [prodCategory, setProdCategory] = useState<MainCategory>('Furniture');
  const [prodSub, setProdSub] = useState('Sofas');
  const [prodRoom, setProdRoom] = useState<RoomType>('Living Room');
  const [prodPrice, setProdPrice] = useState('45000');
  const [prodStock, setProdStock] = useState('8');
  const [prodMaterial, setProdMaterial] = useState('Solid European Oak & Linen');

  // Marketing Form State
  const [bannerDraft, setBannerDraft] = useState(announcementText);
  const [newCouponCode, setNewCouponCode] = useState('');
  const [newCouponValue, setNewCouponValue] = useState('10');

  const kpis = useMemo(() => {
    const orderRevenue = demoOrders
      .filter((o) => o.status !== 'Cancelled')
      .reduce((sum, o) => sum + o.total, 0);
    const activeOrders = demoOrders.length;
    const avgOrder = activeOrders > 0 ? Math.round(orderRevenue / activeOrders) : 0;
    const lowStock = catalog.filter((p) => p.stock <= 6);
    const bestSellers = [...catalog]
      .sort((a, b) => (b.demoSalesCount ?? 0) - (a.demoSalesCount ?? 0))
      .slice(0, 5);
    return { orderRevenue, activeOrders, avgOrder, lowStock, bestSellers };
  }, [catalog, demoOrders]);

  const categoryBreakdown = useMemo(() => {
    const counts: Record<string, number> = {};
    catalog.forEach((p) => {
      counts[p.category] = (counts[p.category] || 0) + 1;
    });
    return Object.entries(counts).map(([category, count]) => ({ category, count }));
  }, [catalog]);

  const filteredProducts = useMemo(() => {
    const q = searchProd.trim().toLowerCase();
    if (!q) return catalog;
    return catalog.filter(
      (p) =>
        p.name.toLowerCase().includes(q) ||
        p.sku.toLowerCase().includes(q) ||
        p.category.toLowerCase().includes(q),
    );
  }, [catalog, searchProd]);

  const startEditProduct = (p: Product) => {
    setEditingId(p.id);
    setProdName(p.name);
    setProdCategory(p.category);
    setProdSub(p.subcategory);
    setProdRoom(p.roomType);
    setProdPrice(String(p.price));
    setProdStock(String(p.stock));
    setProdMaterial(p.material);
  };

  const resetProductForm = () => {
    setEditingId(null);
    setProdName('');
    setProdPrice('45000');
    setProdStock('8');
  };

  const handleSaveProduct = (e: React.FormEvent) => {
    e.preventDefault();
    if (!prodName.trim()) return;
    const priceNum = Math.max(500, Number(prodPrice) || 10000);
    const stockNum = Math.max(0, Number(prodStock) || 0);

    if (editingId) {
      const existing = catalog.find((p) => p.id === editingId);
      if (!existing) return;
      upsertAdminProduct(
        {
          ...existing,
          name: prodName.trim(),
          category: prodCategory,
          subcategory: prodSub,
          roomType: prodRoom,
          price: priceNum,
          stock: stockNum,
          material: prodMaterial,
        },
        false,
      );
      resetProductForm();
      return;
    }

    const id = `prod-custom-${Date.now()}`;
    const sku = `CLX-ADM-${String(Date.now()).slice(-4)}`;
    upsertAdminProduct(
      {
        id,
        sku,
        name: prodName.trim(),
        slug: slugify(`${prodName}-${Date.now().toString().slice(-3)}`),
        category: prodCategory,
        subcategory: prodSub,
        collection: 'Modern Minimalism',
        roomType: prodRoom,
        interiorStyle: 'Modern',
        description: `${prodName.trim()} added through the CASA LUXE demonstration admin workspace.`,
        price: priceNum,
        material: prodMaterial,
        dimensions: '120 × 60 × 75 cm',
        weight: '24 kg',
        colors: [{ name: 'Warm Ivory', hex: '#F3EFE6' }],
        variants: [
          {
            id: `var-${id}`,
            sku: `${sku}-IVR`,
            colorName: 'Warm Ivory',
            colorHex: '#F3EFE6',
            price: priceNum,
            stock: stockNum,
          },
        ],
        stock: stockNum,
        careInstructions: 'Wipe gently with dry cloth.',
        assemblyInfo: 'Standard hardware included.',
        images: ['/images/coffee-table-studio.webp'],
        relatedIds: ['prod-aurelia-sofa'],
        createdAt: new Date().toISOString().slice(0, 10),
      },
      true,
    );
    resetProductForm();
  };

  const exportCsvReport = () => {
    const headers = ['Order ID', 'Date', 'Customer', 'Status', 'Total INR'];
    const rows = demoOrders.map((o) => [
      o.id,
      o.createdAt.slice(0, 10),
      `"${o.customerName.replace(/"/g, '""')}"`,
      o.status,
      String(o.total),
    ]);
    const csv = [headers.join(','), ...rows.map((r) => r.join(','))].join('\n');
    const blob = new Blob([csv], { type: 'text/csv;charset=utf-8;' });
    const url = URL.createObjectURL(blob);
    const link = document.createElement('a');
    link.href = url;
    link.setAttribute('download', `casa-luxe-demo-report-${reportWindow}.csv`);
    document.body.appendChild(link);
    link.click();
    document.body.removeChild(link);
    URL.revokeObjectURL(url);
  };

  return (
    <div className="min-h-screen bg-slate-50 text-slate-900">
      {/* Top Admin Header */}
      <header className="border-b border-slate-200 bg-white">
        <div className="mx-auto flex max-w-[1400px] flex-wrap items-center justify-between gap-4 px-6 py-4">
          <div className="flex items-center gap-4">
            <Link
              to="/"
              className="inline-flex items-center gap-1.5 text-xs font-medium text-slate-600 hover:text-slate-900"
            >
              <ArrowLeft className="h-4 w-4" /> Storefront
            </Link>
            <span className="h-4 w-px bg-slate-200" />
            <div>
              <h1 className="font-sans text-base font-semibold tracking-tight text-slate-900">
                CASA LUXE Admin Workspace (Demo)
              </h1>
              <p className="text-[11px] text-slate-500">
                Operational preview · Sample analytics &amp; local catalog mutations
              </p>
            </div>
          </div>

          <div className="flex flex-wrap gap-1.5">
            {(
              [
                { id: 'overview', label: 'Overview', icon: TrendingUp },
                { id: 'products', label: 'Products', icon: Layers },
                { id: 'orders', label: 'Orders', icon: Package },
                { id: 'marketing', label: 'Marketing', icon: Megaphone },
                { id: 'consultations', label: 'Consultations', icon: MessageSquare },
                { id: 'reports', label: 'Reports', icon: Download },
              ] as const
            ).map((item) => {
              const Icon = item.icon;
              return (
                <button
                  key={item.id}
                  type="button"
                  onClick={() => setTab(item.id)}
                  className={cn(
                    'inline-flex items-center gap-1.5 rounded-md px-3 py-1.5 text-xs font-medium transition-colors',
                    tab === item.id
                      ? 'bg-slate-900 text-white'
                      : 'text-slate-600 hover:bg-slate-100',
                  )}
                >
                  <Icon className="h-3.5 w-3.5" /> {item.label}
                </button>
              );
            })}
          </div>
        </div>
      </header>

      <main className="mx-auto max-w-[1400px] px-6 py-8">
        {/* Security Notice */}
        <div className="mb-6 flex items-start gap-3 rounded-md border border-amber-200 bg-amber-50 px-4 py-3 text-xs text-amber-950">
          <ShieldAlert className="mt-0.5 h-4 w-4 shrink-0 text-amber-700" />
          <div>
            <strong>Demonstration Notice:</strong> All analytics shown below are sample metrics.
            Frontend-only dashboard routes are never represented as secure authorization—production
            deployments require{' '}
            {isSupabaseConfigured
              ? 'Supabase Auth role checks and PostgreSQL Row-Level Security.'
              : 'server-side role-based access control (see supabase/migrations/001_initial_schema.sql).'}
          </div>
        </div>

        {/* TAB: OVERVIEW */}
        {tab === 'overview' && (
          <div className="space-y-6">
            <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-5">
              {[
                { label: 'Demo Order Revenue', value: formatINR(kpis.orderRevenue) },
                { label: 'Demo Orders', value: String(kpis.activeOrders) },
                { label: 'Catalog Products', value: String(catalog.length) },
                { label: 'Sample Customers', value: '248' },
                { label: 'Avg Order Value (Demo)', value: formatINR(kpis.avgOrder) },
              ].map((stat) => (
                <div key={stat.label} className="rounded-lg border border-slate-200 bg-white p-5">
                  <p className="text-[11px] font-medium uppercase tracking-wider text-slate-500">
                    {stat.label}
                  </p>
                  <p className="mt-2 text-2xl font-semibold text-slate-900">{stat.value}</p>
                </div>
              ))}
            </div>

            <div className="grid gap-6 lg:grid-cols-12">
              <div className="rounded-lg border border-slate-200 bg-white p-6 lg:col-span-7">
                <h2 className="text-sm font-semibold text-slate-900">
                  Sample Monthly Sales Trend (INR)
                </h2>
                <p className="mb-4 text-xs text-slate-500">Illustrative H2 2026 demonstration curve</p>
                <div className="h-64 w-full">
                  <ResponsiveContainer width="100%" height="100%">
                    <AreaChart data={SAMPLE_MONTHLY_TRENDS}>
                      <CartesianGrid strokeDasharray="3 3" stroke="#e2e8f0" />
                      <XAxis dataKey="month" fontSize={12} />
                      <YAxis fontSize={11} />
                      <Tooltip formatter={(val: number) => formatINR(val)} />
                      <Area
                        type="monotone"
                        dataKey="revenue"
                        stroke="#626B50"
                        fill="#D8C8B6"
                        fillOpacity={0.45}
                      />
                    </AreaChart>
                  </ResponsiveContainer>
                </div>
              </div>

              <div className="rounded-lg border border-slate-200 bg-white p-6 lg:col-span-5">
                <h2 className="text-sm font-semibold text-slate-900">Catalog Mix by Category</h2>
                <p className="mb-4 text-xs text-slate-500">Live count across {catalog.length} SKUs</p>
                <div className="h-64 w-full">
                  <ResponsiveContainer width="100%" height="100%">
                    <BarChart data={categoryBreakdown}>
                      <CartesianGrid strokeDasharray="3 3" stroke="#e2e8f0" />
                      <XAxis dataKey="category" fontSize={11} />
                      <YAxis fontSize={11} />
                      <Tooltip />
                      <Bar dataKey="count" fill="#252525" radius={[4, 4, 0, 0]} />
                    </BarChart>
                  </ResponsiveContainer>
                </div>
              </div>
            </div>

            <div className="grid gap-6 lg:grid-cols-2">
              <div className="rounded-lg border border-slate-200 bg-white p-6">
                <h2 className="mb-3 text-sm font-semibold text-slate-900">
                  Low-Stock Alert (≤ 6 Demo Units)
                </h2>
                <ul className="divide-y divide-slate-100 text-xs">
                  {kpis.lowStock.slice(0, 6).map((p) => (
                    <li key={p.id} className="flex items-center justify-between py-2.5">
                      <span>
                        <strong>{p.name}</strong> <span className="text-slate-400">({p.sku})</span>
                      </span>
                      <span className="rounded bg-rose-50 px-2 py-0.5 font-medium text-rose-700">
                        {p.stock} left
                      </span>
                    </li>
                  ))}
                </ul>
              </div>

              <div className="rounded-lg border border-slate-200 bg-white p-6">
                <h2 className="mb-3 text-sm font-semibold text-slate-900">
                  Top Popularity Products (Demo)
                </h2>
                <ul className="divide-y divide-slate-100 text-xs">
                  {kpis.bestSellers.map((p) => (
                    <li key={p.id} className="flex items-center justify-between py-2.5">
                      <span>{p.name}</span>
                      <span className="font-medium text-slate-700">
                        {p.demoSalesCount ?? 0} demo units
                      </span>
                    </li>
                  ))}
                </ul>
              </div>
            </div>
          </div>
        )}

        {/* TAB: PRODUCTS */}
        {tab === 'products' && (
          <div className="grid gap-6 lg:grid-cols-12">
            <form
              onSubmit={handleSaveProduct}
              className="space-y-4 rounded-lg border border-slate-200 bg-white p-6 lg:col-span-4"
            >
              <h2 className="text-sm font-semibold text-slate-900">
                {editingId ? 'Edit Demonstration Product' : 'Add Demonstration Product'}
              </h2>

              <div>
                <label htmlFor="adm-pname" className="mb-1 block text-xs font-medium">
                  Product Name
                </label>
                <input
                  id="adm-pname"
                  type="text"
                  required
                  value={prodName}
                  onChange={(e) => setProdName(e.target.value)}
                  placeholder="e.g. Bergen Oak Bench"
                  className="w-full rounded border border-slate-300 px-3 py-2 text-xs"
                />
              </div>

              <div className="grid grid-cols-2 gap-3">
                <div>
                  <label htmlFor="adm-pcat" className="mb-1 block text-xs font-medium">
                    Category
                  </label>
                  <select
                    id="adm-pcat"
                    value={prodCategory}
                    onChange={(e) => setProdCategory(e.target.value as MainCategory)}
                    className="w-full rounded border border-slate-300 px-2.5 py-2 text-xs"
                  >
                    <option value="Furniture">Furniture</option>
                    <option value="Home Décor">Home Décor</option>
                    <option value="Lighting">Lighting</option>
                    <option value="Textiles">Textiles</option>
                  </select>
                </div>
                <div>
                  <label htmlFor="adm-proom" className="mb-1 block text-xs font-medium">
                    Room
                  </label>
                  <select
                    id="adm-proom"
                    value={prodRoom}
                    onChange={(e) => setProdRoom(e.target.value as RoomType)}
                    className="w-full rounded border border-slate-300 px-2.5 py-2 text-xs"
                  >
                    <option value="Living Room">Living Room</option>
                    <option value="Bedroom">Bedroom</option>
                    <option value="Dining Room">Dining Room</option>
                    <option value="Home Office">Home Office</option>
                    <option value="Outdoor Spaces">Outdoor Spaces</option>
                    <option value="Entryway">Entryway</option>
                  </select>
                </div>
              </div>

              <div className="grid grid-cols-2 gap-3">
                <div>
                  <label htmlFor="adm-pprice" className="mb-1 block text-xs font-medium">
                    Price (INR)
                  </label>
                  <input
                    id="adm-pprice"
                    type="number"
                    min={500}
                    value={prodPrice}
                    onChange={(e) => setProdPrice(e.target.value)}
                    className="w-full rounded border border-slate-300 px-3 py-2 text-xs"
                  />
                </div>
                <div>
                  <label htmlFor="adm-pstock" className="mb-1 block text-xs font-medium">
                    Stock
                  </label>
                  <input
                    id="adm-pstock"
                    type="number"
                    min={0}
                    value={prodStock}
                    onChange={(e) => setProdStock(e.target.value)}
                    className="w-full rounded border border-slate-300 px-3 py-2 text-xs"
                  />
                </div>
              </div>

              <div>
                <label htmlFor="adm-pmat" className="mb-1 block text-xs font-medium">
                  Material
                </label>
                <input
                  id="adm-pmat"
                  type="text"
                  value={prodMaterial}
                  onChange={(e) => setProdMaterial(e.target.value)}
                  className="w-full rounded border border-slate-300 px-3 py-2 text-xs"
                />
              </div>

              <div className="flex gap-2">
                <button
                  type="submit"
                  className="inline-flex flex-1 items-center justify-center gap-1.5 rounded bg-slate-900 px-4 py-2 text-xs font-medium text-white hover:bg-slate-800"
                >
                  <Plus className="h-3.5 w-3.5" /> {editingId ? 'Save Changes' : 'Add Product'}
                </button>
                {editingId && (
                  <button
                    type="button"
                    onClick={resetProductForm}
                    className="rounded border border-slate-300 px-3 py-2 text-xs"
                  >
                    Cancel
                  </button>
                )}
              </div>
            </form>

            <div className="rounded-lg border border-slate-200 bg-white p-6 lg:col-span-8">
              <div className="mb-4 flex flex-wrap items-center justify-between gap-3">
                <h2 className="text-sm font-semibold text-slate-900">
                  Catalog Inventory ({filteredProducts.length})
                </h2>
                <input
                  type="search"
                  value={searchProd}
                  onChange={(e) => setSearchProd(e.target.value)}
                  placeholder="Search SKU or product name..."
                  className="w-64 rounded border border-slate-300 px-3 py-1.5 text-xs"
                />
              </div>

              <div className="max-h-[520px] overflow-auto">
                <table className="w-full border-collapse text-left text-xs">
                  <thead className="sticky top-0 bg-slate-50 text-slate-500">
                    <tr>
                      <th className="p-2.5">Product</th>
                      <th className="p-2.5">Category</th>
                      <th className="p-2.5">Price</th>
                      <th className="p-2.5">Stock</th>
                      <th className="p-2.5 text-right">Actions</th>
                    </tr>
                  </thead>
                  <tbody className="divide-y divide-slate-100">
                    {filteredProducts.map((p) => (
                      <tr key={p.id}>
                        <td className="p-2.5 font-medium text-slate-900">
                          {p.name}
                          <span className="block text-[10px] font-normal text-slate-400">
                            {p.sku}
                          </span>
                        </td>
                        <td className="p-2.5 text-slate-600">{p.category}</td>
                        <td className="p-2.5">
                          {formatINR(getEffectivePrice(p.price, p.discountedPrice))}
                        </td>
                        <td className="p-2.5">{p.stock}</td>
                        <td className="p-2.5 text-right">
                          <button
                            type="button"
                            onClick={() => startEditProduct(p)}
                            aria-label={`Edit ${p.name}`}
                            className="mr-2 text-slate-500 hover:text-slate-900"
                          >
                            <Edit2 className="inline h-3.5 w-3.5" />
                          </button>
                          <button
                            type="button"
                            onClick={() => deleteAdminProduct(p.id)}
                            aria-label={`Delete ${p.name}`}
                            className="text-slate-400 hover:text-rose-600"
                          >
                            <Trash2 className="inline h-3.5 w-3.5" />
                          </button>
                        </td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            </div>
          </div>
        )}

        {/* TAB: ORDERS */}
        {tab === 'orders' && (
          <div className="rounded-lg border border-slate-200 bg-white p-6">
            <h2 className="mb-4 text-sm font-semibold text-slate-900">
              Demonstration Order Management ({demoOrders.length})
            </h2>
            <div className="overflow-x-auto">
              <table className="w-full border-collapse text-left text-xs">
                <thead className="bg-slate-50 text-slate-500">
                  <tr>
                    <th className="p-3">Order ID</th>
                    <th className="p-3">Date</th>
                    <th className="p-3">Customer</th>
                    <th className="p-3">Total</th>
                    <th className="p-3">Status</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-slate-100">
                  {demoOrders.map((order) => (
                    <tr key={order.id}>
                      <td className="p-3 font-medium">{order.id}</td>
                      <td className="p-3 text-slate-500">{formatShortDate(order.createdAt)}</td>
                      <td className="p-3">{order.customerName}</td>
                      <td className="p-3 font-medium">{formatINR(order.total)}</td>
                      <td className="p-3">
                        <select
                          aria-label={`Update status for ${order.id}`}
                          value={order.status}
                          onChange={(e) =>
                            updateOrderStatus(order.id, e.target.value as OrderStatus)
                          }
                          className="rounded border border-slate-300 bg-white px-2.5 py-1 text-xs"
                        >
                          {(['Placed', 'Confirmed', 'In Transit', 'Delivered', 'Cancelled'] as OrderStatus[]).map(
                            (st) => (
                              <option key={st} value={st}>
                                {st}
                              </option>
                            ),
                          )}
                        </select>
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </div>
        )}

        {/* TAB: MARKETING */}
        {tab === 'marketing' && (
          <div className="grid gap-6 lg:grid-cols-2">
            <div className="rounded-lg border border-slate-200 bg-white p-6">
              <h2 className="text-sm font-semibold text-slate-900">
                Storefront Announcement Banner
              </h2>
              <p className="mt-1 text-xs text-slate-500">
                Updates the live announcement bar across the luxury storefront.
              </p>
              <textarea
                rows={3}
                value={bannerDraft}
                onChange={(e) => setBannerDraft(e.target.value)}
                className="mt-3 w-full rounded border border-slate-300 p-3 text-xs"
              />
              <button
                type="button"
                onClick={() => setAnnouncementText(bannerDraft)}
                className="mt-3 rounded bg-slate-900 px-4 py-2 text-xs font-medium text-white"
              >
                Update Storefront Banner
              </button>
            </div>

            <div className="rounded-lg border border-slate-200 bg-white p-6">
              <h2 className="text-sm font-semibold text-slate-900">Demonstration Coupons</h2>
              <div className="mt-3 flex gap-2">
                <input
                  type="text"
                  value={newCouponCode}
                  onChange={(e) => setNewCouponCode(e.target.value)}
                  placeholder="Code (e.g. FESTIVE15)"
                  className="flex-1 rounded border border-slate-300 px-3 py-1.5 text-xs uppercase"
                />
                <input
                  type="number"
                  value={newCouponValue}
                  onChange={(e) => setNewCouponValue(e.target.value)}
                  className="w-20 rounded border border-slate-300 px-2.5 py-1.5 text-xs"
                />
                <button
                  type="button"
                  onClick={() => {
                    if (!newCouponCode.trim()) return;
                    addCoupon({
                      code: newCouponCode.trim().toUpperCase(),
                      description: `${newCouponValue}% off demonstration orders`,
                      type: 'percentage',
                      value: Number(newCouponValue) || 10,
                      minSubtotal: 10000,
                      active: true,
                    });
                    setNewCouponCode('');
                  }}
                  className="rounded bg-slate-900 px-3 py-1.5 text-xs font-medium text-white"
                >
                  Add %
                </button>
              </div>
              <ul className="mt-4 divide-y divide-slate-100 text-xs">
                {coupons.map((c) => (
                  <li key={c.code} className="flex items-center justify-between py-2.5">
                    <div>
                      <strong>{c.code}</strong>
                      <span className="ml-2 text-slate-500">{c.description}</span>
                    </div>
                    <button
                      type="button"
                      onClick={() => toggleCouponActive(c.code)}
                      className={`rounded px-2.5 py-1 text-[11px] font-medium ${
                        c.active ? 'bg-emerald-50 text-emerald-700' : 'bg-slate-100 text-slate-500'
                      }`}
                    >
                      {c.active ? 'Active' : 'Paused'}
                    </button>
                  </li>
                ))}
              </ul>
            </div>
          </div>
        )}

        {/* TAB: CONSULTATIONS */}
        {tab === 'consultations' && (
          <div className="rounded-lg border border-slate-200 bg-white p-6">
            <h2 className="mb-4 text-sm font-semibold text-slate-900">
              Sample Consultation Queue
            </h2>
            <div className="overflow-x-auto">
              <table className="w-full border-collapse text-left text-xs">
                <thead className="bg-slate-50 text-slate-500">
                  <tr>
                    <th className="p-3">Reference</th>
                    <th className="p-3">Client</th>
                    <th className="p-3">Room &amp; Style</th>
                    <th className="p-3">Budget</th>
                    <th className="p-3">Requested Date</th>
                    <th className="p-3">Status</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-slate-100">
                  {SAMPLE_CONSULTATIONS.map((c) => (
                    <tr key={c.id}>
                      <td className="p-3 font-medium">{c.id}</td>
                      <td className="p-3">{c.name}</td>
                      <td className="p-3">
                        {c.roomType} · {c.style}
                      </td>
                      <td className="p-3">{c.budget}</td>
                      <td className="p-3">{c.date}</td>
                      <td className="p-3">
                        <span className="rounded bg-slate-100 px-2 py-0.5 font-medium">
                          {c.status}
                        </span>
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </div>
        )}

        {/* TAB: REPORTS */}
        {tab === 'reports' && (
          <div className="rounded-lg border border-slate-200 bg-white p-6">
            <div className="mb-6 flex flex-wrap items-center justify-between gap-4">
              <div>
                <h2 className="text-sm font-semibold text-slate-900">
                  Demonstration Revenue &amp; Inventory Export
                </h2>
                <p className="text-xs text-slate-500">
                  Filter window and export demonstration order ledger as CSV.
                </p>
              </div>
              <div className="flex items-center gap-3">
                <select
                  aria-label="Report window"
                  value={reportWindow}
                  onChange={(e) => setReportWindow(e.target.value as '30d' | '90d' | 'all')}
                  className="rounded border border-slate-300 px-3 py-1.5 text-xs"
                >
                  <option value="30d">Last 30 Days (Demo)</option>
                  <option value="90d">Last 90 Days (Demo)</option>
                  <option value="all">All Recorded Demo Orders</option>
                </select>
                <button
                  type="button"
                  onClick={exportCsvReport}
                  className="inline-flex items-center gap-1.5 rounded bg-slate-900 px-4 py-2 text-xs font-medium text-white"
                >
                  <Download className="h-3.5 w-3.5" /> Export CSV
                </button>
              </div>
            </div>

            <div className="grid gap-4 sm:grid-cols-3">
              <div className="rounded border border-slate-200 p-4">
                <p className="text-xs text-slate-500">Total Inventory Valuation (Demo)</p>
                <p className="mt-1 text-xl font-semibold">
                  {formatINR(
                    catalog.reduce(
                      (sum, p) => sum + getEffectivePrice(p.price, p.discountedPrice) * p.stock,
                      0,
                    ),
                  )}
                </p>
              </div>
              <div className="rounded border border-slate-200 p-4">
                <p className="text-xs text-slate-500">Recorded Demo Orders</p>
                <p className="mt-1 text-xl font-semibold">{demoOrders.length}</p>
              </div>
              <div className="rounded border border-slate-200 p-4">
                <p className="text-xs text-slate-500">Active SKUs</p>
                <p className="mt-1 text-xl font-semibold">{catalog.length}</p>
              </div>
            </div>
          </div>
        )}
      </main>
    </div>
  );
}
