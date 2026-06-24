import React, { useState, useEffect } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import {
  Eye, EyeOff, UserPlus, ArrowLeft, ShieldCheck,
  Mail, Lock, User, Phone, AlertCircle, CheckCircle,
  Loader2, Smartphone, Store, Shield, ShoppingBag
} from 'lucide-react';
import { useAuth } from '../contexts/AuthContext';

/* ─── Role definitions ─── */
const ROLES = [
  {
    id: 'pembeli',
    label: 'Pembeli',
    desc: 'Cari dan beli smartphone impian',
    icon: ShoppingBag,
    gradient: 'from-primary to-blue-600',
    ring: 'ring-primary',
    badge: 'badge-primary',
  },
  {
    id: 'penjual',
    label: 'Penjual',
    desc: 'Jual smartphone Anda di platform kami',
    icon: Store,
    gradient: 'from-teal-500 to-emerald-600',
    ring: 'ring-teal-500',
    badge: 'badge-success',
  },
  {
    id: 'admin',
    label: 'Admin',
    desc: 'Kelola platform ZIID PONSEL',
    icon: Shield,
    gradient: 'from-violet-600 to-purple-700',
    ring: 'ring-violet-500',
    badge: 'badge-error',
  },
];

/* ─── Password strength ─── */
const getStrength = (pw) => {
  let score = 0;
  if (pw.length >= 8)               score++;
  if (/[A-Z]/.test(pw))            score++;
  if (/[0-9]/.test(pw))            score++;
  if (/[^A-Za-z0-9]/.test(pw))    score++;
  return score; // 0–4
};
const strengthLabel  = ['', 'Lemah', 'Cukup', 'Kuat', 'Sangat Kuat'];
const strengthColor  = ['', 'bg-error', 'bg-warning', 'bg-info', 'bg-success'];
const strengthText   = ['', 'text-error', 'text-warning', 'text-info', 'text-success'];

/* ─── Validation ─── */
const validate = (form) => {
  const e = {};
  if (!form.nama.trim())                        e.nama     = 'Nama lengkap wajib diisi';
  else if (form.nama.trim().length < 3)         e.nama     = 'Nama minimal 3 karakter';

  if (!form.email.trim())                       e.email    = 'Email wajib diisi';
  else if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(form.email)) e.email = 'Format email tidak valid';

  if (!form.telepon.trim())                     e.telepon  = 'Nomor HP wajib diisi';
  else if (!/^(08|62)\d{8,11}$/.test(form.telepon.replace(/\s/g, ''))) e.telepon = 'Format HP tidak valid (08xxxxxxxxxx)';

  if (!form.password)                           e.password = 'Password wajib diisi';
  else if (form.password.length < 8)           e.password = 'Password minimal 8 karakter';
  else if (getStrength(form.password) < 2)     e.password = 'Password terlalu lemah';

  if (!form.confirm)                            e.confirm  = 'Konfirmasi password wajib diisi';
  else if (form.confirm !== form.password)      e.confirm  = 'Password tidak cocok';

  if (!form.role)                               e.role     = 'Pilih tipe akun';
  if (!form.agree)                              e.agree    = 'Anda harus menyetujui syarat & ketentuan';

  return e;
};

/* ─── Reusable Field ─── */
function Field({ label, error, touched, required, children }) {
  return (
    <div className="form-control space-y-1">
      <label className="label py-0">
        <span className="label-text font-bold text-sm text-base-content/80">
          {label} {required && <span className="text-error">*</span>}
        </span>
      </label>
      {children}
      <div className={`text-xs font-semibold flex items-center gap-1 transition-all duration-300 overflow-hidden ${touched && error ? 'text-error opacity-100 max-h-5' : 'opacity-0 max-h-0'}`}>
        {touched && error && <><AlertCircle className="w-3.5 h-3.5 flex-shrink-0 inline" />{error}</>}
      </div>
    </div>
  );
}

export default function Register() {
  const navigate = useNavigate();
  const { register, loading, error, clearError, isAuthenticated } = useAuth();

  const [form, setForm]         = useState({ nama: '', email: '', telepon: '', password: '', confirm: '', role: 'pembeli', agree: false });
  const [touched, setTouched]   = useState({});
  const [showPass, setShowPass]   = useState(false);
  const [showConfirm, setShowConfirm] = useState(false);
  const [step, setStep]         = useState(0); // 0=info, 1=security

  useEffect(() => { if (isAuthenticated) navigate('/'); }, [isAuthenticated]);
  useEffect(() => { clearError(); }, []);

  const errs    = validate(form);
  const step0ok = !errs.nama && !errs.email && !errs.telepon && !errs.role && form.nama && form.email && form.telepon;
  const allOk   = Object.keys(errs).length === 0;
  const strength = getStrength(form.password);

  const handleChange = (field) => (e) => {
    const val = field === 'agree' ? e.target.checked : e.target.value;
    setForm(prev => ({ ...prev, [field]: val }));
    clearError();
  };

  const handleBlur = (field) => () =>
    setTouched(prev => ({ ...prev, [field]: true }));

  const touchStep0 = () =>
    setTouched(prev => ({ ...prev, nama: true, email: true, telepon: true, role: true }));

  const handleNext = () => {
    touchStep0();
    if (step0ok) setStep(1);
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setTouched({ nama: true, email: true, telepon: true, password: true, confirm: true, agree: true, role: true });
    if (!allOk) return;

    const ok = await register({ ...form });
    if (ok) navigate('/');
  };

  const inputClass = (field) =>
    `input input-bordered w-full pl-11 rounded-xl transition-all duration-300 ${
      touched[field] && errs[field]    ? 'input-error'
      : touched[field] && !errs[field] ? 'input-success'
      : 'focus:input-primary'
    }`;

  return (
    <div className="min-h-[88vh] flex items-center justify-center animate-fade-in py-10 px-4">
      <div className="w-full max-w-lg space-y-5">

        <div className="bg-base-100 border border-base-200 rounded-3xl shadow-2xl overflow-hidden">
          <div className="h-1.5 bg-gradient-to-r from-secondary via-primary to-accent" />

          <div className="p-8 space-y-7">

            {/* Header */}
            <div className="text-center space-y-3">
              <div className="inline-flex p-4 bg-gradient-to-tr from-secondary to-primary rounded-2xl shadow-xl shadow-secondary/30">
                <Smartphone className="w-8 h-8 text-white" />
              </div>
              <div>
                <h1 className="text-2xl font-black bg-gradient-to-r from-secondary to-primary bg-clip-text text-transparent">
                  Buat Akun Baru
                </h1>
                <p className="text-base-content/50 text-sm mt-1">Bergabung dengan ZIID PONSEL</p>
              </div>
            </div>

            {/* Step indicator */}
            <div className="flex items-center gap-3">
              {['Informasi Akun', 'Keamanan'].map((s, i) => (
                <React.Fragment key={s}>
                  <div className={`flex items-center gap-2 text-sm font-bold transition-colors ${i === step ? 'text-primary' : i < step ? 'text-success' : 'text-base-content/30'}`}>
                    <div className={`w-7 h-7 rounded-full flex items-center justify-center text-xs font-black border-2 transition-all ${
                      i < step ? 'bg-success border-success text-white'
                      : i === step ? 'border-primary text-primary bg-primary/10'
                      : 'border-base-300 text-base-content/30'
                    }`}>
                      {i < step ? <CheckCircle className="w-4 h-4" /> : i + 1}
                    </div>
                    <span className="hidden sm:block">{s}</span>
                  </div>
                  {i < 1 && <div className={`flex-1 h-1 rounded-full transition-all duration-500 ${step > 0 ? 'bg-success' : 'bg-base-200'}`} />}
                </React.Fragment>
              ))}
            </div>

            {/* Global error */}
            {error && (
              <div className="alert bg-error/10 border border-error/30 text-error rounded-2xl py-3 px-4 flex gap-3 items-center">
                <AlertCircle className="w-5 h-5 flex-shrink-0" />
                <span className="text-sm font-semibold">{error}</span>
              </div>
            )}

            <form onSubmit={handleSubmit} noValidate className="space-y-5">

              {/* ─── Step 0: Informasi ─── */}
              {step === 0 && (
                <div className="space-y-4">

                  {/* Role Picker */}
                  <div>
                    <label className="label py-0 mb-2">
                      <span className="label-text font-bold text-sm text-base-content/80">Tipe Akun <span className="text-error">*</span></span>
                    </label>
                    <div className="grid grid-cols-3 gap-3">
                      {ROLES.map(role => {
                        const Icon = role.icon;
                        const selected = form.role === role.id;
                        return (
                          <button key={role.id} type="button"
                            onClick={() => { setForm(p => ({ ...p, role: role.id })); setTouched(p => ({ ...p, role: true })); }}
                            className={`flex flex-col items-center gap-2 p-4 rounded-2xl border-2 cursor-pointer transition-all duration-300 ${
                              selected ? `border-transparent ring-2 ${role.ring} bg-base-200 shadow-md` : 'border-base-200 hover:border-base-300 hover:bg-base-50'
                            }`}>
                            <div className={`w-11 h-11 rounded-xl bg-gradient-to-br ${role.gradient} flex items-center justify-center shadow-md`}>
                              <Icon className="w-6 h-6 text-white" />
                            </div>
                            <span className={`text-xs font-black ${selected ? 'text-base-content' : 'text-base-content/60'}`}>{role.label}</span>
                          </button>
                        );
                      })}
                    </div>
                    {touched.role && errs.role && (
                      <p className="text-error text-xs font-semibold flex items-center gap-1 mt-1.5">
                        <AlertCircle className="w-3.5 h-3.5" />{errs.role}
                      </p>
                    )}
                    {form.role && (
                      <p className="text-xs text-base-content/50 text-center mt-2 font-medium">
                        {ROLES.find(r => r.id === form.role)?.desc}
                      </p>
                    )}
                  </div>

                  {/* Nama */}
                  <Field label="Nama Lengkap" error={errs.nama} touched={touched.nama} required>
                    <div className="relative">
                      <input type="text" placeholder="Nama lengkap Anda"
                        value={form.nama} onChange={handleChange('nama')} onBlur={handleBlur('nama')}
                        className={inputClass('nama')} />
                      <User className="w-4 h-4 absolute left-4 top-1/2 -translate-y-1/2 text-base-content/40" />
                      {touched.nama && !errs.nama && <CheckCircle className="w-4 h-4 absolute right-4 top-1/2 -translate-y-1/2 text-success" />}
                    </div>
                  </Field>

                  {/* Email */}
                  <Field label="Email" error={errs.email} touched={touched.email} required>
                    <div className="relative">
                      <input type="email" placeholder="email@contoh.com"
                        value={form.email} onChange={handleChange('email')} onBlur={handleBlur('email')}
                        className={inputClass('email')} />
                      <Mail className="w-4 h-4 absolute left-4 top-1/2 -translate-y-1/2 text-base-content/40" />
                      {touched.email && !errs.email && <CheckCircle className="w-4 h-4 absolute right-4 top-1/2 -translate-y-1/2 text-success" />}
                    </div>
                  </Field>

                  {/* Telepon */}
                  <Field label="Nomor HP" error={errs.telepon} touched={touched.telepon} required>
                    <div className="relative">
                      <input type="tel" placeholder="08xxxxxxxxxx"
                        value={form.telepon} onChange={handleChange('telepon')} onBlur={handleBlur('telepon')}
                        className={inputClass('telepon')} />
                      <Phone className="w-4 h-4 absolute left-4 top-1/2 -translate-y-1/2 text-base-content/40" />
                      {touched.telepon && !errs.telepon && <CheckCircle className="w-4 h-4 absolute right-4 top-1/2 -translate-y-1/2 text-success" />}
                    </div>
                  </Field>

                  <button type="button" onClick={handleNext}
                    className="btn btn-primary w-full rounded-2xl font-black gap-2 shadow-lg shadow-primary/30 text-base mt-2">
                    Lanjut ke Keamanan →
                  </button>
                </div>
              )}

              {/* ─── Step 1: Keamanan ─── */}
              {step === 1 && (
                <div className="space-y-4">
                  <button type="button" onClick={() => setStep(0)}
                    className="flex items-center gap-2 text-sm text-base-content/50 hover:text-primary transition-colors font-semibold">
                    <ArrowLeft className="w-4 h-4" /> Kembali
                  </button>

                  {/* Password */}
                  <Field label="Password" error={errs.password} touched={touched.password} required>
                    <div className="relative">
                      <input type={showPass ? 'text' : 'password'} placeholder="Min. 8 karakter"
                        value={form.password} onChange={handleChange('password')} onBlur={handleBlur('password')}
                        className={`${inputClass('password')} pr-12`} />
                      <Lock className="w-4 h-4 absolute left-4 top-1/2 -translate-y-1/2 text-base-content/40" />
                      <button type="button" onClick={() => setShowPass(v => !v)}
                        className="absolute right-4 top-1/2 -translate-y-1/2 text-base-content/40 hover:text-base-content transition-colors">
                        {showPass ? <EyeOff className="w-4 h-4" /> : <Eye className="w-4 h-4" />}
                      </button>
                    </div>

                    {/* Strength bar */}
                    {form.password && (
                      <div className="space-y-1.5 mt-1">
                        <div className="flex gap-1.5">
                          {[1, 2, 3, 4].map(i => (
                            <div key={i} className={`flex-1 h-1.5 rounded-full transition-all duration-500 ${i <= strength ? strengthColor[strength] : 'bg-base-200'}`} />
                          ))}
                        </div>
                        <p className={`text-xs font-bold ${strengthText[strength]}`}>
                          Kekuatan: {strengthLabel[strength]}
                        </p>
                        <ul className="text-xs text-base-content/50 space-y-0.5 mt-1">
                          {[
                            [form.password.length >= 8, 'Minimal 8 karakter'],
                            [/[A-Z]/.test(form.password), 'Huruf kapital (A-Z)'],
                            [/[0-9]/.test(form.password), 'Angka (0-9)'],
                            [/[^A-Za-z0-9]/.test(form.password), 'Karakter spesial (!@#$)'],
                          ].map(([ok, label]) => (
                            <li key={label} className={`flex items-center gap-1.5 ${ok ? 'text-success' : 'text-base-content/40'}`}>
                              <CheckCircle className={`w-3 h-3 ${ok ? 'opacity-100' : 'opacity-30'}`} /> {label}
                            </li>
                          ))}
                        </ul>
                      </div>
                    )}
                  </Field>

                  {/* Confirm */}
                  <Field label="Konfirmasi Password" error={errs.confirm} touched={touched.confirm} required>
                    <div className="relative">
                      <input type={showConfirm ? 'text' : 'password'} placeholder="Ulangi password"
                        value={form.confirm} onChange={handleChange('confirm')} onBlur={handleBlur('confirm')}
                        className={`${inputClass('confirm')} pr-12`} />
                      <Lock className="w-4 h-4 absolute left-4 top-1/2 -translate-y-1/2 text-base-content/40" />
                      <button type="button" onClick={() => setShowConfirm(v => !v)}
                        className="absolute right-4 top-1/2 -translate-y-1/2 text-base-content/40 hover:text-base-content transition-colors">
                        {showConfirm ? <EyeOff className="w-4 h-4" /> : <Eye className="w-4 h-4" />}
                      </button>
                    </div>
                  </Field>

                  {/* Terms */}
                  <label className={`flex items-start gap-3 cursor-pointer p-4 rounded-2xl border-2 transition-all ${form.agree ? 'border-primary bg-primary/5' : 'border-base-200 hover:border-primary/30'}`}>
                    <input type="checkbox" className="checkbox checkbox-primary mt-0.5 flex-shrink-0"
                      checked={form.agree} onChange={handleChange('agree')} />
                    <span className="text-sm text-base-content/70 leading-relaxed">
                      Saya menyetujui{' '}
                      <a href="#" className="text-primary font-bold hover:underline" onClick={e => e.stopPropagation()}>Syarat & Ketentuan</a>{' '}
                      dan{' '}
                      <a href="#" className="text-primary font-bold hover:underline" onClick={e => e.stopPropagation()}>Kebijakan Privasi</a>{' '}
                      ZIID PONSEL.
                    </span>
                  </label>
                  {touched.agree && errs.agree && (
                    <p className="text-error text-xs font-semibold flex items-center gap-1">
                      <AlertCircle className="w-3.5 h-3.5" />{errs.agree}
                    </p>
                  )}

                  <button type="submit" disabled={loading}
                    className="btn btn-primary w-full rounded-2xl font-black gap-2 shadow-lg shadow-primary/30 text-base mt-2">
                    {loading
                      ? <><Loader2 className="w-5 h-5 animate-spin" /> Membuat Akun...</>
                      : <><UserPlus className="w-5 h-5" /> Buat Akun</>}
                  </button>
                </div>
              )}
            </form>

            <p className="text-center text-sm text-base-content/60">
              Sudah punya akun?{' '}
              <Link to="/login" className="text-primary font-black hover:underline">Masuk di sini</Link>
            </p>
          </div>
        </div>

        <div className="flex items-center justify-center gap-2 text-xs text-base-content/40 font-semibold">
          <ShieldCheck className="w-4 h-4" />
          <span>Data Anda dilindungi enkripsi SSL 256-bit</span>
        </div>
      </div>
    </div>
  );
}
