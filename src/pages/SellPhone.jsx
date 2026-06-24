import React, { useState } from 'react';
import { Link } from 'react-router-dom';
import { Upload, Camera, CheckCircle, ArrowRight, Smartphone, Package, DollarSign } from 'lucide-react';

const brands = ['Apple', 'Samsung', 'Xiaomi', 'OPPO', 'Vivo', 'Realme', 'OnePlus', 'Lainnya'];
const conditions = [
  { value: 'like-new', label: 'Seperti Baru', desc: 'Tidak ada goresan, fungsi normal 100%', multiplier: 0.85 },
  { value: 'good', label: 'Baik', desc: 'Beberapa goresan ringan, fungsi normal', multiplier: 0.70 },
  { value: 'fair', label: 'Cukup', desc: 'Goresan terlihat, ada sedikit masalah minor', multiplier: 0.55 },
  { value: 'poor', label: 'Rusak Ringan', desc: 'Kerusakan terlihat, fungsi terbatas', multiplier: 0.35 },
];

const steps = ['Informasi HP', 'Foto & Kondisi', 'Estimasi Harga', 'Konfirmasi'];

export default function SellPhone() {
  const [step, setStep] = useState(0);
  const [form, setForm] = useState({ brand: '', model: '', storage: '', condition: '', name: '', phone: '', address: '' });
  const [submitted, setSubmitted] = useState(false);
  const [error, setError] = useState('');

  const estimatedPrice = form.condition
    ? Math.round(8000000 * conditions.find(c => c.value === form.condition)?.multiplier || 0)
    : null;

  const handleNext = () => {
    setError('');
    if (step === 0) {
      if (!form.brand || !form.model || !form.storage) return setError('Mohon lengkapi Merek, Model, dan Storage HP.');
    } else if (step === 1) {
      if (!form.condition) return setError('Pilih kondisi HP Anda.');
    }
    setStep(step + 1);
  };

  const handleSubmit = () => {
    setError('');
    if (!form.name || !form.phone || !form.address) return setError('Mohon lengkapi data kontak Anda.');
    setSubmitted(true);
  };

  if (submitted) {
    return (
      <div className="max-w-lg mx-auto text-center space-y-6 py-16 animate-fade-in">
        <div className="w-24 h-24 bg-success/10 rounded-full flex items-center justify-center mx-auto">
          <CheckCircle className="w-12 h-12 text-success" />
        </div>
        <div>
          <h2 className="text-2xl font-black">Pengajuan Berhasil!</h2>
          <p className="text-base-content/60 mt-2">Tim kami akan menghubungi Anda dalam 1×24 jam untuk verifikasi dan penjemputan HP.</p>
        </div>
        <div className="bg-success/5 border border-success/20 rounded-2xl p-6">
          <p className="text-sm text-base-content/60">Estimasi Harga Anda</p>
          <p className="text-4xl font-black text-success mt-1">Rp {estimatedPrice?.toLocaleString('id-ID') || '–'}</p>
          <p className="text-xs text-base-content/40 mt-2">*Harga final ditentukan setelah pengecekan fisik oleh teknisi</p>
        </div>
        <Link to="/" className="btn btn-primary w-full rounded-xl font-bold">Kembali ke Beranda</Link>
      </div>
    );
  }

  return (
    <div className="max-w-2xl mx-auto animate-fade-in space-y-8">
      {/* Header */}
      <div>
        <h1 className="text-3xl font-black tracking-tight">Jual HP Anda</h1>
        <p className="text-base-content/60 mt-1">Dapatkan harga terbaik untuk smartphone Anda dalam 3 langkah mudah</p>
      </div>

      {/* Steps Indicator */}
      <div className="flex items-center gap-2">
        {steps.map((s, i) => (
          <React.Fragment key={s}>
            <div className={`flex items-center gap-2 ${i <= step ? 'text-primary' : 'text-base-content/30'}`}>
              <div className={`w-8 h-8 rounded-full flex items-center justify-center text-xs font-bold border-2 transition-all ${i < step ? 'bg-primary border-primary text-white' : i === step ? 'border-primary text-primary' : 'border-base-300 text-base-content/30'}`}>
                {i < step ? '✓' : i + 1}
              </div>
              <span className="text-xs font-semibold hidden sm:block">{s}</span>
            </div>
            {i < steps.length - 1 && <div className={`flex-1 h-0.5 rounded transition-all ${i < step ? 'bg-primary' : 'bg-base-300'}`} />}
          </React.Fragment>
        ))}
      </div>

      {/* Step Content */}
      <div className="bg-base-100 border border-base-300/40 rounded-2xl p-8 shadow-sm space-y-6">
        {error && (
          <div className="alert alert-error text-white text-sm py-2 rounded-xl">
            {error}
          </div>
        )}

        {step === 0 && (
          <>
            <div className="flex items-center gap-3 mb-2">
              <div className="p-2.5 bg-primary/10 rounded-xl"><Smartphone className="w-5 h-5 text-primary" /></div>
              <h2 className="text-xl font-bold">Informasi HP</h2>
            </div>
            <div className="space-y-4">
              <div className="form-control">
                <label className="label"><span className="label-text font-semibold">Merek HP</span></label>
                <select className="select select-bordered w-full" value={form.brand} onChange={e => setForm({...form, brand: e.target.value})}>
                  <option value="">Pilih Merek</option>
                  {brands.map(b => <option key={b} value={b}>{b}</option>)}
                </select>
              </div>
              <div className="form-control">
                <label className="label"><span className="label-text font-semibold">Model HP</span></label>
                <input type="text" placeholder="Contoh: iPhone 13 Pro Max" className="input input-bordered w-full" value={form.model} onChange={e => setForm({...form, model: e.target.value})} />
              </div>
              <div className="form-control">
                <label className="label"><span className="label-text font-semibold">Kapasitas Storage</span></label>
                <select className="select select-bordered w-full" value={form.storage} onChange={e => setForm({...form, storage: e.target.value})}>
                  <option value="">Pilih Storage</option>
                  {['64 GB', '128 GB', '256 GB', '512 GB', '1 TB'].map(s => <option key={s} value={s}>{s}</option>)}
                </select>
              </div>
            </div>
          </>
        )}

        {step === 1 && (
          <>
            <div className="flex items-center gap-3 mb-2">
              <div className="p-2.5 bg-secondary/10 rounded-xl"><Camera className="w-5 h-5 text-secondary" /></div>
              <h2 className="text-xl font-bold">Foto & Kondisi</h2>
            </div>
            <div className="border-2 border-dashed border-base-300 rounded-2xl p-10 flex flex-col items-center gap-4 hover:border-primary/50 transition-colors cursor-pointer">
              <div className="p-4 bg-base-200 rounded-2xl"><Upload className="w-8 h-8 text-base-content/40" /></div>
              <div className="text-center">
                <p className="font-semibold">Upload Foto HP Anda</p>
                <p className="text-sm text-base-content/50">Foto depan, belakang, dan samping (maks. 5 foto)</p>
              </div>
              <button className="btn btn-outline btn-sm rounded-xl">Pilih Foto</button>
            </div>
            <div className="space-y-3">
              <p className="font-semibold text-sm">Kondisi HP</p>
              {conditions.map(c => (
                <label key={c.value} className={`flex items-center gap-4 p-4 rounded-xl border-2 cursor-pointer transition-all ${form.condition === c.value ? 'border-primary bg-primary/5' : 'border-base-300 hover:border-primary/30'}`}>
                  <input type="radio" name="condition" value={c.value} checked={form.condition === c.value} onChange={e => setForm({...form, condition: e.target.value})} className="radio radio-primary" />
                  <div>
                    <p className="font-bold text-sm">{c.label}</p>
                    <p className="text-xs text-base-content/50">{c.desc}</p>
                  </div>
                </label>
              ))}
            </div>
          </>
        )}

        {step === 2 && (
          <>
            <div className="flex items-center gap-3 mb-2">
              <div className="p-2.5 bg-accent/10 rounded-xl"><DollarSign className="w-5 h-5 text-accent" /></div>
              <h2 className="text-xl font-bold">Estimasi Harga</h2>
            </div>
            <div className="text-center py-8 space-y-4">
              <p className="text-base-content/60">Berdasarkan kondisi dan spesifikasi HP Anda</p>
              <div className="text-6xl font-black text-primary">Rp {estimatedPrice?.toLocaleString('id-ID')}</div>
              <p className="text-sm text-base-content/40">*Estimasi awal · Harga final ditentukan setelah pengecekan fisik</p>
              <div className="bg-info/5 border border-info/20 rounded-xl p-4 text-left space-y-2">
                <p className="text-sm font-semibold text-info">Detail Pengajuan</p>
                <p className="text-sm"><span className="text-base-content/50">Merek:</span> {form.brand || '–'}</p>
                <p className="text-sm"><span className="text-base-content/50">Model:</span> {form.model || '–'}</p>
                <p className="text-sm"><span className="text-base-content/50">Storage:</span> {form.storage || '–'}</p>
                <p className="text-sm"><span className="text-base-content/50">Kondisi:</span> {conditions.find(c => c.value === form.condition)?.label || '–'}</p>
              </div>
            </div>
          </>
        )}

        {step === 3 && (
          <>
            <div className="flex items-center gap-3 mb-2">
              <div className="p-2.5 bg-success/10 rounded-xl"><Package className="w-5 h-5 text-success" /></div>
              <h2 className="text-xl font-bold">Konfirmasi Pengajuan</h2>
            </div>
            <div className="space-y-4">
              <div className="form-control">
                <label className="label"><span className="label-text font-semibold">Nama Lengkap</span></label>
                <input type="text" placeholder="Nama Anda" className="input input-bordered w-full" value={form.name} onChange={e => setForm({...form, name: e.target.value})} />
              </div>
              <div className="form-control">
                <label className="label"><span className="label-text font-semibold">Nomor WhatsApp</span></label>
                <input type="tel" placeholder="08xxxxxxxxxx" className="input input-bordered w-full" value={form.phone} onChange={e => setForm({...form, phone: e.target.value})} />
              </div>
              <div className="form-control">
                <label className="label"><span className="label-text font-semibold">Alamat Penjemputan</span></label>
                <textarea className="textarea textarea-bordered w-full" placeholder="Masukkan alamat lengkap..." rows={3} value={form.address} onChange={e => setForm({...form, address: e.target.value})} />
              </div>
            </div>
          </>
        )}
      </div>

      {/* Navigation Buttons */}
      <div className="flex gap-3">
        {step > 0 && (
          <button onClick={() => setStep(step - 1)} className="btn btn-ghost border border-base-300 rounded-xl flex-1">Kembali</button>
        )}
        {step < steps.length - 1 ? (
          <button onClick={handleNext} className="btn btn-primary rounded-xl flex-1 gap-2 font-bold">
            Lanjut <ArrowRight className="w-4 h-4" />
          </button>
        ) : (
          <button onClick={handleSubmit} className="btn btn-success rounded-xl flex-1 font-bold text-white">
            Kirim Pengajuan
          </button>
        )}
      </div>
    </div>
  );
}
