import React, { useState, useEffect } from 'react';
import { ShoppingBag, DollarSign, Package, Star, TrendingUp } from 'lucide-react';
import { useProduct } from '../../contexts/ProductContext';
import { useAuth } from '../../contexts/AuthContext';
import { Link } from 'react-router-dom';

export default function SellerDashboard() {
  const { products } = useProduct();
  const { user } = useAuth();
  const [orders, setOrders] = useState([]);

  useEffect(() => {
    try {
      const allOrders = JSON.parse(localStorage.getItem('ziid-orders') || '[]');
      setOrders(allOrders);
    } catch { }
  }, []);

  const revenue = orders.reduce((sum, o) => sum + (o.totalPrice || 0), 0);
  const pendingOrders = orders.filter(o => o.status === 'Menunggu Pembayaran');

  const stats = [
    { title: 'Pendapatan Total', value: `Rp ${(revenue / 1_000_000).toFixed(1)}M`, icon: DollarSign, color: 'text-teal-500', bg: 'bg-teal-500/10' },
    { title: 'Pesanan Baru', value: pendingOrders.length.toString(), icon: ShoppingBag, color: 'text-primary', bg: 'bg-primary/10' },
    { title: 'Produk Aktif', value: products.length.toString(), icon: Package, color: 'text-secondary', bg: 'bg-secondary/10' },
    { title: 'Rating Toko', value: '4.8', icon: Star, color: 'text-warning', bg: 'bg-warning/10' },
  ];

  return (
    <div className="space-y-8 animate-fade-in">
      <div>
        <h1 className="text-3xl font-black tracking-tight text-teal-900 dark:text-teal-100">Dashboard Toko</h1>
        <p className="text-base-content/60 mt-1">Pantau performa toko Anda hari ini.</p>
      </div>

      {/* Stats Grid */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
        {stats.map((s, i) => {
          const Icon = s.icon;
          return (
            <div key={i} className="bg-base-100 p-6 rounded-3xl border border-base-200 shadow-sm flex items-center gap-5 hover:shadow-md transition-shadow">
              <div className={`w-14 h-14 rounded-2xl flex items-center justify-center ${s.bg}`}>
                <Icon className={`w-7 h-7 ${s.color}`} />
              </div>
              <div>
                <p className="text-sm font-bold text-base-content/60">{s.title}</p>
                <p className="text-2xl font-black mt-1">{s.value}</p>
              </div>
            </div>
          );
        })}
      </div>

      <div className="grid lg:grid-cols-3 gap-6">
        {/* Chart Placeholder */}
        <div className="lg:col-span-2 bg-base-100 border border-base-200 rounded-3xl p-6 shadow-sm min-h-[400px] flex flex-col items-center justify-center text-center">
          <TrendingUp className="w-16 h-16 text-base-content/20 mb-4" />
          <h3 className="font-bold text-xl">Statistik Kunjungan & Penjualan</h3>
          <p className="text-sm text-base-content/50 max-w-sm mt-2">Area ini dapat diintegrasikan dengan Chart.js atau Recharts untuk visualisasi data interaktif.</p>
        </div>

        {/* Recent Orders */}
        <div className="bg-base-100 border border-base-200 rounded-3xl p-6 shadow-sm flex flex-col">
          <div className="flex items-center justify-between mb-6">
            <h3 className="font-bold text-lg">Pesanan Perlu Dikirim</h3>
            <button className="text-sm text-teal-600 font-bold hover:underline">Lihat Semua</button>
          </div>
          
          <div className="space-y-4 flex-1">
            {[1, 2, 3, 4].map(i => (
              <div key={i} className="flex gap-4 items-center p-3 rounded-2xl border border-base-200 hover:border-teal-500/30 transition-colors">
                <div className="w-12 h-12 bg-base-200 rounded-xl flex items-center justify-center">
                  <Package className="w-6 h-6 text-base-content/40" />
                </div>
                <div className="flex-1 min-w-0">
                  <p className="text-sm font-bold truncate">INV/20260625/{1000 + i}</p>
                  <p className="text-xs text-base-content/50">iPhone 15 Pro Max - 256GB</p>
                </div>
                <button className="btn btn-sm btn-circle btn-ghost text-teal-600">
                  <Eye className="w-4 h-4" />
                </button>
              </div>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
}
