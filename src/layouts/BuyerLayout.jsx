import React from 'react';
import { Outlet, NavLink, Link, useNavigate } from 'react-router-dom';
import {
  LayoutDashboard, ShoppingBag, Heart, ShoppingCart,
  MessageCircle, User, LogOut, Menu
} from 'lucide-react';
import { useAuth } from '../contexts/AuthContext';
import { useCart } from '../contexts/CartContext';
import { useWishlist } from '../contexts/WishlistContext';

export default function BuyerLayout() {
  const { user, logout } = useAuth();
  const { totalItems } = useCart();
  const { wishlistItems = [] } = useWishlist();
  const navigate = useNavigate();

  const handleLogout = () => {
    logout();
    navigate('/login');
  };

  const buyerMenus = [
    { name: 'Dashboard', path: '/buyer', icon: LayoutDashboard },
    { name: 'Pesanan Saya', path: '/buyer/orders', icon: ShoppingBag },
    { name: 'Wishlist', path: '/buyer/wishlist', icon: Heart, badge: wishlistItems.length },
    { name: 'Keranjang', path: '/buyer/cart', icon: ShoppingCart, badge: totalItems },
    { name: 'Chat', path: '/buyer/chat', icon: MessageCircle },
    { name: 'Profil', path: '/buyer/profile', icon: User },
  ];

  return (
    <div className="flex h-screen bg-base-200/50">
      
      {/* Sidebar (Desktop) */}
      <aside className="hidden lg:flex flex-col w-64 bg-base-100 border-r border-base-200">
        <div className="p-6">
          <Link to="/" className="text-2xl font-black bg-gradient-to-r from-blue-600 to-indigo-600 bg-clip-text text-transparent">
            ZIID PEMBELI
          </Link>
        </div>
        
        <div className="flex-1 overflow-y-auto p-4 space-y-1">
          {buyerMenus.map(menu => {
            const Icon = menu.icon;
            return (
              <NavLink key={menu.name} to={menu.path} end={menu.path === '/buyer'}
                className={({ isActive }) => `flex items-center justify-between px-4 py-3 rounded-xl font-bold transition-all duration-300 group ${
                  isActive ? 'bg-blue-600 text-white shadow-md shadow-blue-600/20' : 'text-base-content/60 hover:bg-base-200 hover:text-base-content'
                }`}>
                <div className="flex items-center gap-3">
                  <Icon className="w-5 h-5" />
                  {menu.name}
                </div>
                {menu.badge > 0 && (
                  <span className={`badge badge-sm border-none font-black ${isActive ? 'bg-white text-blue-600' : 'badge-primary'}`}>
                    {menu.badge}
                  </span>
                )}
              </NavLink>
            );
          })}
        </div>

        <div className="p-4 border-t border-base-200">
          <div className="flex items-center gap-3 mb-4 px-2">
            <div className="w-10 h-10 rounded-full bg-blue-600/10 flex items-center justify-center font-black text-blue-600">
              {user?.nama?.charAt(0) || 'B'}
            </div>
            <div className="flex-1 min-w-0">
              <p className="text-sm font-bold truncate">{user?.nama || 'Pembeli'}</p>
              <p className="text-xs text-base-content/50 truncate capitalize">{user?.role || 'pembeli'}</p>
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
            <label htmlFor="buyer-drawer" className="btn btn-square btn-ghost drawer-button">
              <Menu className="w-6 h-6" />
            </label>
          </div>
          <div className="flex-1">
            <Link to="/" className="text-xl font-black text-blue-600">ZIID PEMBELI</Link>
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
        <input id="buyer-drawer" type="checkbox" className="drawer-toggle" />
        <div className="drawer-side">
          <label htmlFor="buyer-drawer" aria-label="close sidebar" className="drawer-overlay"></label>
          <ul className="menu p-4 w-72 min-h-full bg-base-100 space-y-1">
            <li className="mb-4">
              <Link to="/" className="text-2xl font-black text-blue-600 px-4 py-2">ZIID PEMBELI</Link>
            </li>
            {buyerMenus.map(menu => {
              const Icon = menu.icon;
              return (
                <li key={menu.name}>
                  <NavLink to={menu.path} end={menu.path === '/buyer'} onClick={() => document.getElementById('buyer-drawer').click()}
                    className={({ isActive }) => `font-bold py-3 ${isActive ? 'bg-blue-600 text-white' : ''}`}>
                    <div className="flex items-center justify-between w-full">
                      <div className="flex items-center gap-3">
                        <Icon className="w-5 h-5" /> {menu.name}
                      </div>
                      {menu.badge > 0 && <span className="badge badge-sm">{menu.badge}</span>}
                    </div>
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
