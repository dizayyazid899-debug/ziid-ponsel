import React from 'react';
import { NavLink, Link } from 'react-router-dom';
import {
  Home, Smartphone, DollarSign, Heart, ShoppingCart,
  CreditCard, LogIn, UserPlus, User, Package, HelpCircle,
  LayoutDashboard
} from 'lucide-react';
import { useApp } from '../contexts/AppContext';
import { useAuth } from '../contexts/AuthContext';

export default function Sidebar() {
  const { isSidebarOpen, toggleSidebar } = useApp();
  const { user } = useAuth();

  const publicItems = [
    { to: '/', name: 'Beranda', icon: Home, exact: true },
    { to: '/products', name: 'Produk', icon: Smartphone },
  ];

  const authItems = user ? [
    { to: '/sell', name: 'Jual HP', icon: DollarSign },
    { to: '/buyer/wishlist', name: 'Wishlist', icon: Heart },
    { to: '/buyer/cart', name: 'Keranjang', icon: ShoppingCart },
    { to: '/checkout', name: 'Checkout', icon: CreditCard },
    { to: '/buyer/orders', name: 'Transaksi', icon: Package },
    { to: '/buyer/profile', name: 'Profil Saya', icon: User },
  ] : [
    { to: '/login', name: 'Masuk', icon: LogIn },
    { to: '/register', name: 'Daftar', icon: UserPlus },
  ];

  const dashboardItem = user
    ? [{
        to: user.role === 'admin' ? '/admin' : user.role === 'penjual' ? '/seller' : '/buyer',
        name: user.role === 'admin' ? 'Dashboard Admin' : user.role === 'penjual' ? 'Dashboard Penjual' : 'Dashboard Pembeli',
        icon: LayoutDashboard
      }]
    : [];

  const menuGroups = [
    { label: 'Toko', items: publicItems },
    ...(dashboardItem.length ? [{ label: 'Dashboard', items: dashboardItem }] : []),
    { label: user ? 'Belanja & Akun' : 'Akun', items: authItems },
    { label: 'Lainnya', items: [{ to: '/bantuan', name: 'Pusat Bantuan', icon: HelpCircle }] },
  ];

  return (
    <>
      {/* Mobile Overlay */}
      {isSidebarOpen && (
        <div 
          className="fixed inset-0 bg-black/50 z-40 lg:hidden transition-opacity"
          onClick={toggleSidebar}
        />
      )}

      <aside
        className={`bg-base-200 border-r border-base-300/40 h-[calc(100vh-4rem)] transition-all duration-300 z-50 fixed lg:sticky top-16 select-none flex-shrink-0 ${
          isSidebarOpen ? 'w-64 translate-x-0' : '-translate-x-full lg:w-20 lg:translate-x-0'
        } overflow-hidden`}
      >
        <div className="flex flex-col gap-2 p-3 h-full overflow-y-auto scrollbar-thin">
          {menuGroups.map((group) => (
            <div key={group.label} className="space-y-1">
              {(isSidebarOpen || window.innerWidth < 1024) && (
                <p className="text-xs font-bold uppercase tracking-widest text-base-content/30 px-4 pt-3 pb-1">
                  {group.label}
                </p>
              )}
            {group.items.map((item) => {
              const Icon = item.icon;
              return (
                <NavLink
                  key={item.to}
                  to={item.to}
                  end={item.exact}
                  className={({ isActive }) =>
                    `flex items-center gap-4 px-4 py-3 rounded-xl font-medium transition-all duration-200 group relative ${
                      isActive
                        ? 'bg-gradient-to-r from-primary to-primary/80 text-white shadow-lg shadow-primary/20'
                        : 'text-base-content/70 hover:bg-base-300 hover:text-base-content'
                    }`
                  }
                >
                  <Icon className="w-5 h-5 flex-shrink-0 transition-transform duration-200 group-hover:scale-110" />
                  <span
                    className={`text-sm transition-all duration-300 whitespace-nowrap ${
                      !isSidebarOpen ? 'lg:opacity-0 lg:w-0 overflow-hidden' : 'opacity-100'
                    }`}
                  >
                    {item.name}
                  </span>
                </NavLink>
              );
            })}
          </div>
        ))}

        {/* Bottom Help Card */}
        {isSidebarOpen && (
          <div className="mt-auto bg-gradient-to-br from-primary/10 via-secondary/5 to-accent/5 p-4 rounded-2xl border border-primary/15 relative overflow-hidden hidden md:block">
            <div className="absolute -right-8 -bottom-8 w-24 h-24 bg-gradient-to-br from-secondary/20 to-primary/10 rounded-full blur-xl" />
            <h4 className="font-bold text-sm text-base-content mb-1">Butuh Bantuan?</h4>
            <p className="text-xs text-base-content/60 leading-relaxed mb-3">Tim support kami siap membantu Anda 24/7.</p>
            <Link to="/bantuan" className="btn btn-xs btn-primary font-bold px-4 rounded-lg">Hubungi Kami</Link>
          </div>
        )}
      </div>
    </aside>
    </>
  );
}
