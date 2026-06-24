import React, { useState, useEffect } from 'react';
import { Receipt, Search, ChevronDown, ChevronUp, Package, CheckCircle, Clock, XCircle, Truck } from 'lucide-react';

const STATUS_MAP = {
  'Menunggu Pembayaran': { label: 'Menunggu Pembayaran', badge: 'badge-warning', icon: Clock },
  'Diproses':            { label: 'Diproses',            badge: 'badge-info',    icon: Package },
  'Dikirim':             { label: 'Dikirim',             badge: 'badge-info',    icon: Truck },
  'Selesai':             { label: 'Selesai',             badge: 'badge-success', icon: CheckCircle },
  'Dibatalkan':          { label: 'Dibatalkan',          badge: 'badge-error',   icon: XCircle },
};

const STATUSES = Object.keys(STATUS_MAP);

export default function AdminTransaksi() {
  const [orders, setOrders] = useState([]);
  const [search, setSearch] = useState('');
  const [expanded, setExpanded] = useState(null);
  const [filterStatus, setFilterStatus] = useState('Semua');

  useEffect(() => {
    try {
      const data = JSON.parse(localStorage.getItem('ziid-orders') || '[]');
      setOrders(data);
    } catch { }
  }, []);

  const updateStatus = (orderId, newStatus) => {
    const updated = orders.map(o => o.id === orderId ? { ...o, status: newStatus } : o);
    setOrders(updated);
    localStorage.setItem('ziid-orders', JSON.stringify(updated));
  };

  const filtered = orders.filter(o => {
    const matchSearch = o.id?.toLowerCase().includes(search.toLowerCase()) ||
      o.userEmail?.toLowerCase().includes(search.toLowerCase());
    const matchStatus = filterStatus === 'Semua' || o.status === filterStatus;
    return matchSearch && matchStatus;
  });

  return (
    <div className="space-y-6 animate-fade-in">
      <div>
        <h1 className="text-3xl font-black tracking-tight">Kelola Transaksi</h1>
        <p className="text-base-content/60 mt-1">Total {orders.length} transaksi masuk.</p>
      </div>

      {/* Toolbar */}
      <div className="bg-base-100 p-4 rounded-2xl border border-base-200 shadow-sm flex flex-col sm:flex-row items-start sm:items-center gap-3">
        <div className="relative w-full max-w-sm">
          <input
            type="text"
            placeholder="Cari No. Order / Email..."
            value={search}
            onChange={e => setSearch(e.target.value)}
            className="input input-sm input-bordered w-full pl-9 rounded-lg"
          />
          <Search className="w-4 h-4 absolute left-3 top-1/2 -translate-y-1/2 text-base-content/40" />
        </div>
        <select
          value={filterStatus}
          onChange={e => setFilterStatus(e.target.value)}
          className="select select-sm select-bordered rounded-lg font-medium"
        >
          <option value="Semua">Semua Status</option>
          {STATUSES.map(s => <option key={s} value={s}>{s}</option>)}
        </select>
      </div>

      {/* Order list */}
      <div className="space-y-3">
        {filtered.length === 0 ? (
          <div className="bg-base-100 border border-base-200 rounded-3xl p-12 text-center text-base-content/50">
            <Receipt className="w-12 h-12 mx-auto mb-3 opacity-30" />
            <p className="font-bold">
              {orders.length === 0
                ? 'Belum ada transaksi. Transaksi akan muncul setelah pembeli checkout.'
                : 'Tidak ada transaksi yang cocok.'}
            </p>
          </div>
        ) : filtered.map(order => {
          const statusInfo = STATUS_MAP[order.status] || STATUS_MAP['Menunggu Pembayaran'];
          const StatusIcon = statusInfo.icon;
          const isOpen = expanded === order.id;

          return (
            <div key={order.id} className="bg-base-100 border border-base-200 rounded-2xl shadow-sm overflow-hidden">
              {/* Header row */}
              <button
                onClick={() => setExpanded(isOpen ? null : order.id)}
                className="w-full flex items-center justify-between gap-4 p-4 hover:bg-base-200/30 transition-colors"
              >
                <div className="flex items-center gap-3 min-w-0">
                  <div className="w-9 h-9 bg-primary/10 rounded-xl flex items-center justify-center flex-shrink-0">
                    <Receipt className="w-4 h-4 text-primary" />
                  </div>
                  <div className="text-left min-w-0">
                    <p className="font-mono font-bold text-sm">{order.id}</p>
                    <p className="text-xs text-base-content/50 mt-0.5">{order.userEmail} · {new Date(order.createdAt).toLocaleDateString('id-ID')}</p>
                  </div>
                </div>
                <div className="flex items-center gap-3 flex-shrink-0">
                  <span className={`badge badge-sm font-bold ${statusInfo.badge}`}>{statusInfo.label}</span>
                  <span className="font-black text-primary text-sm">Rp {(order.totalPrice || 0).toLocaleString('id-ID')}</span>
                  {isOpen ? <ChevronUp className="w-4 h-4 text-base-content/40" /> : <ChevronDown className="w-4 h-4 text-base-content/40" />}
                </div>
              </button>

              {/* Expanded detail */}
              {isOpen && (
                <div className="border-t border-base-200 p-4 space-y-4 bg-base-50">
                  {/* Items */}
                  <div>
                    <p className="text-xs font-bold text-base-content/50 uppercase tracking-wider mb-2">Produk</p>
                    <div className="space-y-1">
                      {(order.items || []).map((item, i) => (
                        <div key={i} className="flex justify-between text-sm">
                          <span>{item.nama || item.name} ×{item.qty}</span>
                          <span className="font-semibold">Rp {((item.harga || item.price) * item.qty).toLocaleString('id-ID')}</span>
                        </div>
                      ))}
                    </div>
                  </div>
                  {/* Alamat */}
                  {order.alamat && (
                    <div>
                      <p className="text-xs font-bold text-base-content/50 uppercase tracking-wider mb-1">Alamat</p>
                      <p className="text-sm">{order.alamat.nama} · {order.alamat.telepon}</p>
                      <p className="text-sm text-base-content/60">{order.alamat.alamat}, {order.alamat.kota}, {order.alamat.provinsi}</p>
                    </div>
                  )}
                  {/* Change status */}
                  <div className="flex items-center gap-3">
                    <span className="text-sm font-bold text-base-content/60">Ubah Status:</span>
                    <select
                      value={order.status}
                      onChange={e => updateStatus(order.id, e.target.value)}
                      className="select select-sm select-bordered rounded-lg font-medium"
                    >
                      {STATUSES.map(s => <option key={s} value={s}>{s}</option>)}
                    </select>
                  </div>
                </div>
              )}
            </div>
          );
        })}
      </div>
    </div>
  );
}
