import React, { useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import {
  CheckCircle, CreditCard, MapPin, ChevronRight,
  Shield, Smartphone, Wallet, Building2, QrCode,
  Package, ArrowLeft, Loader2
} from 'lucide-react';
import { useCart } from '../contexts/CartContext';
import { useAuth } from '../contexts/AuthContext';

/* ─── Constants ─── */
const STEPS = ['Alamat', 'Pembayaran', 'Konfirmasi'];

const PAYMENT_METHODS = [
  { id: 'transfer', label: 'Transfer Bank', desc: 'BCA, BNI, BRI, Mandiri', icon: Building2, color: 'text-blue-600' },
  { id: 'va',       label: 'Virtual Account', desc: 'Bayar otomatis via VA', icon: CreditCard,  color: 'text-indigo-600' },
  { id: 'qris',     label: 'QRIS',            desc: 'Scan & bayar instan',   icon: QrCode,      color: 'text-green-600' },
  { id: 'ewallet',  label: 'E-Wallet',        desc: 'GoPay, OVO, Dana, ShopeePay', icon: Wallet, color: 'text-orange-500' },
  { id: 'cod',      label: 'COD',             desc: 'Bayar saat barang tiba',icon: Package,     color: 'text-yellow-600' },
];

const PROVINCES = [
  'Aceh','Bali','Banten','Bengkulu','DI Yogyakarta','DKI Jakarta',
  'Gorontalo','Jambi','Jawa Barat','Jawa Tengah','Jawa Timur',
  'Kalimantan Barat','Kalimantan Selatan','Kalimantan Tengah','Kalimantan Timur','Kalimantan Utara',
  'Kepulauan Bangka Belitung','Kepulauan Riau','Lampung','Maluku','Maluku Utara',
  'Nusa Tenggara Barat','Nusa Tenggara Timur','Papua','Papua Barat','Riau',
  'Sulawesi Barat','Sulawesi Selatan','Sulawesi Tengah','Sulawesi Tenggara','Sulawesi Utara',
  'Sumatera Barat','Sumatera Selatan','Sumatera Utara',
];

/* Save completed order to localStorage */
const saveOrder = (order) => {
  try {
    const orders = JSON.parse(localStorage.getItem('ziid-orders') || '[]');
    orders.unshift(order);
    localStorage.setItem('ziid-orders', JSON.stringify(orders));
  } catch { /* noop */ }
};

export default function Checkout() {
  const navigate = useNavigate();
  const { cartItems, totalItems, totalPrice, clearCart } = useCart();
  const { user } = useAuth();

  const [step, setStep]         = useState(0);
  const [payment, setPayment]   = useState('');
  const [loading, setLoading]   = useState(false);
  const [orderId, setOrderId]   = useState('');
  const [done, setDone]         = useState(false);

  const [addr, setAddr] = useState({
    nama: '', telepon: '', alamat: '', kecamatan: '',
    kota: '', provinsi: '', kodePos: '', catatan: '',
  });
  const [addrErrors, setAddrErrors] = useState({});

  const shipping = 0;
  const grandTotal = totalPrice + shipping;

  /* ─── Helpers ─── */
  const handleAddr = (e) => {
    const { name, value } = e.target;
    setAddr(prev => ({ ...prev, [name]: value }));
    if (addrErrors[name]) setAddrErrors(prev => ({ ...prev, [name]: '' }));
  };

  const validateAddr = () => {
    const errors = {};
    if (!addr.nama.trim())     errors.nama     = 'Nama wajib diisi';
    if (!addr.telepon.trim())  errors.telepon  = 'Nomor HP wajib diisi';
    if (!addr.alamat.trim())   errors.alamat   = 'Alamat wajib diisi';
    if (!addr.kota.trim())     errors.kota     = 'Kota wajib diisi';
    if (!addr.provinsi)        errors.provinsi = 'Provinsi wajib dipilih';
    if (!addr.kodePos.trim())  errors.kodePos  = 'Kode pos wajib diisi';
    return errors;
  };

  const goNext = () => {
    if (step === 0) {
      const errs = validateAddr();
      if (Object.keys(errs).length) { setAddrErrors(errs); return; }
    }
    if (step === 1 && !payment) return;
    setStep(s => s + 1);
  };

  const handleOrder = async () => {
    setLoading(true);
    await new Promise(r => setTimeout(r, 1500)); // simulate processing

    const newOrderId = `ZD-${Math.floor(Math.random() * 900000 + 100000)}`;
    const order = {
      id: newOrderId,
      userId: user?.id || 'guest',
      userEmail: user?.email || '',
      items: cartItems,
      totalItems,
      totalPrice: grandTotal,
      alamat: addr,
      payment: PAYMENT_METHODS.find(p => p.id === payment)?.label,
      status: 'Menunggu Pembayaran',
      createdAt: new Date().toISOString(),
    };

    saveOrder(order);
    clearCart();
    setOrderId(newOrderId);
    setLoading(false);
    setDone(true);
  };

  /* ─── Empty cart redirect ─── */
  if (cartItems.length === 0 && !done) {
    return (
      <div className="min-h-[60vh] flex flex-col items-center justify-center text-center gap-6 animate-fade-in">
        <div className="text-7xl">🛒</div>
        <div>
          <h2 className="text-2xl font-black">Keranjang Kosong</h2>
          <p className="text-base-content/50 mt-2 text-sm">Tambahkan produk dulu sebelum checkout.</p>
        </div>
        <Link to="/products" className="btn btn-primary rounded-2xl font-bold px-8">Lihat Produk</Link>
      </div>
    );
  }

  /* ─── Success State ─── */
  if (done) {
    return (
      <div className="max-w-lg mx-auto text-center space-y-8 py-16 animate-fade-in">
        <div className="relative inline-block">
          <div className="w-28 h-28 bg-success/10 rounded-full flex items-center justify-center mx-auto">
            <CheckCircle className="w-16 h-16 text-success" />
          </div>
          <div className="absolute inset-0 rounded-full border-4 border-success/20 animate-ping" />
        </div>
        <div>
          <h2 className="text-3xl font-black text-success">Pesanan Berhasil!</h2>
          <p className="text-base-content/60 mt-2 leading-relaxed">
            Terima kasih! Pesanan Anda sedang diproses.<br />Estimasi tiba 1–3 hari kerja.
          </p>
        </div>

        <div className="bg-base-100 border border-base-200 rounded-3xl p-6 space-y-4 text-left shadow-md">
          <h3 className="font-black text-center text-base-content/70 text-sm uppercase tracking-widest">Detail Pesanan</h3>
          <div className="space-y-3">
            {[
              { label: 'No. Pesanan',      val: <span className="font-mono font-black text-primary">{orderId}</span> },
              { label: 'Total Bayar',      val: `Rp ${grandTotal.toLocaleString('id-ID')}` },
              { label: 'Metode Bayar',     val: PAYMENT_METHODS.find(p => p.id === payment)?.label },
              { label: 'Penerima',         val: addr.nama },
              { label: 'Alamat',           val: `${addr.alamat}, ${addr.kota}, ${addr.provinsi} ${addr.kodePos}` },
            ].map(({ label, val }) => (
              <div key={label} className="flex justify-between items-start gap-4 text-sm">
                <span className="text-base-content/50 flex-shrink-0">{label}</span>
                <span className="font-bold text-right">{val}</span>
              </div>
            ))}
          </div>
        </div>

        <div className="flex flex-col gap-3">
          <Link to="/transactions" className="btn btn-primary rounded-2xl font-bold shadow-lg shadow-primary/30">
            Lacak Pesanan
          </Link>
          <Link to="/products" className="btn btn-ghost rounded-2xl font-semibold">
            Lanjut Belanja
          </Link>
        </div>
      </div>
    );
  }

  const selectedPayment = PAYMENT_METHODS.find(p => p.id === payment);

  return (
    <div className="max-w-4xl mx-auto animate-fade-in space-y-8">

      {/* Header */}
      <div>
        <button onClick={() => navigate(-1)} className="flex items-center gap-2 text-sm text-base-content/50 hover:text-primary transition-colors mb-4 font-medium">
          <ArrowLeft className="w-4 h-4" /> Kembali
        </button>
        <h1 className="text-3xl font-black tracking-tight">Checkout</h1>
        <p className="text-base-content/60 text-sm mt-1">Selesaikan pesanan Anda</p>
      </div>

      {/* Stepper */}
      <div className="flex items-center gap-2">
        {STEPS.map((s, i) => (
          <React.Fragment key={s}>
            <div className={`flex items-center gap-2.5 ${i <= step ? 'text-primary' : 'text-base-content/30'}`}>
              <div className={`w-9 h-9 rounded-full flex items-center justify-center text-sm font-black border-2 transition-all duration-300 ${
                i < step ? 'bg-primary border-primary text-primary-content shadow-md shadow-primary/30'
                : i === step ? 'border-primary text-primary bg-primary/10'
                : 'border-base-300 text-base-content/30'
              }`}>
                {i < step ? <CheckCircle className="w-5 h-5" /> : i + 1}
              </div>
              <span className="text-sm font-black hidden sm:block">{s}</span>
            </div>
            {i < STEPS.length - 1 && (
              <div className={`flex-1 h-1 rounded-full transition-all duration-500 ${i < step ? 'bg-primary' : 'bg-base-200'}`} />
            )}
          </React.Fragment>
        ))}
      </div>

      <div className="grid md:grid-cols-5 gap-8">

        {/* ─── Main Form ─── */}
        <div className="md:col-span-3 space-y-6">

          {/* Step 0: Alamat */}
          {step === 0 && (
            <div className="bg-base-100 border border-base-200 rounded-3xl p-6 shadow-sm space-y-5">
              <div className="flex items-center gap-3">
                <div className="w-10 h-10 bg-primary/10 rounded-2xl flex items-center justify-center">
                  <MapPin className="w-5 h-5 text-primary" />
                </div>
                <h2 className="font-black text-xl">Alamat Pengiriman</h2>
              </div>

              <div className="grid grid-cols-2 gap-4">
                {/* Nama */}
                <div className="form-control col-span-2">
                  <label className="label pb-1"><span className="label-text font-bold text-sm">Nama Penerima <span className="text-error">*</span></span></label>
                  <input name="nama" type="text" value={addr.nama} onChange={handleAddr}
                    placeholder="Nama lengkap penerima"
                    className={`input input-bordered w-full rounded-xl ${addrErrors.nama ? 'input-error' : 'focus:input-primary'}`} />
                  {addrErrors.nama && <p className="text-error text-xs mt-1 font-semibold">{addrErrors.nama}</p>}
                </div>

                {/* Telepon */}
                <div className="form-control col-span-2">
                  <label className="label pb-1"><span className="label-text font-bold text-sm">Nomor HP <span className="text-error">*</span></span></label>
                  <input name="telepon" type="tel" value={addr.telepon} onChange={handleAddr}
                    placeholder="08xxxxxxxxxx"
                    className={`input input-bordered w-full rounded-xl ${addrErrors.telepon ? 'input-error' : 'focus:input-primary'}`} />
                  {addrErrors.telepon && <p className="text-error text-xs mt-1 font-semibold">{addrErrors.telepon}</p>}
                </div>

                {/* Alamat */}
                <div className="form-control col-span-2">
                  <label className="label pb-1"><span className="label-text font-bold text-sm">Alamat Lengkap <span className="text-error">*</span></span></label>
                  <textarea name="alamat" value={addr.alamat} onChange={handleAddr}
                    placeholder="Jalan, No. Rumah, RT/RW, Kelurahan..."
                    rows={3}
                    className={`textarea textarea-bordered w-full rounded-xl resize-none ${addrErrors.alamat ? 'textarea-error' : 'focus:textarea-primary'}`} />
                  {addrErrors.alamat && <p className="text-error text-xs mt-1 font-semibold">{addrErrors.alamat}</p>}
                </div>

                {/* Kecamatan */}
                <div className="form-control col-span-2 sm:col-span-1">
                  <label className="label pb-1"><span className="label-text font-bold text-sm">Kecamatan</span></label>
                  <input name="kecamatan" type="text" value={addr.kecamatan} onChange={handleAddr}
                    placeholder="Kecamatan"
                    className="input input-bordered w-full rounded-xl" />
                </div>

                {/* Kota */}
                <div className="form-control col-span-2 sm:col-span-1">
                  <label className="label pb-1"><span className="label-text font-bold text-sm">Kota/Kabupaten <span className="text-error">*</span></span></label>
                  <input name="kota" type="text" value={addr.kota} onChange={handleAddr}
                    placeholder="Kota / Kabupaten"
                    className={`input input-bordered w-full rounded-xl ${addrErrors.kota ? 'input-error' : ''}`} />
                  {addrErrors.kota && <p className="text-error text-xs mt-1 font-semibold">{addrErrors.kota}</p>}
                </div>

                {/* Provinsi */}
                <div className="form-control col-span-2 sm:col-span-1">
                  <label className="label pb-1"><span className="label-text font-bold text-sm">Provinsi <span className="text-error">*</span></span></label>
                  <select name="provinsi" value={addr.provinsi} onChange={handleAddr}
                    className={`select select-bordered w-full rounded-xl ${addrErrors.provinsi ? 'select-error' : ''}`}>
                    <option value="">Pilih Provinsi</option>
                    {PROVINCES.map(p => <option key={p} value={p}>{p}</option>)}
                  </select>
                  {addrErrors.provinsi && <p className="text-error text-xs mt-1 font-semibold">{addrErrors.provinsi}</p>}
                </div>

                {/* Kode Pos */}
                <div className="form-control col-span-2 sm:col-span-1">
                  <label className="label pb-1"><span className="label-text font-bold text-sm">Kode Pos <span className="text-error">*</span></span></label>
                  <input name="kodePos" type="text" value={addr.kodePos} onChange={handleAddr}
                    placeholder="12345" maxLength={5}
                    className={`input input-bordered w-full rounded-xl ${addrErrors.kodePos ? 'input-error' : ''}`} />
                  {addrErrors.kodePos && <p className="text-error text-xs mt-1 font-semibold">{addrErrors.kodePos}</p>}
                </div>

                {/* Catatan */}
                <div className="form-control col-span-2">
                  <label className="label pb-1"><span className="label-text font-bold text-sm">Catatan untuk Kurir</span></label>
                  <input name="catatan" type="text" value={addr.catatan} onChange={handleAddr}
                    placeholder="Contoh: Titip satpam, paket jangan dilipat, dll."
                    className="input input-bordered w-full rounded-xl" />
                </div>
              </div>
            </div>
          )}

          {/* Step 1: Pembayaran */}
          {step === 1 && (
            <div className="bg-base-100 border border-base-200 rounded-3xl p-6 shadow-sm space-y-5">
              <div className="flex items-center gap-3">
                <div className="w-10 h-10 bg-secondary/10 rounded-2xl flex items-center justify-center">
                  <CreditCard className="w-5 h-5 text-secondary" />
                </div>
                <h2 className="font-black text-xl">Metode Pembayaran</h2>
              </div>

              <div className="space-y-3">
                {PAYMENT_METHODS.map(pm => {
                  const Icon = pm.icon;
                  return (
                    <label key={pm.id}
                      className={`flex items-center gap-4 p-4 rounded-2xl border-2 cursor-pointer transition-all duration-300 ${
                        payment === pm.id
                          ? 'border-primary bg-primary/5 shadow-md shadow-primary/10'
                          : 'border-base-200 hover:border-primary/30 hover:bg-base-50'
                      }`}>
                      <input type="radio" name="payment" value={pm.id}
                        checked={payment === pm.id}
                        onChange={() => setPayment(pm.id)}
                        className="radio radio-primary" />
                      <div className={`w-10 h-10 rounded-xl bg-base-200 flex items-center justify-center flex-shrink-0`}>
                        <Icon className={`w-5 h-5 ${pm.color}`} />
                      </div>
                      <div className="flex-1">
                        <p className="font-black text-sm">{pm.label}</p>
                        <p className="text-xs text-base-content/50">{pm.desc}</p>
                      </div>
                      {payment === pm.id && (
                        <CheckCircle className="w-5 h-5 text-primary flex-shrink-0" />
                      )}
                    </label>
                  );
                })}
              </div>

              {!payment && (
                <p className="text-warning text-xs font-semibold text-center">Pilih salah satu metode pembayaran untuk melanjutkan</p>
              )}
            </div>
          )}

          {/* Step 2: Konfirmasi */}
          {step === 2 && (
            <div className="space-y-5">
              {/* Alamat summary */}
              <div className="bg-base-100 border border-base-200 rounded-3xl p-6 shadow-sm space-y-4">
                <div className="flex items-center justify-between">
                  <div className="flex items-center gap-3">
                    <div className="w-9 h-9 bg-primary/10 rounded-xl flex items-center justify-center">
                      <MapPin className="w-4 h-4 text-primary" />
                    </div>
                    <h3 className="font-black">Alamat Pengiriman</h3>
                  </div>
                  <button onClick={() => setStep(0)} className="text-xs text-primary font-bold hover:underline">Ubah</button>
                </div>
                <div className="bg-base-50 rounded-2xl p-4 space-y-1 border border-base-200">
                  <p className="font-black">{addr.nama} <span className="text-base-content/50 font-normal">({addr.telepon})</span></p>
                  <p className="text-sm text-base-content/70 leading-relaxed">
                    {addr.alamat}{addr.kecamatan && `, ${addr.kecamatan}`}, {addr.kota}, {addr.provinsi} {addr.kodePos}
                  </p>
                  {addr.catatan && <p className="text-xs text-base-content/50 italic mt-2">📝 {addr.catatan}</p>}
                </div>
              </div>

              {/* Pembayaran summary */}
              <div className="bg-base-100 border border-base-200 rounded-3xl p-6 shadow-sm space-y-4">
                <div className="flex items-center justify-between">
                  <div className="flex items-center gap-3">
                    <div className="w-9 h-9 bg-secondary/10 rounded-xl flex items-center justify-center">
                      <CreditCard className="w-4 h-4 text-secondary" />
                    </div>
                    <h3 className="font-black">Metode Pembayaran</h3>
                  </div>
                  <button onClick={() => setStep(1)} className="text-xs text-primary font-bold hover:underline">Ubah</button>
                </div>
                {selectedPayment && (
                  <div className="flex items-center gap-3 bg-primary/5 border border-primary/20 rounded-2xl p-4">
                    {React.createElement(selectedPayment.icon, { className: `w-6 h-6 ${selectedPayment.color}` })}
                    <div>
                      <p className="font-black text-sm">{selectedPayment.label}</p>
                      <p className="text-xs text-base-content/50">{selectedPayment.desc}</p>
                    </div>
                  </div>
                )}
              </div>

              {/* Produk */}
              <div className="bg-base-100 border border-base-200 rounded-3xl p-6 shadow-sm space-y-4">
                <div className="flex items-center gap-3">
                  <div className="w-9 h-9 bg-accent/10 rounded-xl flex items-center justify-center">
                    <Smartphone className="w-4 h-4 text-accent" />
                  </div>
                  <h3 className="font-black">Produk ({totalItems} item)</h3>
                </div>
                <div className="space-y-3">
                  {cartItems.map(item => (
                    <div key={item.id} className="flex items-center gap-4 py-3 border-b border-base-200 last:border-0">
                      <img src={item.gambar} alt={item.nama} className="w-14 h-14 rounded-xl object-cover flex-shrink-0 bg-base-200" />
                      <div className="flex-1 min-w-0">
                        <p className="font-bold text-sm leading-tight text-base-content/90 line-clamp-2">{item.nama || item.name}</p>
                        <p className="text-xs text-base-content/50 mt-0.5">{item.qty}x @ Rp {(item.harga || item.price || 0).toLocaleString('id-ID')}</p>
                      </div>
                      <p className="font-black text-primary ml-4">
                        Rp {((item.harga || item.price || 0) * item.qty).toLocaleString('id-ID')}
                      </p>
                    </div>
                  ))}
                </div>
              </div>

              {/* Security note */}
              <div className="flex items-center gap-3 bg-success/5 border border-success/20 rounded-2xl p-4">
                <Shield className="w-5 h-5 text-success flex-shrink-0" />
                <p className="text-sm text-success font-semibold">Transaksi Anda dilindungi enkripsi SSL 256-bit</p>
              </div>
            </div>
          )}

          {/* Navigation Buttons */}
          <div className="flex gap-3">
            {step > 0 && (
              <button onClick={() => setStep(s => s - 1)}
                className="btn btn-ghost border border-base-300 rounded-2xl flex-1 font-bold">
                <ArrowLeft className="w-4 h-4" /> Kembali
              </button>
            )}
            {step < STEPS.length - 1 ? (
              <button onClick={goNext}
                className="btn btn-primary rounded-2xl flex-1 gap-2 font-black shadow-lg shadow-primary/30">
                Lanjut <ChevronRight className="w-4 h-4" />
              </button>
            ) : (
              <button onClick={handleOrder} disabled={loading}
                className="btn btn-success rounded-2xl flex-1 font-black text-white shadow-lg shadow-success/30 gap-2">
                {loading ? (
                  <><Loader2 className="w-5 h-5 animate-spin" /> Memproses...</>
                ) : (
                  <><CreditCard className="w-5 h-5" /> Bayar Sekarang</>
                )}
              </button>
            )}
          </div>
        </div>

        {/* ─── Order Summary Sidebar ─── */}
        <div className="md:col-span-2">
          <div className="bg-base-100 border border-base-200 rounded-3xl p-5 shadow-sm sticky top-24 space-y-5">
            <h3 className="font-black text-base flex items-center gap-2">
              <Package className="w-5 h-5 text-primary" /> Ringkasan
            </h3>

            <div className="space-y-3 max-h-64 overflow-y-auto">
              {cartItems.map(item => (
                <div key={item.id} className="flex justify-between text-sm">
                  <span className="text-base-content/70">{item.nama || item.name} ×{item.qty}</span>
                  <span className="font-semibold">
                    Rp {((item.harga || item.price || 0) * item.qty).toLocaleString('id-ID')}
                  </span>
                </div>
              ))}
            </div>

            <div className="border-t border-base-200 pt-4 space-y-2.5 text-sm">
              <div className="flex justify-between">
                <span className="text-base-content/60">Subtotal ({totalItems} item)</span>
                <span className="font-semibold">Rp {totalPrice.toLocaleString('id-ID')}</span>
              </div>
              <div className="flex justify-between">
                <span className="text-base-content/60">Ongkos Kirim</span>
                <span className="font-bold text-success">Gratis</span>
              </div>
            </div>

            <div className="bg-primary/5 border border-primary/10 rounded-2xl p-4">
              <div className="flex justify-between items-center">
                <span className="font-black">Total Bayar</span>
                <span className="text-xl font-black text-primary">Rp {grandTotal.toLocaleString('id-ID')}</span>
              </div>
            </div>
          </div>
        </div>

      </div>
    </div>
  );
}
