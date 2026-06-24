import React from 'react';
import { ShieldCheck, ArrowRight, ShieldAlert } from 'lucide-react';

export default function Garansi() {
  return (
    <div className="space-y-6">
      <div>
        <h1 className="text-3xl font-black tracking-tight">Klaim Garansi</h1>
        <p className="text-sm text-base-content/60">Verifikasi keaslian produk dan ajukan klaim garansi gadget Anda.</p>
      </div>

      <div className="grid md:grid-cols-3 gap-6">
        {/* Left claim widget */}
        <div className="bg-base-100 border border-base-300/40 p-6 rounded-2xl shadow-sm md:col-span-2 space-y-4">
          <h3 className="font-extrabold text-lg flex items-center gap-2">
            <ShieldCheck className="w-5 h-5 text-primary" /> Periksa Status Garansi
          </h3>
          <p className="text-sm text-base-content/70">Masukkan IMEI atau Serial Number yang terdapat pada box ponsel Anda.</p>
          
          <div className="flex flex-col sm:flex-row gap-3 pt-2">
            <input 
              type="text" 
              placeholder="Masukkan IMEI / Serial Number" 
              className="input input-bordered flex-1 rounded-xl bg-base-200/50 focus:bg-base-100 transition-all focus:border-primary"
            />
            <button className="btn btn-primary rounded-xl font-bold px-6">Periksa Status</button>
          </div>
        </div>

        {/* Right info widget */}
        <div className="bg-gradient-to-br from-accent/10 to-transparent border border-accent/15 p-6 rounded-2xl flex flex-col justify-between gap-4">
          <div className="space-y-2">
            <div className="p-2.5 bg-accent/10 rounded-xl text-accent w-fit">
              <ShieldAlert className="w-5 h-5" />
            </div>
            <h4 className="font-bold text-base text-base-content">Layanan Pengaduan</h4>
            <p className="text-xs text-base-content/60 leading-relaxed">
              Memiliki kendala dengan aktivasi atau klaim garansi? Konsultasikan gratis dengan tim klaim garansi.
            </p>
          </div>
          <button className="btn btn-sm btn-ghost hover:bg-accent/10 hover:text-accent font-bold rounded-lg text-xs justify-between">
            Hubungi Garansi Service <ArrowRight className="w-4 h-4" />
          </button>
        </div>
      </div>
    </div>
  );
}
