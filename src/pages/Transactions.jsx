import React, { useState } from 'react';
import { Link } from 'react-router-dom';
import { Package, Truck, CheckCircle, Clock, XCircle, ChevronRight, Search } from 'lucide-react';
import { useAuth } from '../contexts/AuthContext';
import EmptyState from '../components/EmptyState';

const statuses = {
  completed: { label: 'Selesai', icon: CheckCircle, color: 'text-success', bg: 'bg-success/10', badge: 'badge-success' },
  shipping: { label: 'Dikirim', icon: Truck, color: 'text-info', bg: 'bg-info/10', badge: 'badge-info' },
  processing: { label: 'Diproses', icon: Clock, color: 'text-warning', bg: 'bg-warning/10', badge: 'badge-warning' },
  cancelled: { label: 'Dibatalkan', icon: XCircle, color: 'text-error', bg: 'bg-error/10', badge: 'badge-error' },
  'Menunggu Pembayaran': { label: 'Diproses', icon: Clock, color: 'text-warning', bg: 'bg-warning/10', badge: 'badge-warning' }
};

const filterTabs = ['Semua', 'Selesai', 'Dikirim', 'Diproses', 'Dibatalkan'];

export default function Transactions() {
  const { user } = useAuth();
  const [transactions, setTransactions] = useState([]);
  
  React.useEffect(() => {
    try {
      const allOrders = JSON.parse(localStorage.getItem('ziid-orders') || '[]');
      const myOrders = allOrders.filter(o => o.userId === user?.id);
      
      // Map properties for UI
      const mapped = myOrders.map(o => ({
        id: o.id,
        date: new Date(o.createdAt).toLocaleDateString('id-ID', { day: 'numeric', month: 'short', year: 'numeric' }),
        status: o.status === 'Menunggu Pembayaran' ? 'Menunggu Pembayaran' : 'completed', // simplified mapping
        items: o.items,
        total: o.totalPrice,
        courier: o.alamat?.courier || 'JNE Express',
        tracking: o.tracking || '–'
      }));
      setTransactions(mapped);
    } catch { }
  }, [user]);
  const [activeFilter, setActiveFilter] = useState('Semua');
  const [expandedId, setExpandedId] = useState(null);
  const [search, setSearch] = useState('');

  const filtered = transactions.filter(t => {
    const statusInfo = statuses[t.status];
    const matchFilter = activeFilter === 'Semua' || (statusInfo && statusInfo.label === activeFilter);
    const matchSearch = t.id?.toLowerCase().includes(search.toLowerCase()) ||
      t.items?.some(i => (i.nama || i.name || '').toLowerCase().includes(search.toLowerCase()));
    return matchFilter && matchSearch;
  });

  return (
    <div className="animate-fade-in space-y-8">
      {/* Header */}
      <div className="flex flex-col md:flex-row md:items-center justify-between gap-4">
        <div>
          <h1 className="text-3xl font-black tracking-tight flex items-center gap-3">
            <Package className="w-8 h-8 text-primary" /> Riwayat Transaksi
          </h1>
          <p className="text-base-content/60 text-sm mt-1">{transactions.length} total transaksi</p>
        </div>
        <div className="relative max-w-xs w-full">
          <input type="text" placeholder="Cari transaksi atau produk..." value={search} onChange={e => setSearch(e.target.value)}
            className="input input-bordered w-full pl-10 focus:border-primary" />
          <Search className="w-4 h-4 absolute left-3 top-1/2 -translate-y-1/2 text-base-content/40" />
        </div>
      </div>

      {/* Stats */}
      <div className="grid grid-cols-2 sm:grid-cols-4 gap-4">
        {Object.entries(statuses).filter(([key]) => !key.includes(' ')).map(([key, s]) => {
          const Icon = s.icon;
          const count = transactions.filter(t => statuses[t.status]?.label === s.label).length;
          return (
            <div key={key} className={`${s.bg} border border-base-300/30 rounded-2xl p-4 flex items-center gap-3`}>
              <Icon className={`w-5 h-5 ${s.color}`} />
              <div>
                <p className="text-xs text-base-content/50 font-medium">{s.label}</p>
                <p className={`text-2xl font-black ${s.color}`}>{count}</p>
              </div>
            </div>
          );
        })}
      </div>

      {/* Filter Tabs */}
      <div className="flex flex-wrap gap-2">
        {filterTabs.map(tab => (
          <button key={tab} onClick={() => setActiveFilter(tab)}
            className={`btn btn-sm rounded-full font-semibold transition-all ${activeFilter === tab ? 'btn-primary shadow-lg shadow-primary/20' : 'btn-ghost border border-base-300'}`}>
            {tab}
          </button>
        ))}
      </div>

      {/* Transaction List */}
      {filtered.length === 0 ? (
        <EmptyState 
          icon={Package}
          title="Tidak Ada Transaksi"
          message="Belum ada transaksi yang cocok dengan filter ini."
          actionText="Mulai Belanja"
          actionLink="/products"
        />
      ) : (
        <div className="space-y-4">
          {filtered.map(tx => {
            const s = statuses[tx.status] || statuses['Menunggu Pembayaran'];
            const StatusIcon = s.icon;
            const isExpanded = expandedId === tx.id;
            return (
              <div key={tx.id} className="bg-base-100 border border-base-300/40 rounded-2xl shadow-sm overflow-hidden hover:shadow-md transition-all">
                {/* Header */}
                <button onClick={() => setExpandedId(isExpanded ? null : tx.id)} className="w-full p-5 flex items-center justify-between gap-4 hover:bg-base-200/30 transition-colors">
                  <div className="flex items-center gap-4 min-w-0">
                    <div className={`p-3 ${s.bg} rounded-xl flex-shrink-0`}>
                      <StatusIcon className={`w-5 h-5 ${s.color}`} />
                    </div>
                    <div className="text-left min-w-0">
                      <p className="font-mono font-bold text-sm">{tx.id}</p>
                      <p className="text-xs text-base-content/50 mt-0.5">{tx.date}</p>
                      <p className="text-sm text-base-content/70 truncate mt-1">
                        {tx.items.map(i => i.nama || i.name).join(', ')}
                      </p>
                    </div>
                  </div>
                  <div className="flex items-center gap-4 flex-shrink-0">
                    <div className="text-right">
                      <span className={`badge ${s.badge} font-bold text-xs`}>{s.label}</span>
                      <p className="text-base font-extrabold text-primary mt-1">Rp {tx.total.toLocaleString('id-ID')}</p>
                    </div>
                    <ChevronRight className={`w-4 h-4 text-base-content/40 transition-transform ${isExpanded ? 'rotate-90' : ''}`} />
                  </div>
                </button>

                {/* Expanded Detail */}
                {isExpanded && (
                  <div className="border-t border-base-300/40 p-5 space-y-4 bg-base-200/20">
                    {/* Items */}
                    <div className="space-y-2">
                      <p className="text-xs font-bold text-base-content/50 uppercase tracking-wider">Detail Produk</p>
                      {tx.items.map(item => (
                        <div key={item.id || item.name} className="flex justify-between text-sm">
                          <span>{item.nama || item.name} ×{item.qty}</span>
                          <span className="font-semibold">Rp {(item.harga * item.qty || item.price * item.qty).toLocaleString('id-ID')}</span>
                        </div>
                      ))}
                    </div>
                    {/* Courier */}
                    {tx.status !== 'cancelled' && (
                      <div className="flex items-center gap-4 text-sm">
                        <div>
                          <p className="text-xs text-base-content/50">Kurir</p>
                          <p className="font-semibold">{tx.courier}</p>
                        </div>
                        <div>
                          <p className="text-xs text-base-content/50">No. Resi</p>
                          <p className="font-mono font-semibold">{tx.tracking}</p>
                        </div>
                      </div>
                    )}
                    {/* Actions */}
                    <div className="flex gap-3">
                      {tx.status === 'completed' && (
                        <>
                          <button className="btn btn-sm btn-outline btn-primary rounded-xl flex-1">Beli Lagi</button>
                          <button className="btn btn-sm btn-ghost border border-base-300 rounded-xl flex-1">Beri Ulasan</button>
                        </>
                      )}
                      {tx.status === 'shipping' && (
                        <button className="btn btn-sm btn-info text-white rounded-xl flex-1 gap-2">
                          <Truck className="w-4 h-4" /> Lacak Paket
                        </button>
                      )}
                      {tx.status === 'processing' && (
                        <button className="btn btn-sm btn-ghost border border-error text-error rounded-xl">Batalkan Pesanan</button>
                      )}
                    </div>
                  </div>
                )}
              </div>
            );
          })}
        </div>
      )}
    </div>
  );
}
