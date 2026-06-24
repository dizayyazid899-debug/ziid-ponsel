import React, { useState, useEffect } from 'react';
import { ShoppingCart, Users, DollarSign, Package } from 'lucide-react';
import {
  Chart as ChartJS,
  CategoryScale,
  LinearScale,
  PointElement,
  LineElement,
  BarElement,
  ArcElement,
  Title,
  Tooltip,
  Legend,
  Filler,
} from 'chart.js';
import { Line, Bar, Doughnut } from 'react-chartjs-2';

// Register Chart.js components
ChartJS.register(
  CategoryScale, LinearScale, PointElement, LineElement, BarElement, ArcElement,
  Title, Tooltip, Legend, Filler
);

/* ─── Dummy Data for Charts ─── */
const revenueData = {
  labels: ['Jan', 'Feb', 'Mar', 'Apr', 'Mei', 'Jun', 'Jul', 'Ags', 'Sep', 'Okt', 'Nov', 'Des'],
  datasets: [
    {
      label: 'Pendapatan (Juta Rp)',
      data: [120, 190, 150, 220, 180, 250, 300, 280, 320, 350, 400, 450],
      borderColor: '#4f46e5', // Indigo-600
      backgroundColor: 'rgba(79, 70, 229, 0.1)',
      borderWidth: 3,
      fill: true,
      tension: 0.4, // smooth curves
    },
  ],
};

const dailySalesData = {
  labels: ['Sen', 'Sel', 'Rab', 'Kam', 'Jum', 'Sab', 'Min'],
  datasets: [
    {
      label: 'Penjualan (Unit)',
      data: [45, 52, 38, 65, 48, 85, 72],
      backgroundColor: '#0ea5e9', // Sky-500
      borderRadius: 6,
    },
  ],
};

const monthlySalesData = {
  labels: ['Jan', 'Feb', 'Mar', 'Apr', 'Mei', 'Jun'],
  datasets: [
    {
      label: 'Total Transaksi',
      data: [320, 450, 410, 580, 510, 620],
      backgroundColor: '#10b981', // Emerald-500
      borderRadius: 6,
    },
  ],
};

const topProductsData = {
  labels: ['iPhone 15 Pro', 'Samsung S24 Ultra', 'Xiaomi 14', 'Oppo Find X7', 'Lainnya'],
  datasets: [
    {
      data: [35, 25, 20, 10, 10],
      backgroundColor: [
        '#6366f1', // Indigo-500
        '#ec4899', // Pink-500
        '#f59e0b', // Amber-500
        '#14b8a6', // Teal-500
        '#94a3b8', // Slate-400
      ],
      borderWidth: 0,
      hoverOffset: 4,
    },
  ],
};

/* ─── Chart Options ─── */
const commonOptions = {
  responsive: true,
  maintainAspectRatio: false,
  plugins: {
    legend: {
      display: false,
    },
    tooltip: {
      mode: 'index',
      intersect: false,
      backgroundColor: 'rgba(15, 23, 42, 0.9)',
      titleColor: '#fff',
      bodyColor: '#e2e8f0',
      padding: 12,
      cornerRadius: 8,
    },
  },
  scales: {
    y: {
      beginAtZero: true,
      grid: {
        color: 'rgba(148, 163, 184, 0.1)',
        borderDash: [5, 5],
      },
      ticks: { color: '#64748b' }
    },
    x: {
      grid: { display: false },
      ticks: { color: '#64748b' }
    },
  },
};

const doughnutOptions = {
  responsive: true,
  maintainAspectRatio: false,
  cutout: '75%',
  plugins: {
    legend: {
      position: 'right',
      labels: {
        usePointStyle: true,
        padding: 20,
        color: '#64748b',
        font: { family: 'inherit', weight: 'bold' }
      },
    },
    tooltip: {
      backgroundColor: 'rgba(15, 23, 42, 0.9)',
      padding: 12,
      cornerRadius: 8,
    }
  },
};

export default function AdminDashboard() {
  const [realStats, setRealStats] = useState({ orders: 0, products: 0, users: 0, revenue: 0 });

  useEffect(() => {
    try {
      const orders   = JSON.parse(localStorage.getItem('ziid-orders')   || '[]');
      const products = JSON.parse(localStorage.getItem('ziid-products') || '[]');
      const accounts = JSON.parse(localStorage.getItem('ziid-accounts') || '[]');
      const revenue  = orders.reduce((sum, o) => sum + (o.totalPrice || 0), 0);
      setRealStats({ orders: orders.length, products: products.length, users: accounts.length, revenue });
    } catch { }
  }, []);

  const stats = [
    { title: 'Total Pendapatan', value: `Rp ${(realStats.revenue / 1_000_000).toFixed(1)}M`, icon: DollarSign, color: 'text-indigo-500', bg: 'bg-indigo-500/10' },
    { title: 'Total Pesanan',   value: realStats.orders.toLocaleString('id-ID'),              icon: ShoppingCart, color: 'text-sky-500',    bg: 'bg-sky-500/10'    },
    { title: 'Total Produk',   value: realStats.products.toLocaleString('id-ID'),             icon: Package,      color: 'text-amber-500', bg: 'bg-amber-500/10'  },
    { title: 'Pengguna Aktif', value: realStats.users.toLocaleString('id-ID'),                icon: Users,        color: 'text-emerald-500', bg: 'bg-emerald-500/10' },
  ];

  return (
    <div className="space-y-6 animate-fade-in pb-8">
      <div>
        <h1 className="text-3xl font-black tracking-tight">Dashboard Analitik</h1>
        <p className="text-base-content/60 mt-1">Ringkasan performa dan statistik platform hari ini.</p>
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

      {/* 1. Pendapatan (Line Chart - Full Width) */}
      <div className="bg-base-100 border border-base-200 rounded-3xl p-6 shadow-sm">
        <h3 className="font-bold text-lg mb-6 flex items-center gap-2">
          <div className="w-2 h-6 bg-indigo-500 rounded-full" /> Grafik Pendapatan Tahun Ini
        </h3>
        <div className="h-[300px] w-full">
          <Line data={revenueData} options={commonOptions} />
        </div>
      </div>

      {/* 2 & 3. Penjualan Harian & Bulanan (Half Width) */}
      <div className="grid lg:grid-cols-2 gap-6">
        <div className="bg-base-100 border border-base-200 rounded-3xl p-6 shadow-sm">
          <h3 className="font-bold text-lg mb-6 flex items-center gap-2">
            <div className="w-2 h-6 bg-sky-500 rounded-full" /> Penjualan Harian (Minggu Ini)
          </h3>
          <div className="h-[250px] w-full">
            <Bar data={dailySalesData} options={commonOptions} />
          </div>
        </div>

        <div className="bg-base-100 border border-base-200 rounded-3xl p-6 shadow-sm">
          <h3 className="font-bold text-lg mb-6 flex items-center gap-2">
            <div className="w-2 h-6 bg-emerald-500 rounded-full" /> Transaksi Bulanan (Semester 1)
          </h3>
          <div className="h-[250px] w-full">
            <Bar data={monthlySalesData} options={commonOptions} />
          </div>
        </div>
      </div>

      {/* 4. Produk Terlaris & Aktivitas */}
      <div className="grid lg:grid-cols-3 gap-6">
        <div className="lg:col-span-2 bg-base-100 border border-base-200 rounded-3xl p-6 shadow-sm">
          <h3 className="font-bold text-lg mb-6 flex items-center gap-2">
            <div className="w-2 h-6 bg-pink-500 rounded-full" /> Pangsa Pasar: Produk Terlaris
          </h3>
          <div className="h-[280px] w-full flex items-center justify-center">
            <Doughnut data={topProductsData} options={doughnutOptions} />
          </div>
        </div>

        {/* Recent Activity (Kept from previous design as sidebar) */}
        <div className="bg-base-100 border border-base-200 rounded-3xl p-6 shadow-sm flex flex-col">
          <h3 className="font-bold text-lg mb-6 flex items-center gap-2">
            <div className="w-2 h-6 bg-amber-500 rounded-full" /> Aktivitas Terkini
          </h3>
          <div className="space-y-5 flex-1">
            {[
              { text: 'Pesanan baru #ZD-1005 (iPhone 15 Pro)', time: '2 menit lalu', color: 'bg-indigo-500' },
              { text: 'User Budi mendaftar akun baru', time: '15 menit lalu', color: 'bg-emerald-500' },
              { text: 'Stok Samsung S24 Ultra tersisa 2', time: '1 jam lalu', color: 'bg-amber-500' },
              { text: 'Pesanan #ZD-1002 telah selesai', time: '3 jam lalu', color: 'bg-sky-500' },
              { text: 'Toko Elektronik update harga Xiaomi', time: '5 jam lalu', color: 'bg-pink-500' },
            ].map((act, i) => (
              <div key={i} className="flex gap-4 group">
                <div className="flex flex-col items-center">
                  <div className={`w-3 h-3 rounded-full shadow-sm ${act.color}`} />
                  {i !== 4 && <div className="w-0.5 h-full bg-base-200 mt-2 group-hover:bg-base-300 transition-colors" />}
                </div>
                <div className="pb-1">
                  <p className="text-sm font-semibold">{act.text}</p>
                  <p className="text-xs text-base-content/40 font-medium mt-0.5">{act.time}</p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>

    </div>
  );
}
