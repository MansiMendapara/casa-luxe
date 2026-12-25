import { lazy, Suspense, useEffect } from 'react';
import { BrowserRouter, Route, Routes, useLocation } from 'react-router-dom';
import { MotionConfig } from 'framer-motion';
import { StorefrontLayout } from '@/layouts/StorefrontLayout';
import { HomePage } from '@/pages/HomePage';

const ShopPage = lazy(() => import('@/pages/ShopPage').then((m) => ({ default: m.ShopPage })));
const ProductDetailsPage = lazy(() =>
  import('@/pages/ProductDetailsPage').then((m) => ({ default: m.ProductDetailsPage })),
);
const CollectionsPage = lazy(() =>
  import('@/pages/CollectionsPage').then((m) => ({ default: m.CollectionsPage })),
);
const CollectionDetailsPage = lazy(() =>
  import('@/pages/CollectionsPage').then((m) => ({ default: m.CollectionDetailsPage })),
);
const RoomsPage = lazy(() => import('@/pages/RoomsPage').then((m) => ({ default: m.RoomsPage })));
const RoomDetailsPage = lazy(() =>
  import('@/pages/RoomsPage').then((m) => ({ default: m.RoomDetailsPage })),
);
const ShopTheLookPage = lazy(() =>
  import('@/pages/ShopTheLookPage').then((m) => ({ default: m.ShopTheLookPage })),
);
const CustomizerPage = lazy(() =>
  import('@/pages/CustomizerPage').then((m) => ({ default: m.CustomizerPage })),
);
const StyleFinderPage = lazy(() =>
  import('@/pages/StyleFinderPage').then((m) => ({ default: m.StyleFinderPage })),
);
const ComparePage = lazy(() =>
  import('@/pages/ComparePage').then((m) => ({ default: m.ComparePage })),
);
const BundlesPage = lazy(() =>
  import('@/pages/BundlesPage').then((m) => ({ default: m.BundlesPage })),
);
const WishlistPage = lazy(() =>
  import('@/pages/WishlistPage').then((m) => ({ default: m.WishlistPage })),
);
const CartPage = lazy(() => import('@/pages/CartPage').then((m) => ({ default: m.CartPage })));
const CheckoutPage = lazy(() =>
  import('@/pages/CheckoutPage').then((m) => ({ default: m.CheckoutPage })),
);
const OrderConfirmationPage = lazy(() =>
  import('@/pages/OrderConfirmationPage').then((m) => ({ default: m.OrderConfirmationPage })),
);
const LoginPage = lazy(() => import('@/pages/AuthPages').then((m) => ({ default: m.LoginPage })));
const RegisterPage = lazy(() =>
  import('@/pages/AuthPages').then((m) => ({ default: m.RegisterPage })),
);
const AccountPage = lazy(() =>
  import('@/pages/AccountPage').then((m) => ({ default: m.AccountPage })),
);
const OrderTrackingPage = lazy(() =>
  import('@/pages/OrderTrackingPage').then((m) => ({ default: m.OrderTrackingPage })),
);
const ConsultationPage = lazy(() =>
  import('@/pages/ConsultationPage').then((m) => ({ default: m.ConsultationPage })),
);
const AdminDashboardPage = lazy(() =>
  import('@/pages/AdminDashboardPage').then((m) => ({ default: m.AdminDashboardPage })),
);
const AboutPage = lazy(() =>
  import('@/pages/EditorialPages').then((m) => ({ default: m.AboutPage })),
);
const ContactPage = lazy(() =>
  import('@/pages/EditorialPages').then((m) => ({ default: m.ContactPage })),
);
const BlogListPage = lazy(() =>
  import('@/pages/EditorialPages').then((m) => ({ default: m.BlogListPage })),
);
const BlogDetailsPage = lazy(() =>
  import('@/pages/EditorialPages').then((m) => ({ default: m.BlogDetailsPage })),
);
const FaqsPage = lazy(() =>
  import('@/pages/EditorialPages').then((m) => ({ default: m.FaqsPage })),
);
const ShippingPolicyPage = lazy(() =>
  import('@/pages/EditorialPages').then((m) => ({ default: m.ShippingPolicyPage })),
);
const ReturnPolicyPage = lazy(() =>
  import('@/pages/EditorialPages').then((m) => ({ default: m.ReturnPolicyPage })),
);
const PrivacyPolicyPage = lazy(() =>
  import('@/pages/EditorialPages').then((m) => ({ default: m.PrivacyPolicyPage })),
);
const TermsPage = lazy(() =>
  import('@/pages/EditorialPages').then((m) => ({ default: m.TermsPage })),
);
const NotFoundPage = lazy(() =>
  import('@/pages/EditorialPages').then((m) => ({ default: m.NotFoundPage })),
);

function ScrollToTop() {
  const { pathname } = useLocation();
  useEffect(() => {
    window.scrollTo({ top: 0 });
  }, [pathname]);
  return null;
}

function PageLoader() {
  return (
    <div className="luxury-container py-24 text-center">
      <div className="mx-auto h-8 w-8 animate-spin rounded-full border-2 border-sand border-t-olive" />
      <p className="mt-4 text-xs uppercase tracking-[0.2em] text-charcoal/55">Loading CASA LUXE</p>
    </div>
  );
}

export function AppRoutes() {
  return (
    <Suspense fallback={<PageLoader />}>
      <Routes>
        <Route path="/admin" element={<AdminDashboardPage />} />

        <Route element={<StorefrontLayout />}>
          <Route index element={<HomePage />} />
          <Route path="/shop" element={<ShopPage />} />
          <Route
            path="/furniture"
            element={
              <ShopPage
                presetCategory="Furniture"
                pageTitle="Furniture"
                pageDescription="Architectural sofas, solid European oak tables, walnut beds, and modular storage crafted for timeless spaces."
              />
            }
          />
          <Route
            path="/home-decor"
            element={
              <ShopPage
                presetCategory="Home Décor"
                pageTitle="Home Décor"
                pageDescription="Hand-thrown ceramic vases, arched brass mirrors, lime plaster art, and honed travertine accents."
              />
            }
          />
          <Route
            path="/lighting"
            element={
              <ShopPage
                presetCategory="Lighting"
                pageTitle="Lighting"
                pageDescription="Warm 2700K architectural lighting in brushed brass, pleated Belgian linen, stoneware, and matte terracotta."
              />
            }
          />
          <Route
            path="/textiles"
            element={
              <ShopPage
                presetCategory="Textiles"
                pageTitle="Rugs & Textiles"
                pageDescription="Hand-knotted New Zealand wool rugs, stonewashed Belgian flax bedding, sheer drapery, and merino throws."
              />
            }
          />
          <Route path="/category/:slug" element={<ShopPage />} />
          <Route path="/collections" element={<CollectionsPage />} />
          <Route path="/collections/:slug" element={<CollectionDetailsPage />} />
          <Route path="/product/:slug" element={<ProductDetailsPage />} />
          <Route path="/rooms" element={<RoomsPage />} />
          <Route path="/rooms/:slug" element={<RoomDetailsPage />} />
          <Route path="/shop-the-look" element={<ShopTheLookPage />} />
          <Route path="/customize" element={<CustomizerPage />} />
          <Route path="/style-finder" element={<StyleFinderPage />} />
          <Route path="/compare" element={<ComparePage />} />
          <Route path="/bundles" element={<BundlesPage />} />
          <Route path="/wishlist" element={<WishlistPage />} />
          <Route path="/cart" element={<CartPage />} />
          <Route path="/checkout" element={<CheckoutPage />} />
          <Route path="/order-confirmation/:orderId" element={<OrderConfirmationPage />} />
          <Route path="/login" element={<LoginPage />} />
          <Route path="/register" element={<RegisterPage />} />
          <Route path="/account" element={<AccountPage />} />
          <Route path="/order-tracking" element={<OrderTrackingPage />} />
          <Route path="/consultation" element={<ConsultationPage />} />
          <Route path="/about" element={<AboutPage />} />
          <Route path="/contact" element={<ContactPage />} />
          <Route path="/journal" element={<BlogListPage />} />
          <Route path="/journal/:slug" element={<BlogDetailsPage />} />
          <Route path="/faqs" element={<FaqsPage />} />
          <Route path="/shipping-policy" element={<ShippingPolicyPage />} />
          <Route path="/return-policy" element={<ReturnPolicyPage />} />
          <Route path="/privacy-policy" element={<PrivacyPolicyPage />} />
          <Route path="/terms" element={<TermsPage />} />
          <Route path="*" element={<NotFoundPage />} />
        </Route>
      </Routes>
    </Suspense>
  );
}

export default function App() {
  return (
    <MotionConfig reducedMotion="user">
      <BrowserRouter>
        <ScrollToTop />
        <AppRoutes />
      </BrowserRouter>
    </MotionConfig>
  );
}
