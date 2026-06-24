import React from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { Home, ArrowLeft, Search } from 'lucide-react';

export default function NotFound() {
  const navigate = useNavigate();

  return (
    <div className="min-h-screen bg-base-100 flex items-center justify-center p-6">
      <div className="text-center max-w-lg animate-fade-in space-y-8">
        {/* Illustration */}
        <div className="relative mx-auto w-52 h-52">
          {/* Glow background */}
          <div className="absolute inset-0 bg-gradient-to-tr from-primary/20 to-secondary/20 rounded-full blur-3xl animate-pulse" />
          {/* Number */}
          <div className="relative flex items-center justify-center h-full">
            <span className="text-[9rem] font-black leading-none bg-gradient-to-br from-primary to-secondary bg-clip-text text-transparent select-none">
              404
            </span>
          </div>
        </div>

        {/* Copy */}
        <div className="space-y-3">
          <h1 className="text-3xl font-black text-base-content">Halaman Tidak Ditemukan</h1>
          <p className="text-base-content/50 leading-relaxed">
            Halaman yang Anda cari mungkin sudah dipindahkan, dihapus, atau tidak pernah ada.
            Periksa kembali URL yang Anda masukkan.
          </p>
        </div>

        {/* Actions */}
        <div className="flex flex-col sm:flex-row gap-3 justify-center">
          <button
            onClick={() => navigate(-1)}
            className="btn btn-ghost rounded-xl font-bold gap-2 border border-base-300"
          >
            <ArrowLeft className="w-4 h-4" /> Kembali
          </button>
          <Link to="/" className="btn btn-primary rounded-xl font-bold gap-2 shadow-lg shadow-primary/30">
            <Home className="w-4 h-4" /> Ke Beranda
          </Link>
          <Link to="/products" className="btn btn-outline btn-primary rounded-xl font-bold gap-2">
            <Search className="w-4 h-4" /> Cari Produk
          </Link>
        </div>
      </div>
    </div>
  );
}
