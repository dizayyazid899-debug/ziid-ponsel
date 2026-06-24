import React, { useState } from 'react';
import { User, Mail, Phone, MapPin, Shield, Bell, LogOut, Camera, Star, ShoppingBag, Heart } from 'lucide-react';
import { useAuth } from '../contexts/AuthContext';
import { useNavigate } from 'react-router-dom';

const tabs = ['Profil', 'Keamanan', 'Notifikasi'];

export default function Profile() {
  const { user, logout } = useAuth();
  const navigate = useNavigate();
  const [activeTab, setActiveTab] = useState('Profil');
  const [form, setForm] = useState({ 
    name: user?.nama || user?.name || 'Ahmad Ziid', 
    email: user?.email || 'ahmad@ziid.com', 
    phone: user?.telepon || '081234567890', 
    address: 'Jl. Merdeka No. 10, Jakarta Pusat' 
  });
  const [saved, setSaved] = useState(false);

  const handleSave = () => {
    setSaved(true);
    setTimeout(() => setSaved(false), 2000);
  };

  const handleLogout = () => {
    logout();
    navigate('/login');
  };

  return (
    <div className="animate-fade-in space-y-8">
      {/* Hero Banner */}
      <div className="relative h-40 bg-gradient-to-r from-primary via-secondary to-accent rounded-3xl overflow-hidden">
        <div className="absolute inset-0 opacity-30">
          <div className="absolute top-0 left-1/4 w-40 h-40 bg-white rounded-full blur-3xl" />
          <div className="absolute bottom-0 right-1/4 w-32 h-32 bg-white rounded-full blur-2xl" />
        </div>
        <div className="absolute bottom-0 left-8 translate-y-1/2 flex items-end gap-4">
          <div className="relative">
            <div className="w-24 h-24 rounded-full ring-4 ring-base-100 overflow-hidden bg-white shadow-xl flex items-center justify-center">
              {user?.avatar ? (
                <img src={user.avatar} alt="Avatar" className="w-full h-full object-cover" />
              ) : (
                <img src={`https://api.dicebear.com/7.x/avataaars/svg?seed=${form.name}&backgroundColor=b6e3f4`} alt="Avatar" className="w-full h-full" />
              )}
            </div>
            <button className="absolute bottom-0 right-0 btn btn-circle btn-xs btn-primary border-2 border-base-100">
              <Camera className="w-3 h-3" />
            </button>
          </div>
        </div>
      </div>

      {/* Profile Name */}
      <div className="pt-12 pl-2 flex flex-col sm:flex-row sm:items-end sm:justify-between gap-4">
        <div>
          <h1 className="text-2xl font-black">{form.name}</h1>
          <p className="text-base-content/50 text-sm">{form.email}</p>
          <div className="flex items-center gap-2 mt-2">
            <span className="badge badge-primary font-bold">Member Premium</span>
            <span className="text-xs text-base-content/40">Bergabung Jun 2024</span>
          </div>
        </div>
        <div className="flex gap-4">
          {[{ icon: ShoppingBag, label: 'Pesanan', val: 12 }, { icon: Heart, label: 'Wishlist', val: 8 }, { icon: Star, label: 'Ulasan', val: 5 }].map(({ icon: Icon, label, val }) => (
            <div key={label} className="text-center">
              <p className="text-2xl font-black">{val}</p>
              <p className="text-xs text-base-content/50 font-medium">{label}</p>
            </div>
          ))}
        </div>
      </div>

      {/* Tabs */}
      <div className="tabs tabs-boxed bg-base-200 p-1 rounded-xl w-fit">
        {tabs.map(tab => (
          <button key={tab} onClick={() => setActiveTab(tab)}
            className={`tab rounded-lg font-semibold transition-all ${activeTab === tab ? 'tab-active bg-base-100 shadow-sm text-primary' : 'text-base-content/60'}`}>
            {tab}
          </button>
        ))}
      </div>

      {/* Tab Content */}
      {activeTab === 'Profil' && (
        <div className="grid md:grid-cols-2 gap-6">
          {[
            { icon: User, label: 'Nama Lengkap', field: 'name' },
            { icon: Mail, label: 'Email', field: 'email' },
            { icon: Phone, label: 'Nomor HP', field: 'phone' },
            { icon: MapPin, label: 'Alamat', field: 'address' },
          ].map(({ icon: Icon, label, field }) => (
            <div key={field} className="form-control">
              <label className="label gap-2">
                <Icon className="w-4 h-4 text-primary" />
                <span className="label-text font-semibold">{label}</span>
              </label>
              <input type="text" className="input input-bordered w-full focus:border-primary transition-all"
                value={form[field]} onChange={e => setForm({...form, [field]: e.target.value})} />
            </div>
          ))}
          <div className="md:col-span-2 flex items-center gap-4">
            <button onClick={handleSave} className="btn btn-primary rounded-xl font-bold gap-2 px-8 shadow-lg shadow-primary/20">
              {saved ? 'Tersimpan ✓' : 'Simpan Perubahan'}
            </button>
            {saved && <span className="text-sm font-semibold text-success animate-fade-in">Profil berhasil diperbarui!</span>}
          </div>
        </div>
      )}

      {activeTab === 'Keamanan' && (
        <div className="max-w-md space-y-6">
          <div className="bg-base-100 border border-base-300/40 rounded-2xl p-6 shadow-sm space-y-4">
            <div className="flex items-center gap-3">
              <div className="p-2.5 bg-warning/10 rounded-xl"><Shield className="w-5 h-5 text-warning" /></div>
              <div>
                <h3 className="font-bold">Ubah Password</h3>
                <p className="text-xs text-base-content/50">Terakhir diubah 30 hari lalu</p>
              </div>
            </div>
            {['Password Saat Ini', 'Password Baru', 'Konfirmasi Password Baru'].map(label => (
              <div key={label} className="form-control">
                <label className="label"><span className="label-text text-sm font-semibold">{label}</span></label>
                <input type="password" placeholder="••••••••" className="input input-bordered w-full focus:border-primary" />
              </div>
            ))}
            <button className="btn btn-warning rounded-xl font-bold w-full text-white">Update Password</button>
          </div>
          <div className="bg-base-100 border border-base-300/40 rounded-2xl p-6 shadow-sm">
            <div className="flex items-center justify-between">
              <div>
                <h3 className="font-bold">Autentikasi 2 Faktor (2FA)</h3>
                <p className="text-sm text-base-content/50 mt-1">Tambahkan lapisan keamanan ekstra</p>
              </div>
              <input type="checkbox" className="toggle toggle-primary" />
            </div>
          </div>
        </div>
      )}

      {activeTab === 'Notifikasi' && (
        <div className="max-w-md space-y-4">
          {[
            { label: 'Notifikasi Pesanan', desc: 'Update status pesanan & pengiriman', checked: true },
            { label: 'Promo & Diskon', desc: 'Penawaran eksklusif dan flash sale', checked: true },
            { label: 'Produk Baru', desc: 'Launching smartphone terbaru', checked: false },
            { label: 'Notifikasi Email', desc: 'Terima semua notifikasi via email', checked: true },
          ].map(({ label, desc, checked }) => (
            <div key={label} className="bg-base-100 border border-base-300/40 rounded-2xl p-5 shadow-sm flex items-center justify-between">
              <div className="flex items-center gap-3">
                <div className="p-2 bg-primary/10 rounded-lg"><Bell className="w-4 h-4 text-primary" /></div>
                <div>
                  <p className="font-semibold text-sm">{label}</p>
                  <p className="text-xs text-base-content/50">{desc}</p>
                </div>
              </div>
              <input type="checkbox" className="toggle toggle-primary" defaultChecked={checked} />
            </div>
          ))}
        </div>
      )}

      {/* Logout */}
      <div className="pt-4 border-t border-base-300/40">
        <button onClick={handleLogout} className="btn btn-ghost text-error gap-2 rounded-xl hover:bg-error/10">
          <LogOut className="w-4 h-4" /> Keluar dari Akun
        </button>
      </div>
    </div>
  );
}
