import React from 'react';
import { Outlet, NavLink, Link, useNavigate } from 'react-router-dom';
import {
  LayoutDashboard, Smartphone, PlusCircle, ShoppingBag,
  MessageCircle, BarChart3, LogOut, Menu
} from 'lucide-react';
import { useAuth } from '../contexts/AuthContext';

const sellerMenus = [
  { name: 'Dashboard', path: '/seller', icon: LayoutDashboard },
  { name: 'Produk Saya', path: '/seller/products', icon: Smartphone },
  { name: 'Pesanan', path: '/seller/orders', icon: ShoppingBag },
  { name: 'Chat', path: '/seller/chat', icon: MessageCircle },
  { name: 'Statistik', path: '/seller/stats', icon: BarChart3 },
];

export default function SellerLayout() {
  const { user, logout } = useAuth();
  const navigate = useNavigate();

  const handleLogout = () => {
    logout();
    navigate('/login');
  };

  return (
    <div className="flex h-screen bg-base-200/50">
      
      {/* Sidebar (Desktop) */}
      <aside className="hidden lg:flex flex-col w-64 bg-base-100 border-r border-base-200">
        <div className="p-6">
          <Link to="/" className="text-2xl font-black text-teal-600">
            ZIID SELLER
          </Link>
        </div>
        
        <div className="flex-1 overflow-y-auto p-4 space-y-1">
          {sellerMenus.map(menu => {
            const Icon = menu.icon;
            return (
              <NavLink key={menu.name} to={menu.path} end={menu.path === '/seller'}
                className={({ isActive }) => `flex items-center gap-3 px-4 py-3 rounded-xl font-bold transition-all duration-300 ${
                  isActive ? 'bg-teal-500 text-white shadow-md shadow-teal-500/20' : 'text-base-content/60 hover:bg-base-200 hover:text-base-content'
                }`}>
                <Icon className="w-5 h-5" />
                {menu.name}
              </NavLink>
            );
          })}
        </div>

        <div className="p-4 border-t border-base-200">
          <div className="flex items-center gap-3 mb-4 px-2">
            <div className="w-10 h-10 rounded-full bg-teal-500/10 flex items-center justify-center font-black text-teal-600">
              {user?.nama?.charAt(0) || 'S'}
            </div>
            <div className="flex-1 min-w-0">
              <p className="text-sm font-bold truncate">{user?.nama || 'Toko Elektronik'}</p>
              <p className="text-xs text-base-content/50 truncate capitalize">{user?.role || 'penjual'}</p>
            </div>
          </div>
          <button onClick={handleLogout} className="btn btn-error btn-outline w-full rounded-xl gap-2 font-bold">
            <LogOut className="w-4 h-4" /> Logout
          </button>
        </div>
      </aside>

      {/* Main Content */}
      <div className="flex-1 flex flex-col h-screen overflow-hidden">
        
        {/* Mobile Navbar */}
        <div className="lg:hidden navbar bg-base-100 border-b border-base-200 px-4">
          <div className="flex-none">
            <label htmlFor="seller-drawer" className="btn btn-square btn-ghost drawer-button">
              <Menu className="w-6 h-6" />
            </label>
          </div>
          <div className="flex-1">
            <Link to="/" className="text-xl font-black text-teal-600">ZIID SELLER</Link>
          </div>
        </div>

        {/* Scrollable Content */}
        <main className="flex-1 overflow-y-auto p-4 md:p-8">
          <div className="max-w-7xl mx-auto">
            <Outlet />
          </div>
        </main>
      </div>

      {/* Drawer for Mobile Sidebar */}
      <div className="drawer lg:hidden absolute z-50">
        <input id="seller-drawer" type="checkbox" className="drawer-toggle" />
        <div className="drawer-side">
          <label htmlFor="seller-drawer" aria-label="close sidebar" className="drawer-overlay"></label>
          <ul className="menu p-4 w-72 min-h-full bg-base-100 space-y-1">
            <li className="mb-4">
              <Link to="/" className="text-2xl font-black text-teal-600 px-4 py-2">ZIID SELLER</Link>
            </li>
            {sellerMenus.map(menu => {
              const Icon = menu.icon;
              return (
                <li key={menu.name}>
                  <NavLink to={menu.path} end={menu.path === '/seller'} onClick={() => document.getElementById('seller-drawer').click()}
                    className={({ isActive }) => `font-bold py-3 ${isActive ? 'bg-teal-500 text-white' : ''}`}>
                    <Icon className="w-5 h-5" /> {menu.name}
                  </NavLink>
                </li>
              );
            })}
            <div className="divider"></div>
            <li>
              <button onClick={handleLogout} className="text-error font-bold py-3"><LogOut className="w-5 h-5"/> Logout</button>
            </li>
          </ul>
        </div>
      </div>

    </div>
  );
}
