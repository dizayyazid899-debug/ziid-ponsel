import React from 'react';
import { Link, NavLink, useNavigate } from 'react-router-dom';
import {
  Menu, Sun, Moon, Sparkles, Bell, ShoppingCart,
  Search, Heart, LogOut, LayoutDashboard, ShoppingBag,
  User, LogIn, UserPlus, Home, Tag
} from 'lucide-react';
import { useApp } from '../contexts/AppContext';
import { useCart } from '../contexts/CartContext';
import { useAuth } from '../contexts/AuthContext';
import { useWishlist } from '../contexts/WishlistContext';

export default function Navbar() {
  const { toggleSidebar, theme, changeTheme } = useApp();
  const { totalItems } = useCart();
  const { wishlistItems = [] } = useWishlist();
  const { user, logout } = useAuth();
  const navigate = useNavigate();

  const handleSearch = (e) => {
    if (e.key === 'Enter') {
      navigate(`/products?search=${e.target.value}`);
    }
  };

  const handleLogout = () => {
    logout();
    navigate('/');
  };

  const themes = [
    { id: 'ziidTheme', name: 'ZIID Light' },
    { id: 'ziidDark', name: 'ZIID Dark' },
    { id: 'light', name: 'Light' },
    { id: 'dark', name: 'Dark' }
  ];

  const getDashboardLink = () => {
    if (!user) return '/login';
    if (user.role === 'admin') return '/admin';
    if (user.role === 'penjual') return '/seller';
    return '/buyer';
  };

  const getDashboardLabel = () => {
    if (!user) return '';
    if (user.role === 'admin') return 'Dashboard Admin';
    if (user.role === 'penjual') return 'Dashboard Penjual';
    return 'Dashboard Pembeli';
  };

  const avatarUrl = user?.avatar
    || `https://ui-avatars.com/api/?name=${encodeURIComponent(user?.nama || 'U')}&background=random&color=fff&bold=true`;

  return (
    <div className="navbar bg-base-100/80 backdrop-blur-md border-b border-base-300/40 sticky top-0 z-30 transition-all duration-300">

      {/* ── Navbar Start ── */}
      <div className="navbar-start">
        <button
          onClick={toggleSidebar}
          className="btn btn-ghost btn-circle hover:bg-primary/10 hover:text-primary transition-all duration-200"
          aria-label="Toggle Sidebar"
        >
          <Menu className="w-5 h-5" />
        </button>
        <Link to="/" className="btn btn-ghost normal-case text-xl font-bold ml-2 gap-2 flex items-center group">
          <div className="p-1.5 bg-gradient-to-tr from-primary to-secondary rounded-lg text-white group-hover:scale-110 transition-transform duration-300">
            <Sparkles className="w-5 h-5" />
          </div>
          <span className="bg-gradient-to-r from-primary via-secondary to-accent bg-clip-text text-transparent font-extrabold tracking-wider hidden sm:block">
            ZIID PONSEL
          </span>
        </Link>
      </div>

      {/* ── Navbar Center (Search) ── */}
      <div className="navbar-center hidden md:flex max-w-md w-full px-4">
        <div className="relative w-full">
          <input
            type="text"
            placeholder="Cari ponsel impian Anda..."
            onKeyDown={handleSearch}
            className="input input-bordered w-full pl-10 bg-base-200/50 focus:bg-base-100 transition-all duration-300 focus:border-primary"
          />
          <Search className="w-4 h-4 absolute left-3 top-1/2 -translate-y-1/2 text-base-content/50" />
        </div>
      </div>

      {/* ── Navbar End ── */}
      <div className="navbar-end gap-1">

        {/* Public nav links (always visible on desktop) */}
        <div className="hidden lg:flex items-center gap-1">
          <NavLink to="/" end className={({ isActive }) =>
            `btn btn-ghost btn-sm rounded-xl font-semibold gap-1.5 ${isActive ? 'text-primary bg-primary/10' : ''}`
          }>
            <Home className="w-4 h-4" /> Beranda
          </NavLink>
          <NavLink to="/products" className={({ isActive }) =>
            `btn btn-ghost btn-sm rounded-xl font-semibold gap-1.5 ${isActive ? 'text-primary bg-primary/10' : ''}`
          }>
            <ShoppingBag className="w-4 h-4" /> Produk
          </NavLink>
          {user && (
            <NavLink to="/sell" className={({ isActive }) =>
              `btn btn-ghost btn-sm rounded-xl font-semibold gap-1.5 ${isActive ? 'text-primary bg-primary/10' : ''}`
            }>
              <Tag className="w-4 h-4" /> Jual HP
            </NavLink>
          )}
        </div>

        {/* Theme Switcher */}
        <div className="dropdown dropdown-end">
          <label tabIndex={0} className="btn btn-ghost btn-circle hover:bg-primary/10 hover:text-primary transition-all duration-200">
            {theme === 'ziidDark' || theme === 'dark' ? (
              <Moon className="w-5 h-5" />
            ) : (
              <Sun className="w-5 h-5" />
            )}
          </label>
          <ul tabIndex={0} className="dropdown-content z-[35] menu p-2 shadow-2xl bg-base-100 rounded-box w-52 border border-base-300/40 mt-4">
            {themes.map((t) => (
              <li key={t.id}>
                <button
                  onClick={() => changeTheme(t.id)}
                  className={`flex items-center justify-between py-2.5 px-4 rounded-lg hover:bg-primary/10 hover:text-primary transition-all ${theme === t.id ? 'bg-primary/20 text-primary font-semibold' : ''}`}
                >
                  {t.name}
                  {theme === t.id && <div className="w-2 h-2 rounded-full bg-primary" />}
                </button>
              </li>
            ))}
          </ul>
        </div>

        {user ? (
          <>
            {/* Notifications */}
            <button className="btn btn-ghost btn-circle hover:bg-primary/10 hover:text-primary transition-all duration-200 relative">
              <Bell className="w-5 h-5" />
              <span className="badge badge-primary badge-xs absolute top-2.5 right-2.5 animate-ping" />
              <span className="badge badge-primary badge-xs absolute top-2.5 right-2.5" />
            </button>

            {/* Wishlist */}
            <Link to="/buyer/wishlist" className="btn btn-ghost btn-circle hover:bg-primary/10 hover:text-primary transition-all duration-200 relative">
              <Heart className="w-5 h-5" />
              {wishlistItems.length > 0 && (
                <span className="badge badge-accent badge-sm absolute -top-1 -right-1 font-bold">{wishlistItems.length}</span>
              )}
            </Link>

            {/* Cart */}
            <Link to="/buyer/cart" className="btn btn-ghost btn-circle hover:bg-primary/10 hover:text-primary transition-all duration-200 relative">
              <ShoppingCart className="w-5 h-5" />
              {totalItems > 0 && (
                <span className="badge badge-secondary badge-sm absolute -top-1 -right-1 font-bold">{totalItems}</span>
              )}
            </Link>

            {/* Avatar Dropdown */}
            <div className="dropdown dropdown-end">
              <label tabIndex={0} className="btn btn-ghost btn-circle avatar online cursor-pointer">
                <div className="w-9 rounded-full ring ring-primary/40 ring-offset-base-100 ring-offset-2 hover:scale-105 transition-transform duration-200">
                  <img src={avatarUrl} alt={user.nama} />
                </div>
              </label>
              <ul tabIndex={0} className="menu menu-sm dropdown-content mt-3 z-[35] p-2 shadow-2xl bg-base-100 rounded-box w-60 border border-base-300/40">
                {/* User info */}
                <li className="px-3 py-2.5 border-b border-base-200 mb-1 pointer-events-none">
                  <div className="flex items-center gap-3">
                    <img src={avatarUrl} alt={user.nama} className="w-10 h-10 rounded-full flex-shrink-0" />
                    <div className="min-w-0">
                      <p className="font-black text-sm truncate">{user.nama}</p>
                      <p className="text-xs text-base-content/50 truncate">{user.email}</p>
                      <span className="badge badge-primary badge-xs mt-0.5 capitalize">{user.role}</span>
                    </div>
                  </div>
                </li>

                {/* Dashboard link */}
                <li>
                  <Link to={getDashboardLink()} className="py-2.5 hover:bg-primary/10 hover:text-primary transition-all rounded-lg gap-2 font-semibold">
                    <LayoutDashboard className="w-4 h-4" /> {getDashboardLabel()}
                  </Link>
                </li>
                <li>
                  <Link to="/buyer/orders" className="py-2.5 hover:bg-primary/10 hover:text-primary transition-all rounded-lg gap-2 font-semibold">
                    <ShoppingBag className="w-4 h-4" /> Transaksi Saya
                  </Link>
                </li>
                <li>
                  <Link to="/buyer/profile" className="py-2.5 hover:bg-primary/10 hover:text-primary transition-all rounded-lg gap-2 font-semibold">
                    <User className="w-4 h-4" /> Profil Saya
                  </Link>
                </li>

                <li className="border-t border-base-200 mt-1 pt-1">
                  <button
                    onClick={handleLogout}
                    className="py-2.5 hover:bg-error/10 hover:text-error transition-all rounded-lg text-error gap-2 font-semibold w-full text-left"
                  >
                    <LogOut className="w-4 h-4" /> Keluar
                  </button>
                </li>
              </ul>
            </div>
          </>
        ) : (
          <>
            {/* Guest: Login & Register */}
            <Link
              to="/login"
              className="btn btn-ghost btn-sm rounded-xl font-bold gap-1.5 hover:bg-primary/10 hover:text-primary transition-all hidden sm:flex"
            >
              <LogIn className="w-4 h-4" /> Masuk
            </Link>
            <Link
              to="/register"
              className="btn btn-primary btn-sm rounded-xl font-bold gap-1.5 shadow-md shadow-primary/30 hidden sm:flex"
            >
              <UserPlus className="w-4 h-4" /> Daftar
            </Link>
            {/* Mobile: avatar placeholder dropdown */}
            <div className="dropdown dropdown-end sm:hidden">
              <label tabIndex={0} className="btn btn-ghost btn-circle">
                <div className="w-8 h-8 rounded-full bg-base-200 flex items-center justify-center">
                  <User className="w-5 h-5 text-base-content/40" />
                </div>
              </label>
              <ul tabIndex={0} className="menu menu-sm dropdown-content mt-3 z-[35] p-2 shadow-2xl bg-base-100 rounded-box w-48 border border-base-300/40">
                <li><Link to="/login" className="gap-2 font-bold"><LogIn className="w-4 h-4" /> Masuk</Link></li>
                <li><Link to="/register" className="gap-2"><UserPlus className="w-4 h-4" /> Daftar</Link></li>
              </ul>
            </div>
          </>
        )}
      </div>
    </div>
  );
}
