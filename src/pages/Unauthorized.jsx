import React from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { ShieldOff, Home, ArrowLeft, LogIn } from 'lucide-react';
import { useAuth } from '../contexts/AuthContext';

export default function Unauthorized() {
  const navigate = useNavigate();
  const { user } = useAuth();

  const getDashboardLink = () => {
    if (!user) return '/login';
    if (user.role === 'admin') return '/admin';
    if (user.role === 'penjual') return '/seller';
    return '/buyer';
  };

  return (
    <div className="min-h-screen bg-base-100 flex items-center justify-center p-6">
      <div className="text-center max-w-lg animate-fade-in space-y-8">
        {/* Illustration */}
        <div className="relative mx-auto w-52 h-52">
          <div className="absolute inset-0 bg-gradient-to-tr from-error/20 to-warning/20 rounded-full blur-3xl animate-pulse" />
          <div className="relative flex flex-col items-center justify-center h-full gap-2">
            <div className="w-24 h-24 bg-gradient-to-br from-error/10 to-warning/10 border-2 border-error/30 rounded-3xl flex items-center justify-center">
              <ShieldOff className="w-12 h-12 text-error" strokeWidth={1.5} />
            </div>
            <span className="text-5xl font-black bg-gradient-to-br from-error to-warning bg-clip-text text-transparent select-none">
              403
            </span>
          </div>
        </div>

        {/* Copy */}
        <div className="space-y-3">
          <h1 className="text-3xl font-black text-base-content">Akses Ditolak</h1>
          <p className="text-base-content/50 leading-relaxed">
            Anda tidak memiliki izin untuk mengakses halaman ini.
            {user && (
              <span> Akun Anda terdaftar sebagai <strong className="text-primary capitalize">{user.role}</strong>.</span>
            )}
          </p>
          <div className="inline-flex items-center gap-2 bg-error/10 border border-error/20 rounded-xl px-4 py-2">
            <ShieldOff className="w-4 h-4 text-error flex-shrink-0" />
            <span className="text-sm text-error font-semibold">Halaman ini memerlukan izin khusus</span>
          </div>
        </div>

        {/* Actions */}
        <div className="flex flex-col sm:flex-row gap-3 justify-center">
          <button
            onClick={() => navigate(-1)}
            className="btn btn-ghost rounded-xl font-bold gap-2 border border-base-300"
          >
            <ArrowLeft className="w-4 h-4" /> Kembali
          </button>
          {user ? (
            <Link to={getDashboardLink()} className="btn btn-primary rounded-xl font-bold gap-2 shadow-lg shadow-primary/30">
              <Home className="w-4 h-4" /> Dashboard Saya
            </Link>
          ) : (
            <Link to="/login" className="btn btn-primary rounded-xl font-bold gap-2 shadow-lg shadow-primary/30">
              <LogIn className="w-4 h-4" /> Masuk Dulu
            </Link>
          )}
        </div>
      </div>
    </div>
  );
}
