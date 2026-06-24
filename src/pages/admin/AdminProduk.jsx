import React, { useState, useEffect, useRef } from 'react';
import {
  Plus, Pencil, Trash2, Search, Eye, X, Save,
  Loader2, AlertTriangle, CheckCircle, Filter, ChevronLeft, ChevronRight
} from 'lucide-react';
import { products as INITIAL_PRODUCTS } from '../../data/products';

/* ─── localStorage helpers ─── */
const LS_KEY = 'ziid-admin-products';

const loadProducts = () => {
  try {
    const raw = localStorage.getItem(LS_KEY);
    return raw ? JSON.parse(raw) : INITIAL_PRODUCTS;
  } catch { return INITIAL_PRODUCTS; }
};

const saveProducts = (data) => {
  try { localStorage.setItem(LS_KEY, JSON.stringify(data)); } catch { /* noop */ }
};

/* ─── Constants ─── */
const BRANDS = ['Apple', 'Samsung', 'Xiaomi', 'Oppo', 'Vivo', 'Asus', 'Realme', 'Infinix', 'Tecno', 'Nothing', 'Google', 'OnePlus', 'Sony', 'Huawei', 'Honor'];
const RAMS = ['4GB', '6GB', '8GB', '12GB', '16GB'];
const STORAGES = ['64GB', '128GB', '256GB', '512GB', '1TB'];
const KONDISIS = ['Baru', 'Bekas'];
const PAGE_SIZE = 10;

const EMPTY_FORM = { nama: '', brand: 'Apple', harga: '', kondisi: 'Baru', ram: '8GB', storage: '128GB', warna: '', stok: '', rating: '', gambar: '', deskripsi: '' };

const validate = (f) => {
  const e = {};
  if (!f.nama.trim()) e.nama = 'Wajib diisi';
  if (!f.harga || f.harga <= 0) e.harga = 'Harga harus > 0';
  if (!f.warna.trim()) e.warna = 'Wajib diisi';
  if (!f.stok || f.stok < 0) e.stok = 'Stok harus ≥ 0';
  if (!f.rating || f.rating < 1 || f.rating > 5) e.rating = 'Rating 1–5';
  if (!f.gambar.trim()) e.gambar = 'Wajib diisi';
  if (!f.deskripsi.trim()) e.deskripsi = 'Wajib diisi';
  return e;
};

/* ─── Field wrapper ─── */
function Field({ label, error, children }) {
  return (
    <div className="form-control space-y-1">
      <label className="label py-0"><span className="label-text font-bold text-xs text-base-content/70">{label}</span></label>
      {children}
      {error && <p className="text-error text-xs font-semibold">{error}</p>}
    </div>
  );
}

/* ─── Toast ─── */
function Toast({ msg, type, onClose }) {
  useEffect(() => { const t = setTimeout(onClose, 3000); return () => clearTimeout(t); }, []);
  return (
    <div className={`fixed bottom-6 right-6 z-[100] flex items-center gap-3 px-5 py-4 rounded-2xl shadow-2xl font-bold text-sm animate-fade-in border ${type === 'success' ? 'bg-success/10 border-success/30 text-success' : 'bg-error/10 border-error/30 text-error'}`}>
      {type === 'success' ? <CheckCircle className="w-5 h-5" /> : <AlertTriangle className="w-5 h-5" />}
      {msg}
    </div>
  );
}

export default function AdminProduk() {
  const [products, setProducts] = useState(loadProducts);
  const [search, setSearch] = useState('');
  const [filterBrand, setFilterBrand] = useState('Semua');
  const [filterKondisi, setFilterKondisi] = useState('Semua');
  const [page, setPage] = useState(1);

  // Modal states
  const [modal, setModal] = useState(null); // 'add' | 'edit' | 'view' | 'delete'
  const [selected, setSelected] = useState(null);
  const [form, setForm] = useState(EMPTY_FORM);
  const [touched, setTouched] = useState({});
  const [saving, setSaving] = useState(false);
  const [toast, setToast] = useState(null);

  const modalRef = useRef(null);

  // Sync to localStorage
  useEffect(() => { saveProducts(products); }, [products]);

  // Close modal on Escape
  useEffect(() => {
    const handler = (e) => { if (e.key === 'Escape') closeModal(); };
    document.addEventListener('keydown', handler);
    return () => document.removeEventListener('keydown', handler);
  }, []);

  /* ─── Filtering ─── */
  const filtered = products
    .filter(p => {
      const q = search.toLowerCase();
      return !q || p.nama.toLowerCase().includes(q) || p.brand.toLowerCase().includes(q);
    })
    .filter(p => filterBrand === 'Semua' || p.brand === filterBrand)
    .filter(p => filterKondisi === 'Semua' || p.kondisi === filterKondisi);

  const totalPages = Math.max(1, Math.ceil(filtered.length / PAGE_SIZE));
  const paginated = filtered.slice((page - 1) * PAGE_SIZE, page * PAGE_SIZE);

  /* ─── Modal helpers ─── */
  const openAdd = () => { setForm(EMPTY_FORM); setTouched({}); setModal('add'); };
  const openEdit = (p) => { setSelected(p); setForm({ ...p, harga: String(p.harga), stok: String(p.stok), rating: String(p.rating) }); setTouched({}); setModal('edit'); };
  const openView = (p) => { setSelected(p); setModal('view'); };
  const openDel = (p) => { setSelected(p); setModal('delete'); };
  const closeModal = () => { setModal(null); setSelected(null); };

  const handleFormChange = (field) => (e) => {
    setForm(prev => ({ ...prev, [field]: e.target.value }));
    setTouched(prev => ({ ...prev, [field]: true }));
  };

  const errs = validate(form);

  const handleSave = async () => {
    const allTouched = Object.fromEntries(Object.keys(EMPTY_FORM).map(k => [k, true]));
    setTouched(allTouched);
    if (Object.keys(errs).length > 0) return;

    setSaving(true);
    await new Promise(r => setTimeout(r, 600));

    const payload = {
      ...form,
      harga: Number(form.harga),
      stok: Number(form.stok),
      rating: Number(form.rating),
    };

    if (modal === 'add') {
      const newId = Math.max(...products.map(p => p.id), 0) + 1;
      setProducts(prev => [{ ...payload, id: newId }, ...prev]);
      setToast({ msg: 'Produk berhasil ditambahkan!', type: 'success' });
    } else {
      setProducts(prev => prev.map(p => p.id === selected.id ? { ...payload, id: selected.id } : p));
      setToast({ msg: 'Produk berhasil diperbarui!', type: 'success' });
    }

    setSaving(false);
    closeModal();
  };

  const handleDelete = async () => {
    setSaving(true);
    await new Promise(r => setTimeout(r, 500));
    setProducts(prev => prev.filter(p => p.id !== selected.id));
    setToast({ msg: 'Produk berhasil dihapus.', type: 'success' });
    setSaving(false);
    closeModal();
  };

  const inputCls = (field) =>
    `input input-bordered w-full input-sm rounded-xl ${touched[field] && errs[field] ? 'input-error' : ''}`;

  return (
    <div className="space-y-6 animate-fade-in">

      {/* Header */}
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-3xl font-black">Manajemen Produk</h1>
          <p className="text-base-content/50 text-sm mt-1">{products.length} produk terdaftar</p>
        </div>
        <button onClick={openAdd} className="btn btn-primary rounded-2xl font-bold gap-2 shadow-lg shadow-primary/30">
          <Plus className="w-5 h-5" /> Tambah Produk
        </button>
      </div>

      {/* Filters */}
      <div className="bg-base-100 border border-base-200 rounded-2xl p-4 flex flex-wrap gap-3 items-center shadow-sm">
        <div className="relative flex-1 min-w-[200px]">
          <input type="text" placeholder="Cari nama atau brand..."
            value={search} onChange={e => { setSearch(e.target.value); setPage(1); }}
            className="input input-bordered w-full pl-10 input-sm rounded-xl" />
          <Search className="w-4 h-4 absolute left-3 top-1/2 -translate-y-1/2 text-base-content/40" />
        </div>

        <select value={filterBrand} onChange={e => { setFilterBrand(e.target.value); setPage(1); }}
          className="select select-bordered select-sm rounded-xl font-semibold min-w-[140px]">
          <option value="Semua">Semua Brand</option>
          {[...new Set(products.map(p => p.brand))].sort().map(b => <option key={b}>{b}</option>)}
        </select>

        <select value={filterKondisi} onChange={e => { setFilterKondisi(e.target.value); setPage(1); }}
          className="select select-bordered select-sm rounded-xl font-semibold min-w-[140px]">
          <option value="Semua">Semua Kondisi</option>
          {KONDISIS.map(k => <option key={k}>{k}</option>)}
        </select>

        <div className="ml-auto text-sm font-semibold text-base-content/50">
          {filtered.length} hasil
        </div>
      </div>

      {/* Table */}
      <div className="bg-base-100 border border-base-200 rounded-3xl shadow-sm overflow-hidden">
        <div className="overflow-x-auto">
          <table className="table">
            <thead>
              <tr className="bg-base-50 text-base-content/60 text-xs uppercase tracking-wider border-base-200">
                <th className="font-black">Produk</th>
                <th className="font-black">Brand</th>
                <th className="font-black">Spesifikasi</th>
                <th className="font-black">Harga</th>
                <th className="font-black">Stok</th>
                <th className="font-black">Rating</th>
                <th className="font-black">Kondisi</th>
                <th className="font-black text-center">Aksi</th>
              </tr>
            </thead>
            <tbody>
              {paginated.length === 0 ? (
                <tr>
                  <td colSpan={8} className="text-center py-16 text-base-content/40">
                    <div className="flex flex-col items-center gap-3">
                      <Search className="w-12 h-12 opacity-20" />
                      <p className="font-bold">Tidak ada produk ditemukan</p>
                    </div>
                  </td>
                </tr>
              ) : (
                paginated.map(p => (
                  <tr key={p.id} className="hover:bg-base-50 transition-colors border-base-200 group">
                    <td>
                      <div className="flex items-center gap-3">
                        <img src={p.gambar} alt={p.nama}
                          className="w-12 h-12 rounded-xl object-cover bg-base-200 flex-shrink-0 group-hover:scale-105 transition-transform" />
                        <div>
                          <p className="font-black text-sm line-clamp-1 max-w-[180px]">{p.nama}</p>
                          <p className="text-xs text-base-content/40">{p.warna}</p>
                        </div>
                      </div>
                    </td>
                    <td className="font-semibold text-sm">{p.brand}</td>
                    <td>
                      <div className="flex gap-1 flex-wrap">
                        <span className="badge badge-ghost badge-xs font-semibold border border-base-300">{p.ram}</span>
                        <span className="badge badge-ghost badge-xs font-semibold border border-base-300">{p.storage}</span>
                      </div>
                    </td>
                    <td className="font-black text-sm text-primary whitespace-nowrap">
                      Rp {p.harga.toLocaleString('id-ID')}
                    </td>
                    <td>
                      <span className={`font-black text-sm ${p.stok <= 5 ? 'text-warning' : p.stok === 0 ? 'text-error' : 'text-success'}`}>
                        {p.stok}
                      </span>
                    </td>
                    <td>
                      <span className="font-bold text-sm flex items-center gap-1">
                        ⭐ {p.rating}
                      </span>
                    </td>
                    <td>
                      <span className={`badge badge-sm font-bold border-none ${p.kondisi === 'Baru' ? 'badge-primary' : 'badge-warning'}`}>
                        {p.kondisi}
                      </span>
                    </td>
                    <td>
                      <div className="flex items-center justify-center gap-1">
                        <button onClick={() => openView(p)}
                          className="btn btn-ghost btn-xs btn-circle hover:bg-info/10 hover:text-info" title="Detail">
                          <Eye className="w-4 h-4" />
                        </button>
                        <button onClick={() => openEdit(p)}
                          className="btn btn-ghost btn-xs btn-circle hover:bg-warning/10 hover:text-warning" title="Edit">
                          <Pencil className="w-4 h-4" />
                        </button>
                        <button onClick={() => openDel(p)}
                          className="btn btn-ghost btn-xs btn-circle hover:bg-error/10 hover:text-error" title="Hapus">
                          <Trash2 className="w-4 h-4" />
                        </button>
                      </div>
                    </td>
                  </tr>
                ))
              )}
            </tbody>
          </table>
        </div>

        {/* Pagination */}
        {totalPages > 1 && (
          <div className="flex items-center justify-between px-6 py-4 border-t border-base-200">
            <p className="text-sm text-base-content/50 font-semibold">
              Halaman {page} dari {totalPages} · {filtered.length} produk
            </p>
            <div className="flex items-center gap-2">
              <button onClick={() => setPage(p => Math.max(1, p - 1))} disabled={page === 1}
                className="btn btn-ghost btn-sm btn-circle rounded-xl">
                <ChevronLeft className="w-4 h-4" />
              </button>
              {Array.from({ length: totalPages }, (_, i) => i + 1).filter(n => Math.abs(n - page) <= 1 || n === 1 || n === totalPages).map((n, i, arr) => (
                <React.Fragment key={n}>
                  {i > 0 && arr[i - 1] !== n - 1 && <span className="text-base-content/30">…</span>}
                  <button onClick={() => setPage(n)}
                    className={`btn btn-sm rounded-xl w-9 ${n === page ? 'btn-primary shadow-md shadow-primary/30' : 'btn-ghost'}`}>
                    {n}
                  </button>
                </React.Fragment>
              ))}
              <button onClick={() => setPage(p => Math.min(totalPages, p + 1))} disabled={page === totalPages}
                className="btn btn-ghost btn-sm btn-circle rounded-xl">
                <ChevronRight className="w-4 h-4" />
              </button>
            </div>
          </div>
        )}
      </div>

      {/* ─── MODAL: Add / Edit ─── */}
      {(modal === 'add' || modal === 'edit') && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/60 backdrop-blur-sm" onClick={(e) => e.target === e.currentTarget && closeModal()}>
          <div className="bg-base-100 rounded-3xl w-full max-w-2xl max-h-[90vh] flex flex-col shadow-2xl border border-base-200 animate-fade-in">

            {/* Modal header */}
            <div className="flex items-center justify-between p-6 border-b border-base-200 flex-shrink-0">
              <h2 className="font-black text-xl">{modal === 'add' ? '+ Tambah Produk Baru' : '✏️ Edit Produk'}</h2>
              <button onClick={closeModal} className="btn btn-ghost btn-circle btn-sm">
                <X className="w-5 h-5" />
              </button>
            </div>

            {/* Modal body (scrollable) */}
            <div className="overflow-y-auto p-6 space-y-4 flex-1">
              <div className="grid grid-cols-2 gap-4">

                <Field label="Nama Produk *" error={touched.nama && errs.nama}>
                  <input type="text" value={form.nama} onChange={handleFormChange('nama')}
                    placeholder="Nama lengkap produk" className={`${inputCls('nama')} col-span-2`} />
                </Field>

                <Field label="Brand *" error={touched.brand && errs.brand}>
                  <select value={form.brand} onChange={handleFormChange('brand')} className="select select-bordered select-sm rounded-xl w-full">
                    {BRANDS.map(b => <option key={b}>{b}</option>)}
                  </select>
                </Field>

                <Field label="Harga (Rp) *" error={touched.harga && errs.harga}>
                  <input type="number" value={form.harga} onChange={handleFormChange('harga')}
                    placeholder="24999000" className={inputCls('harga')} min="1" />
                </Field>

                <Field label="RAM *">
                  <select value={form.ram} onChange={handleFormChange('ram')} className="select select-bordered select-sm rounded-xl w-full">
                    {RAMS.map(r => <option key={r}>{r}</option>)}
                  </select>
                </Field>

                <Field label="Storage *">
                  <select value={form.storage} onChange={handleFormChange('storage')} className="select select-bordered select-sm rounded-xl w-full">
                    {STORAGES.map(s => <option key={s}>{s}</option>)}
                  </select>
                </Field>

                <Field label="Kondisi *">
                  <select value={form.kondisi} onChange={handleFormChange('kondisi')} className="select select-bordered select-sm rounded-xl w-full">
                    {KONDISIS.map(k => <option key={k}>{k}</option>)}
                  </select>
                </Field>

                <Field label="Warna *" error={touched.warna && errs.warna}>
                  <input type="text" value={form.warna} onChange={handleFormChange('warna')}
                    placeholder="Midnight Black" className={inputCls('warna')} />
                </Field>

                <Field label="Stok *" error={touched.stok && errs.stok}>
                  <input type="number" value={form.stok} onChange={handleFormChange('stok')}
                    placeholder="10" className={inputCls('stok')} min="0" />
                </Field>

                <Field label="Rating (1–5) *" error={touched.rating && errs.rating}>
                  <input type="number" value={form.rating} onChange={handleFormChange('rating')}
                    placeholder="4.5" className={inputCls('rating')} min="1" max="5" step="0.1" />
                </Field>

                <div className="col-span-2">
                  <Field label="URL Gambar *" error={touched.gambar && errs.gambar}>
                    <input type="url" value={form.gambar} onChange={handleFormChange('gambar')}
                      placeholder="https://..." className={inputCls('gambar')} />
                  </Field>
                  {form.gambar && (
                    <div className="mt-2 flex gap-2 items-center">
                      <img src={form.gambar} alt="preview" className="w-14 h-14 rounded-xl object-cover bg-base-200 border border-base-300"
                        onError={e => e.target.style.display = 'none'} />
                      <p className="text-xs text-base-content/50 font-semibold">Preview gambar</p>
                    </div>
                  )}
                </div>

                <div className="col-span-2">
                  <Field label="Deskripsi *" error={touched.deskripsi && errs.deskripsi}>
                    <textarea value={form.deskripsi} onChange={handleFormChange('deskripsi')}
                      placeholder="Deskripsi singkat produk..." rows={3}
                      className={`textarea textarea-bordered w-full textarea-sm rounded-xl resize-none ${touched.deskripsi && errs.deskripsi ? 'textarea-error' : ''}`} />
                  </Field>
                </div>

              </div>
            </div>

            {/* Modal footer */}
            <div className="flex gap-3 p-6 border-t border-base-200 flex-shrink-0">
              <button onClick={closeModal} className="btn btn-ghost border border-base-300 rounded-2xl flex-1 font-bold">
                Batal
              </button>
              <button onClick={handleSave} disabled={saving} className="btn btn-primary rounded-2xl flex-1 font-bold gap-2 shadow-lg shadow-primary/30">
                {saving ? <><Loader2 className="w-4 h-4 animate-spin" /> Menyimpan...</> : <><Save className="w-4 h-4" /> Simpan</>}
              </button>
            </div>
          </div>
        </div>
      )}

      {/* ─── MODAL: View ─── */}
      {modal === 'view' && selected && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/60 backdrop-blur-sm" onClick={(e) => e.target === e.currentTarget && closeModal()}>
          <div className="bg-base-100 rounded-3xl w-full max-w-lg max-h-[90vh] overflow-y-auto shadow-2xl border border-base-200 animate-fade-in">
            <div className="flex items-center justify-between p-6 border-b border-base-200">
              <h2 className="font-black text-xl">Detail Produk</h2>
              <button onClick={closeModal} className="btn btn-ghost btn-circle btn-sm"><X className="w-5 h-5" /></button>
            </div>
            <div className="p-6 space-y-5">
              <img src={selected.gambar} alt={selected.nama}
                className="w-full h-52 object-cover rounded-2xl bg-base-200" />
              <div className="space-y-3">
                <div className="flex items-center gap-2">
                  <span className="text-xs font-black text-primary uppercase tracking-widest bg-primary/10 px-2 py-1 rounded-md">{selected.brand}</span>
                  <span className={`badge badge-sm font-bold border-none ${selected.kondisi === 'Baru' ? 'badge-primary' : 'badge-warning'}`}>{selected.kondisi}</span>
                </div>
                <h3 className="text-2xl font-black">{selected.nama}</h3>
                <p className="text-3xl font-black text-primary">Rp {selected.harga.toLocaleString('id-ID')}</p>
                <p className="text-sm text-base-content/70 leading-relaxed">{selected.deskripsi}</p>
                <div className="grid grid-cols-2 gap-3 mt-4">
                  {[['RAM', selected.ram], ['Storage', selected.storage], ['Warna', selected.warna], ['Stok', selected.stok], ['Rating', `⭐ ${selected.rating}`]].map(([k, v]) => (
                    <div key={k} className="bg-base-200 rounded-xl p-3">
                      <p className="text-xs font-bold text-base-content/50 uppercase tracking-wider">{k}</p>
                      <p className="font-black mt-0.5">{v}</p>
                    </div>
                  ))}
                </div>
              </div>
            </div>
            <div className="flex gap-3 p-6 border-t border-base-200">
              <button onClick={() => { closeModal(); openEdit(selected); }}
                className="btn btn-warning rounded-2xl flex-1 font-bold gap-2">
                <Pencil className="w-4 h-4" /> Edit
              </button>
              <button onClick={closeModal} className="btn btn-ghost border border-base-300 rounded-2xl flex-1 font-bold">Tutup</button>
            </div>
          </div>
        </div>
      )}

      {/* ─── MODAL: Delete Confirm ─── */}
      {modal === 'delete' && selected && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/60 backdrop-blur-sm" onClick={(e) => e.target === e.currentTarget && closeModal()}>
          <div className="bg-base-100 rounded-3xl w-full max-w-sm shadow-2xl border border-base-200 animate-fade-in overflow-hidden">
            <div className="p-8 text-center space-y-4">
              <div className="w-16 h-16 bg-error/10 rounded-full flex items-center justify-center mx-auto">
                <AlertTriangle className="w-9 h-9 text-error" />
              </div>
              <div>
                <h2 className="font-black text-xl">Hapus Produk?</h2>
                <p className="text-base-content/60 text-sm mt-2 leading-relaxed">
                  Tindakan ini tidak bisa dibatalkan. Produk <span className="font-black text-base-content">"{selected.nama}"</span> akan dihapus permanen.
                </p>
              </div>
            </div>
            <div className="flex gap-3 p-6 border-t border-base-200">
              <button onClick={closeModal} className="btn btn-ghost border border-base-300 rounded-2xl flex-1 font-bold">Batal</button>
              <button onClick={handleDelete} disabled={saving} className="btn btn-error rounded-2xl flex-1 font-bold gap-2 text-white shadow-lg shadow-error/30">
                {saving ? <><Loader2 className="w-4 h-4 animate-spin" /> Menghapus...</> : <><Trash2 className="w-4 h-4" /> Ya, Hapus</>}
              </button>
            </div>
          </div>
        </div>
      )}

      {/* Toast notification */}
      {toast && <Toast {...toast} onClose={() => setToast(null)} />}

    </div>
  );
}
