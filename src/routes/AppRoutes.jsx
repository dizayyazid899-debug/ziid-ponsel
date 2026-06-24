import React from 'react';
import { Routes, Route, Navigate } from 'react-router-dom';

// Layouts
import MainLayout from '../layouts/MainLayout';
import AdminLayout from '../layouts/AdminLayout';
import SellerLayout from '../layouts/SellerLayout';
import BuyerLayout from '../layouts/BuyerLayout';

// Route Guards
import ProtectedRoute from './ProtectedRoute';
import PublicRoute from './PublicRoute';
import AdminRoute from './AdminRoute';
import SellerRoute from './SellerRoute';
import BuyerRoute from './BuyerRoute';

// Public Pages
import Home from '../pages/Home';
import Products from '../pages/Products';
import ProductDetail from '../pages/ProductDetail';
import Login from '../pages/Login';
import Register from '../pages/Register';
import NotFound from '../pages/NotFound';
import Unauthorized from '../pages/Unauthorized';

// Protected Main Pages
import SellPhone from '../pages/SellPhone';
import Wishlist from '../pages/Wishlist';
import Cart from '../pages/Cart';
import Checkout from '../pages/Checkout';
import Profile from '../pages/Profile';
import Transactions from '../pages/Transactions';

// Admin Pages
import AdminDashboard from '../pages/admin/AdminDashboard';
import AdminProducts from '../pages/admin/AdminProducts';
import AdminUser from '../pages/admin/AdminUser';
import AdminTransaksi from '../pages/admin/AdminTransaksi';

// Seller Pages
import SellerDashboard from '../pages/seller/SellerDashboard';
import SellerProducts from '../pages/seller/SellerProducts';
import SellerOrders from '../pages/seller/SellerOrders';
import SellerChat from '../pages/seller/Chat';

// Buyer Pages
import BuyerDashboard from '../pages/buyer/BuyerDashboard';
import BuyerChat from '../pages/buyer/BuyerChat';

// Static placeholder for pages under development
const Placeholder = ({ title, color = 'text-base-content' }) => (
  <div className="flex flex-col items-center justify-center min-h-[60vh] space-y-4 animate-fade-in">
    <div className="text-6xl">🚧</div>
    <h1 className={`text-2xl font-black ${color}`}>{title}</h1>
    <p className="text-base-content/50">Halaman ini sedang dalam tahap pengembangan.</p>
  </div>
);

export default function AppRoutes() {
  return (
    <Routes>

      {/* ─── ADMIN ROUTES (role: admin only) ─── */}
      <Route
        path="/admin"
        element={
          <AdminRoute>
            <AdminLayout />
          </AdminRoute>
        }
      >
        <Route index element={<AdminDashboard />} />
        <Route path="products" element={<AdminProducts />} />
        <Route path="categories" element={<Placeholder title="Kelola Kategori" />} />
        <Route path="users" element={<AdminUser />} />
        <Route path="transactions" element={<AdminTransaksi />} />
        <Route path="reports" element={<Placeholder title="Laporan" />} />
        <Route path="settings" element={<Placeholder title="Pengaturan" />} />
      </Route>

      {/* ─── SELLER ROUTES (role: penjual / admin) ─── */}
      <Route
        path="/seller"
        element={
          <SellerRoute>
            <SellerLayout />
          </SellerRoute>
        }
      >
        <Route index element={<SellerDashboard />} />
        <Route path="products" element={<SellerProducts />} />
        <Route path="orders" element={<SellerOrders />} />
        <Route path="chat" element={<SellerChat />} />
        <Route path="stats" element={<Placeholder title="Statistik Toko" color="text-teal-600" />} />
      </Route>

      {/* ─── BUYER ROUTES (role: pembeli / admin) ─── */}
      <Route
        path="/buyer"
        element={
          <BuyerRoute>
            <BuyerLayout />
          </BuyerRoute>
        }
      >
        <Route index element={<BuyerDashboard />} />
        <Route path="orders" element={<Transactions />} />
        <Route path="wishlist" element={<Wishlist />} />
        <Route path="cart" element={<Cart />} />
        <Route path="chat" element={<BuyerChat />} />
        <Route path="profile" element={<Profile />} />
      </Route>

      {/* ─── MAIN LAYOUT ROUTES ─── */}
      <Route element={<MainLayout />}>

        {/* PUBLIC: bisa diakses tanpa login */}
        <Route path="/" element={<Home />} />
        <Route path="/products" element={<Products />} />
        <Route path="/products/:id" element={<ProductDetail />} />

        {/* Auth routes – redirect jika sudah login */}
        <Route path="/login" element={<PublicRoute><Login /></PublicRoute>} />
        <Route path="/register" element={<PublicRoute><Register /></PublicRoute>} />

        {/* PRIVATE: perlu login */}
        <Route path="/sell" element={<ProtectedRoute><SellPhone /></ProtectedRoute>} />
        <Route path="/checkout" element={<ProtectedRoute><Checkout /></ProtectedRoute>} />

        {/* Shortcuts → redirect ke dashboard section */}
        <Route path="/wishlist" element={<Navigate to="/buyer/wishlist" replace />} />
        <Route path="/cart" element={<Navigate to="/buyer/cart" replace />} />
        <Route path="/profile" element={<Navigate to="/buyer/profile" replace />} />
        <Route path="/transactions" element={<Navigate to="/buyer/orders" replace />} />

        {/* Error Pages */}
        <Route path="/unauthorized" element={<Unauthorized />} />
        <Route path="*" element={<NotFound />} />
      </Route>

    </Routes>
  );
}
