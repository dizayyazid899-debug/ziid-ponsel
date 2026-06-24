import React from 'react';
import { Outlet, NavLink, Link, useNavigate } from 'react-router-dom';
import {
  LayoutDashboard, Smartphone, Tags, Users,
  Receipt, PieChart, Settings, LogOut, Menu
} from 'lucide-react';
import { useAuth } from '../contexts/AuthContext';

const adminMenus = [
  { name: 'Dashboard', path: '/admin', icon: LayoutDashboard },
  { name: 'Produk', path: '/admin/products', icon: Smartphone },
  { name: 'Kategori', path: '/admin/categories', icon: Tags },
  { name: 'User', path: '/admin/users', icon: Users },
  { name: 'Transaksi', path: '/admin/transactions', icon: Receipt },
  { name: 'Laporan', path: '/admin/reports', icon: PieChart },
  { name: 'Pengaturan', path: '/admin/settings', icon: Settings },
];

export default function AdminLayout() {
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
          <Link to="/" className="text-2xl font-black bg-gradient-to-r from-primary to-secondary bg-clip-text text-transparent">
            ZIID ADMIN
          </Link>
        </div>
        
        <div className="flex-1 overflow-y-auto p-4 space-y-1">
          {adminMenus.map(menu => {
            const Icon = menu.icon;
            return (
              <NavLink key={menu.name} to={menu.path} end={menu.path === '/admin'}
                className={({ isActive }) => `flex items-center gap-3 px-4 py-3 rounded-xl font-bold transition-all duration-300 ${
                  isActive ? 'bg-primary text-primary-content shadow-md shadow-primary/20' : 'text-base-content/60 hover:bg-base-200 hover:text-base-content'
                }`}>
                <Icon className="w-5 h-5" />
                {menu.name}
              </NavLink>
            );
          })}
        </div>

        <div className="p-4 border-t border-base-200">
          <div className="flex items-center gap-3 mb-4 px-2">
            <div className="w-10 h-10 rounded-full bg-primary/10 flex items-center justify-center font-black text-primary">
              {user?.nama?.charAt(0) || 'A'}
            </div>
            <div className="flex-1 min-w-0">
              <p className="text-sm font-bold truncate">{user?.nama || 'Admin'}</p>
              <p className="text-xs text-base-content/50 truncate capitalize">{user?.role || 'admin'}</p>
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
            <label htmlFor="admin-drawer" className="btn btn-square btn-ghost drawer-button">
              <Menu className="w-6 h-6" />
            </label>
          </div>
          <div className="flex-1">
            <Link to="/" className="text-xl font-black text-primary">ZIID ADMIN</Link>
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
        <input id="admin-drawer" type="checkbox" className="drawer-toggle" />
        <div className="drawer-side">
          <label htmlFor="admin-drawer" aria-label="close sidebar" className="drawer-overlay"></label>
          <ul className="menu p-4 w-72 min-h-full bg-base-100 space-y-1">
            <li className="mb-4">
              <Link to="/" className="text-2xl font-black text-primary px-4 py-2">ZIID ADMIN</Link>
            </li>
            {adminMenus.map(menu => {
              const Icon = menu.icon;
              return (
                <li key={menu.name}>
                  <NavLink to={menu.path} end={menu.path === '/admin'} onClick={() => document.getElementById('admin-drawer').click()}
                    className={({ isActive }) => `font-bold py-3 ${isActive ? 'bg-primary text-primary-content' : ''}`}>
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
