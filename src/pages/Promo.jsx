import React from 'react';
import { Tag, Calendar, Copy, Check } from 'lucide-react';

export default function Promo() {
  const [copiedIndex, setCopiedIndex] = React.useState(null);

  const promos = [
    { title: 'Cashback Gajian Hemat', code: 'ZIIDGAJIAN', desc: 'Diskon hingga Rp 1.500.000 + gratis ongkir.', expiry: '30 Juni 2026' },
    { title: 'Cicilan 0% Merchant Utama', code: 'ZIIDCICIL', desc: 'Tanpa bunga selama 12 bulan dengan bank berpartner.', expiry: '15 Juli 2026' },
  ];

  const handleCopy = (code, index) => {
    navigator.clipboard.writeText(code);
    setCopiedIndex(index);
    setTimeout(() => setCopiedIndex(null), 2000);
  };

  return (
    <div className="space-y-6">
      <div>
        <h1 className="text-3xl font-black tracking-tight">Promo Spesial</h1>
        <p className="text-sm text-base-content/60">Gunakan voucher eksklusif ini untuk transaksi yang lebih hemat.</p>
      </div>

      <div className="grid md:grid-cols-2 gap-6">
        {promos.map((promo, idx) => (
          <div key={idx} className="bg-base-100 border border-base-300/40 p-6 rounded-2xl shadow-sm relative overflow-hidden flex flex-col justify-between gap-4 group hover:border-secondary/20 hover:shadow-md transition-all">
            <div className="absolute right-0 top-0 w-24 h-24 bg-secondary/10 rounded-full blur-2xl -mr-8 -mt-8" />
            
            <div className="space-y-2">
              <div className="flex items-center gap-2 text-secondary font-bold text-sm">
                <Tag className="w-4 h-4" /> Promo Aktif
              </div>
              <h3 className="font-extrabold text-xl text-base-content">{promo.title}</h3>
              <p className="text-sm text-base-content/75">{promo.desc}</p>
            </div>

            <div className="space-y-3">
              <div className="flex items-center gap-1.5 text-xs text-base-content/50">
                <Calendar className="w-3.5 h-3.5" /> Berlaku sampai: {promo.expiry}
              </div>
              
              <div className="flex items-center justify-between bg-base-200/50 border border-base-300/60 p-3 rounded-xl">
                <code className="font-mono font-bold text-base text-base-content">{promo.code}</code>
                <button 
                  onClick={() => handleCopy(promo.code, idx)} 
                  className={`btn btn-xs rounded-md ${copiedIndex === idx ? 'btn-success text-white' : 'btn-ghost hover:bg-secondary/10 hover:text-secondary'}`}
                >
                  {copiedIndex === idx ? (
                    <><Check className="w-3.5 h-3.5" /> Berhasil</>
                  ) : (
                    <><Copy className="w-3.5 h-3.5" /> Salin</>
                  )}
                </button>
              </div>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}
