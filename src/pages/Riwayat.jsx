import React from 'react';
import { History, Eye, ArrowUpRight, CheckCircle2 } from 'lucide-react';

export default function Riwayat() {
  const transactions = [
    { id: 'TRX-947209', item: 'Samsung Galaxy S24 Ultra', date: '22 Juni 2026', total: 'Rp 20.499.000', status: 'Selesai' },
    { id: 'TRX-938210', item: 'Silicone Case iPhone 15', date: '18 Juni 2026', total: 'Rp 450.000', status: 'Selesai' }
  ];

  return (
    <div className="space-y-6">
      <div>
        <h1 className="text-3xl font-black tracking-tight">Riwayat Transaksi</h1>
        <p className="text-sm text-base-content/60">Daftar transaksi dan status pembelian gadget Anda.</p>
      </div>

      <div className="bg-base-100 border border-base-300/40 rounded-2xl shadow-sm overflow-hidden">
        <div className="overflow-x-auto">
          <table className="table w-full">
            <thead>
              <tr className="bg-base-200/50 text-base-content/70">
                <th className="font-bold py-4">ID Transaksi</th>
                <th className="font-bold">Item</th>
                <th className="font-bold">Tanggal</th>
                <th className="font-bold">Total Pembayaran</th>
                <th className="font-bold">Status</th>
                <th className="font-bold text-right">Aksi</th>
              </tr>
            </thead>
            <tbody>
              {transactions.map((tx, idx) => (
                <tr key={idx} className="hover:bg-base-200/20 border-b border-base-300/40 transition-colors">
                  <td className="font-mono font-semibold py-4 text-primary">{tx.id}</td>
                  <td className="font-bold text-base-content">{tx.item}</td>
                  <td className="text-sm text-base-content/70">{tx.date}</td>
                  <td className="font-bold text-secondary">{tx.total}</td>
                  <td>
                    <span className="badge badge-success text-white font-semibold rounded-lg gap-1">
                      <CheckCircle2 className="w-3.5 h-3.5" /> {tx.status}
                    </span>
                  </td>
                  <td className="text-right">
                    <button className="btn btn-ghost btn-xs text-primary font-bold hover:bg-primary/10 gap-1 rounded-md">
                      Lihat Detail <ArrowUpRight className="w-3.5 h-3.5" />
                    </button>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>
    </div>
  );
}
