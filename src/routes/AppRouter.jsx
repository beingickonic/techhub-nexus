import { lazy, Suspense } from 'react';
import { BrowserRouter, Routes, Route } from 'react-router-dom';
import { Loader2 } from 'lucide-react';

import MainLayout from '@/layouts/MainLayout';
import AuthLayout from '@/layouts/AuthLayout';
import DashboardLayout from '@/layouts/DashboardLayout';
import AdminLayout from '@/layouts/AdminLayout';
import ProtectedRoute from '@/routes/ProtectedRoute';
import AdminRoute from '@/routes/AdminRoute';

/* ─── Lazy-loaded Pages ──────────────────────────────────────────────────── */

// Public pages
const LandingPage = lazy(() => import('@/pages/public/LandingPage'));
const ProductsPage = lazy(() => import('@/pages/shop/ProductsPage'));
const ProductDetailsPage = lazy(() => import('@/pages/shop/ProductDetailsPage'));
const CartPage = lazy(() => import('@/pages/shop/CartPage'));
const AboutPage = lazy(() => import('@/pages/public/AboutPage'));
const HelpPage = lazy(() => import('@/pages/public/HelpPage'));
const ContactPage = lazy(() => import('@/pages/public/ContactPage'));

// Auth pages
const LoginPage = lazy(() => import('@/pages/auth/LoginPage'));
const RegisterPage = lazy(() => import('@/pages/auth/RegisterPage'));
const ForgotPasswordPage = lazy(() => import('@/pages/auth/ForgotPasswordPage'));

// User dashboard pages
const UserDashboard = lazy(() => import('@/pages/dashboard/UserDashboard'));
const UserOrders = lazy(() => import('@/pages/dashboard/UserOrders'));
const UserProfile = lazy(() => import('@/pages/dashboard/UserProfile'));
const SavedProducts = lazy(() => import('@/pages/dashboard/SavedProducts'));

// Checkout
const CheckoutPage = lazy(() => import('@/pages/shop/CheckoutPage'));

// Admin pages
const AdminDashboard = lazy(() => import('@/pages/admin/AdminDashboard'));
const ManageProducts = lazy(() => import('@/pages/admin/ManageProducts'));
const ManageOrders = lazy(() => import('@/pages/admin/ManageOrders'));
const ManageUsers = lazy(() => import('@/pages/admin/ManageUsers'));
const InventoryMonitoring = lazy(() => import('@/pages/admin/InventoryMonitoring'));
const SalesReports = lazy(() => import('@/pages/admin/SalesReports'));
const FeedbackManagement = lazy(() => import('@/pages/admin/FeedbackManagement'));

// 404
const NotFoundPage = lazy(() => import('@/pages/NotFoundPage'));

/* ─── Full-page spinner for Suspense fallback ─────────────────────────── */

function Spinner() {
  return (
    <div className="min-h-screen flex items-center justify-center bg-white dark:bg-slate-900 transition-colors duration-300">
      <div className="flex flex-col items-center gap-4">
        <div className="relative">
          <div className="w-14 h-14 border-4 border-slate-200 dark:border-slate-700 rounded-full" />
          <div className="absolute top-0 left-0 w-14 h-14 border-4 border-blue-500 border-t-transparent rounded-full animate-spin" />
        </div>
        <p className="text-sm text-slate-500 dark:text-slate-400 font-medium animate-pulse">
          Loading...
        </p>
      </div>
    </div>
  );
}

/* ─── Router ─────────────────────────────────────────────────────────────── */

function AppRouter() {
  return (
    <BrowserRouter>
      <Suspense fallback={<Spinner />}>
        <Routes>
          {/* ── Public routes with MainLayout ─────────────────────────── */}
          <Route element={<MainLayout />}>
            <Route path="/" element={<LandingPage />} />
            <Route path="/products" element={<ProductsPage />} />
            <Route path="/products/:id" element={<ProductDetailsPage />} />
            <Route path="/cart" element={<CartPage />} />
            <Route path="/about" element={<AboutPage />} />
            <Route path="/help" element={<HelpPage />} />
            <Route path="/contact" element={<ContactPage />} />
          </Route>

          {/* ── Auth routes with AuthLayout ───────────────────────────── */}
          <Route element={<AuthLayout />}>
            <Route path="/login" element={<LoginPage />} />
            <Route path="/register" element={<RegisterPage />} />
            <Route path="/forgot-password" element={<ForgotPasswordPage />} />
          </Route>

          {/* ── Protected user routes ─────────────────────────────────── */}
          <Route element={<ProtectedRoute />}>
            <Route element={<MainLayout />}>
              <Route path="/checkout" element={<CheckoutPage />} />
            </Route>
            <Route element={<DashboardLayout />}>
              <Route path="/dashboard" element={<UserDashboard />} />
              <Route path="/dashboard/orders" element={<UserOrders />} />
              <Route path="/dashboard/profile" element={<UserProfile />} />
              <Route path="/dashboard/wishlist" element={<SavedProducts />} />
            </Route>
          </Route>

          {/* ── Admin routes ──────────────────────────────────────────── */}
          <Route element={<AdminRoute />}>
            <Route element={<AdminLayout />}>
              <Route path="/admin" element={<AdminDashboard />} />
              <Route path="/admin/products" element={<ManageProducts />} />
              <Route path="/admin/orders" element={<ManageOrders />} />
              <Route path="/admin/users" element={<ManageUsers />} />
              <Route path="/admin/inventory" element={<InventoryMonitoring />} />
              <Route path="/admin/reports" element={<SalesReports />} />
              <Route path="/admin/feedback" element={<FeedbackManagement />} />
            </Route>
          </Route>

          {/* ── 404 catch-all ─────────────────────────────────────────── */}
          <Route path="*" element={<NotFoundPage />} />
        </Routes>
      </Suspense>
    </BrowserRouter>
  );
}

export default AppRouter;
