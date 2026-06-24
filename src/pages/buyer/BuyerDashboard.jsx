import React, { useEffect, useState } from 'react';
import { ShoppingBag, Heart, Package, Star, CreditCard, ChevronRight } from 'lucide-react';
import { Link } from 'react-router-dom';
import { useAuth } from '../../contexts/AuthContext';
import { useWishlist } from '../../contexts/WishlistContext';

export default function BuyerDashboard() {
  const { user } = useAuth();
  const { items: wishlistItems } = useWishlist();
  const [orders, setOrders] = useState([]);

  useEffect(() => {
    try {
      const localOrders = localStorage.getItem('ziid-orders');
      if (localOrders) {
        const allOrders = JSON.parse(localOrders);
        // Filter by current user
        setOrders(allOrders.filter(o => o.userId === user?.id));
      }
    } catch { }
  }, [user]);

  const stats = [
    { title: 'Pesanan Aktif', value: orders.filter(o => o.status !== 'Selesai').length, icon: Package, color: 'text-blue-500', bg: 'bg-blue-500/10', link: '/buyer/orders' },
    { title: 'Total Belanja', value: orders.length, icon: ShoppingBag, color: 'text-primary', bg: 'bg-primary/10', link: '/buyer/orders' },
    { title: 'Wishlist Tersimpan', value: wishlistItems.length, icon: Heart, color: 'text-error', bg: 'bg-error/10', link: '/buyer/wishlist' },
    { title: 'Ulasan Menunggu', value: '0', icon: Star, color: 'text-warning', bg: 'bg-warning/10', link: '#' },
  ];

  return (
    <div className="space-y-8 animate-fade-in">
      <div className="flex flex-col md:flex-row md:items-center justify-between gap-4 bg-gradient-to-r from-blue-600 to-indigo-600 p-8 rounded-3xl shadow-lg shadow-blue-500/20 text-white">
        <div>
          <h1 className="text-3xl font-black tracking-tight">Halo, {user?.nama || 'Pembeli'}! 👋</h1>
          <p className="text-white/80 mt-2 font-medium">Selamat datang di dashboard pembeli Anda. Lacak pesanan dan kelola akun di sini.</p>
        </div>
        <Link to="/products" className="btn bg-white text-blue-600 border-none hover:bg-base-200 rounded-xl font-bold">
          Mulai Belanja <ChevronRight className="w-4 h-4" />
        </Link>
      </div>

      {/* Stats Grid */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
        {stats.map((s, i) => {
          const Icon = s.icon;
          return (
            <Link key={i} to={s.link} className="bg-base-100 p-6 rounded-3xl border border-base-200 shadow-sm flex items-center gap-5 hover:border-blue-500/50 hover:shadow-md transition-all group">
              <div className={`w-14 h-14 rounded-2xl flex items-center justify-center transition-transform group-hover:scale-110 ${s.bg}`}>
                <Icon className={`w-7 h-7 ${s.color}`} />
              </div>
              <div>
                <p className="text-sm font-bold text-base-content/60">{s.title}</p>
                <p className="text-2xl font-black mt-1 group-hover:text-blue-600 transition-colors">{s.value}</p>
              </div>
            </Link>
          );
        })}
      </div>

      <div className="grid lg:grid-cols-3 gap-6">
        {/* Recent Orders */}
        <div className="lg:col-span-2 bg-base-100 border border-base-200 rounded-3xl p-6 shadow-sm flex flex-col">
          <div className="flex items-center justify-between mb-6">
            <h3 className="font-bold text-lg">Pesanan Terakhir</h3>
            <Link to="/buyer/orders" className="text-sm text-blue-600 font-bold hover:underline">Lihat Semua</Link>
          </div>

          <div className="space-y-4 flex-1">
            {orders.length === 0 ? (
              <div className="flex flex-col items-center justify-center h-full text-center py-10 opacity-50">
                <Package className="w-12 h-12 mb-3" />
                <p className="font-bold">Belum ada pesanan</p>
                <p className="text-sm">Yuk mulai belanja sekarang!</p>
              </div>
            ) : (
              orders.slice(0, 3).map((order) => (
                <div key={order.id} className="flex flex-col sm:flex-row gap-4 sm:items-center p-4 rounded-2xl border border-base-200 hover:border-blue-500/30 transition-colors">
                  <div className="flex-1">
                    <div className="flex items-center gap-2 mb-1">
                      <span className="text-xs font-bold bg-base-200 px-2 py-1 rounded-md">{order.id}</span>
                      <span className="text-xs font-semibold text-base-content/50">{new Date(order.date).toLocaleDateString('id-ID')}</span>
                    </div>
                    <p className="font-bold">{order.items[0]?.nama || order.items[0]?.name} {order.items.length > 1 ? `+ ${order.items.length - 1} barang lainnya` : ''}</p>
                    <p className="text-sm text-blue-600 font-bold mt-1">Rp {(order.totalPrice || order.total || 0).toLocaleString('id-ID')}</p>
                  </div>
                  <div className="flex sm:flex-col justify-between items-center sm:items-end gap-2">
                    <span className={`badge badge-sm font-bold ${order.status === 'Selesai' ? 'badge-success' : 'badge-primary'}`}>{order.status || 'Diproses'}</span>
                    <Link to="/buyer/orders" className="btn btn-sm rounded-lg font-bold">Detail</Link>
                  </div>
                </div>
              ))
            )}
          </div>
        </div>

        {/* Quick Actions / Wallet */}
        <div className="bg-base-100 border border-base-200 rounded-3xl p-6 shadow-sm flex flex-col justify-between">
          <div>
            <h3 className="font-bold text-lg mb-6">Metode Pembayaran</h3>
            <div className="bg-gradient-to-tr from-slate-800 to-slate-900 p-5 rounded-2xl text-white shadow-xl shadow-slate-900/20 relative overflow-hidden">
              <div className="absolute -right-10 -top-10 w-32 h-32 bg-white/5 rounded-full blur-2xl"></div>
              <div className="flex justify-between items-start mb-6">
                <CreditCard className="w-8 h-8 text-white/80" />
                <span className="text-sm font-bold opacity-80">ZIID PAY</span>
              </div>
              <p className="text-sm opacity-80 mb-1">Saldo Aktif</p>
              <p className="text-2xl font-black tracking-wider">Rp 2.500.000</p>
            </div>
          </div>
          <button className="btn btn-outline w-full rounded-xl font-bold mt-6 border-base-300">
            Top Up Saldo
          </button>
        </div>
      </div>
    </div>
  );
}
