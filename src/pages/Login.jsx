import React, { useState, useEffect } from 'react';
import { Link, useNavigate, useLocation } from 'react-router-dom';
import {
  Eye, EyeOff, LogIn, ArrowRight, ShieldCheck,
  Mail, Lock, AlertCircle, CheckCircle, Loader2, Smartphone
} from 'lucide-react';
import { useAuth } from '../contexts/AuthContext';

/* ─── Demo accounts seeded on first load ─── */
const DEMO_ACCOUNTS = [
  { id: 1, nama: 'Admin ZIID', email: 'admin@ziid.id',     password: 'admin123',   role: 'admin',   telepon: '081111111111', avatar: 'https://ui-avatars.com/api/?name=Admin+ZIID&background=6d28d9&color=fff' },
  { id: 2, nama: 'Toko Elektronik', email: 'seller@ziid.id', password: 'seller123', role: 'penjual', telepon: '082222222222', avatar: 'https://ui-avatars.com/api/?name=Toko+Elektronik&background=0d9488&color=fff' },
  { id: 3, nama: 'Budi Santoso',   email: 'budi@email.com',  password: 'budi1234',  role: 'pembeli', telepon: '083333333333', avatar: 'https://ui-avatars.com/api/?name=Budi+Santoso&background=ea580c&color=fff' },
];

const seedAccounts = () => {
  const existing = JSON.parse(localStorage.getItem('ziid-accounts') || '[]');
  if (existing.length === 0) {
    localStorage.setItem('ziid-accounts', JSON.stringify(DEMO_ACCOUNTS));
  }
};

/* ─── Validation helpers ─── */
const validate = (email, password) => {
  const errs = {};
  if (!email.trim())                       errs.email    = 'Email wajib diisi';
  else if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) errs.email = 'Format email tidak valid';
  if (!password)                           errs.password = 'Password wajib diisi';
  else if (password.length < 6)           errs.password = 'Password minimal 6 karakter';
  return errs;
};

/* ─── Field component ─── */
function Field({ label, error, touched, children }) {
  return (
    <div className="form-control space-y-1.5">
      <label className="label py-0">
        <span className="label-text font-bold text-sm text-base-content/80">{label}</span>
      </label>
      {children}
      <div className={`text-xs font-semibold flex items-center gap-1 transition-all duration-300 ${touched && error ? 'text-error opacity-100 max-h-6' : 'opacity-0 max-h-0'}`}>
        {touched && error && <><AlertCircle className="w-3.5 h-3.5 flex-shrink-0" />{error}</>}
      </div>
    </div>
  );
}

export default function Login() {
  seedAccounts();

  const navigate = useNavigate();
  const location = useLocation();
  const { login, loading, error, clearError, isAuthenticated } = useAuth();

  const [form, setForm]       = useState({ email: '', password: '' });
  const [touched, setTouched] = useState({});
  const [showPass, setShowPass] = useState(false);

  const from = location.state?.from?.pathname || '/';

  // Redirect if already logged in
  useEffect(() => {
    if (isAuthenticated) navigate(from, { replace: true });
  }, [isAuthenticated]);

  useEffect(() => { clearError(); }, []);

  const errs = validate(form.email, form.password);
  const isValid = Object.keys(errs).length === 0;

  const handleChange = (field) => (e) => {
    setForm(prev => ({ ...prev, [field]: e.target.value }));
    clearError();
  };

  const handleBlur = (field) => () =>
    setTouched(prev => ({ ...prev, [field]: true }));

  const handleSubmit = async (e) => {
    e.preventDefault();
    setTouched({ email: true, password: true });
    if (!isValid) return;

    const ok = await login(form.email, form.password);
    if (ok) navigate(from, { replace: true });
  };

  const fillDemo = (acc) => {
    setForm({ email: acc.email, password: acc.password });
    setTouched({});
    clearError();
  };

  const roleColors = { admin: 'badge-error', penjual: 'badge-success', pembeli: 'badge-primary' };

  return (
    <div className="min-h-[88vh] flex items-center justify-center animate-fade-in py-10 px-4">
      <div className="w-full max-w-md space-y-5">

        {/* Card */}
        <div className="bg-base-100 border border-base-200 rounded-3xl shadow-2xl overflow-hidden">

          {/* Top gradient bar */}
          <div className="h-1.5 bg-gradient-to-r from-primary via-secondary to-accent" />

          <div className="p-8 space-y-7">
            {/* Logo */}
            <div className="text-center space-y-3">
              <div className="inline-flex p-4 bg-gradient-to-tr from-primary to-secondary rounded-2xl shadow-xl shadow-primary/30">
                <Smartphone className="w-8 h-8 text-white" />
              </div>
              <div>
                <h1 className="text-2xl font-black bg-gradient-to-r from-primary to-secondary bg-clip-text text-transparent">
                  ZIID PONSEL
                </h1>
                <p className="text-base-content/50 text-sm mt-1">Masuk ke akun Anda</p>
              </div>
            </div>

            {/* Global error */}
            {error && (
              <div className="alert bg-error/10 border border-error/30 text-error rounded-2xl py-3 px-4 flex gap-3 items-center">
                <AlertCircle className="w-5 h-5 flex-shrink-0" />
                <span className="text-sm font-semibold">{error}</span>
              </div>
            )}

            {/* Form */}
            <form onSubmit={handleSubmit} className="space-y-4" noValidate>

              <Field label="Email" error={errs.email} touched={touched.email}>
                <div className="relative">
                  <input
                    type="email"
                    placeholder="email@contoh.com"
                    value={form.email}
                    onChange={handleChange('email')}
                    onBlur={handleBlur('email')}
                    className={`input input-bordered w-full pl-11 rounded-xl transition-all duration-300 ${touched.email && errs.email ? 'input-error' : touched.email && !errs.email ? 'input-success' : 'focus:input-primary'}`}
                  />
                  <Mail className="w-4 h-4 absolute left-4 top-1/2 -translate-y-1/2 text-base-content/40" />
                  {touched.email && !errs.email && (
                    <CheckCircle className="w-4 h-4 absolute right-4 top-1/2 -translate-y-1/2 text-success" />
                  )}
                </div>
              </Field>

              <Field label="Password" error={errs.password} touched={touched.password}>
                <div className="relative">
                  <input
                    type={showPass ? 'text' : 'password'}
                    placeholder="••••••••"
                    value={form.password}
                    onChange={handleChange('password')}
                    onBlur={handleBlur('password')}
                    className={`input input-bordered w-full pl-11 pr-12 rounded-xl transition-all duration-300 ${touched.password && errs.password ? 'input-error' : touched.password && !errs.password ? 'input-success' : 'focus:input-primary'}`}
                  />
                  <Lock className="w-4 h-4 absolute left-4 top-1/2 -translate-y-1/2 text-base-content/40" />
                  <button type="button" onClick={() => setShowPass(v => !v)}
                    className="absolute right-4 top-1/2 -translate-y-1/2 text-base-content/40 hover:text-base-content transition-colors">
                    {showPass ? <EyeOff className="w-4 h-4" /> : <Eye className="w-4 h-4" />}
                  </button>
                </div>
                <div className="flex justify-end -mt-1">
                  <a href="#" className="text-xs text-primary font-bold hover:underline">Lupa Password?</a>
                </div>
              </Field>

              <button type="submit" disabled={loading}
                className="btn btn-primary w-full rounded-2xl font-black gap-2 shadow-lg shadow-primary/30 hover:shadow-primary/50 transition-shadow text-base mt-2">
                {loading
                  ? <><Loader2 className="w-5 h-5 animate-spin" /> Memproses...</>
                  : <><LogIn className="w-5 h-5" /> Masuk ke Akun</>}
              </button>
            </form>

            {/* Divider */}
            <div className="flex items-center gap-3">
              <div className="flex-1 h-px bg-base-200" />
              <span className="text-xs text-base-content/40 font-bold tracking-wider">DEMO CEPAT</span>
              <div className="flex-1 h-px bg-base-200" />
            </div>

            {/* Demo accounts */}
            <div className="space-y-2.5">
              {DEMO_ACCOUNTS.map(acc => (
                <button key={acc.id} onClick={() => fillDemo(acc)}
                  className="w-full flex items-center gap-3 p-3 bg-base-50 hover:bg-base-200 border border-base-200 hover:border-primary/30 rounded-2xl transition-all duration-300 group text-left">
                  <img src={acc.avatar} alt={acc.nama} className="w-9 h-9 rounded-xl flex-shrink-0" />
                  <div className="flex-1 min-w-0">
                    <p className="text-sm font-black line-clamp-1 group-hover:text-primary transition-colors">{acc.nama}</p>
                    <p className="text-xs text-base-content/50">{acc.email}</p>
                  </div>
                  <span className={`badge badge-sm font-bold border-none ${roleColors[acc.role]}`}>{acc.role}</span>
                </button>
              ))}
            </div>

            {/* Register link */}
            <p className="text-center text-sm text-base-content/60">
              Belum punya akun?{' '}
              <Link to="/register" className="text-primary font-black hover:underline inline-flex items-center gap-1">
                Daftar Sekarang <ArrowRight className="w-3.5 h-3.5" />
              </Link>
            </p>
          </div>
        </div>

        {/* Security note */}
        <div className="flex items-center justify-center gap-2 text-xs text-base-content/40 font-semibold">
          <ShieldCheck className="w-4 h-4" />
          <span>Data Anda dilindungi enkripsi SSL 256-bit</span>
        </div>
      </div>
    </div>
  );
}
