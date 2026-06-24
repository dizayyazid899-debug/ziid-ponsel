import React, { useState } from 'react';
import { Plus, Pencil, Trash2, Tag, X, Save, AlertTriangle } from 'lucide-react';

const INITIAL = [
  { id: 1, nama: 'Flagship', deskripsi: 'Smartphone kelas atas', produk: 12 },
  { id: 2, nama: 'Mid-Range', deskripsi: 'Smartphone kelas menengah', produk: 10 },
  { id: 3, nama: 'Budget', deskripsi: 'Smartphone kelas bawah', produk: 8 },
  { id: 4, nama: 'Gaming', deskripsi: 'Smartphone khusus gaming', produk: 4 },
  { id: 5, nama: 'Lipat', deskripsi: 'Smartphone layar lipat', produk: 3 },
  { id: 6, nama: 'Kamera', deskripsi: 'Smartphone fokus kamera', produk: 6 },
];

export default function AdminKategori() {
  const [items, setItems] = useState(INITIAL);
  const [modal, setModal] = useState(null);
  const [selected, setSelected] = useState(null);
  const [form, setForm] = useState({ nama: '', deskripsi: '' });

  const openAdd = () => { setForm({ nama: '', deskripsi: '' }); setModal('add'); };
  const openEdit = (item) => { setSelected(item); setForm({ nama: item.nama, deskripsi: item.deskripsi }); setModal('edit'); };
  const openDel = (item) => { setSelected(item); setModal('delete'); };
  const close = () => { setModal(null); setSelected(null); };

  const save = () => {
    if (!form.nama.trim()) return;
    if (modal === 'add') {
      setItems(prev => [...prev, { id: Date.now(), ...form, produk: 0 }]);
    } else {
      setItems(prev => prev.map(i => i.id === selected.id ? { ...i, ...form } : i));
    }
    close();
  };

  const del = () => {
    setItems(prev => prev.filter(i => i.id !== selected.id));
    close();
  };

  const COLORS = ['badge-primary', 'badge-secondary', 'badge-accent', 'badge-info', 'badge-success', 'badge-warning'];

  return (
    <div className="space-y-6 animate-fade-in">
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-3xl font-black">Kategori</h1>
          <p className="text-base-content/50 text-sm mt-1">{items.length} kategori terdaftar</p>
        </div>
        <button onClick={openAdd} className="btn btn-primary rounded-2xl font-bold gap-2 shadow-lg shadow-primary/30">
          <Plus className="w-5 h-5" /> Tambah Kategori
        </button>
      </div>

      {/* Grid */}
      <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-5">
        {items.map((item, i) => (
          <div key={item.id} className="bg-base-100 border border-base-200 rounded-3xl p-6 shadow-sm hover:shadow-md transition-all hover:-translate-y-0.5 group">
            <div className="flex items-start justify-between mb-4">
              <div className="w-12 h-12 bg-gradient-to-br from-primary/20 to-secondary/20 rounded-2xl flex items-center justify-center">
                <Tag className="w-6 h-6 text-primary" />
              </div>
              <span className={`badge badge-sm font-bold border-none ${COLORS[i % COLORS.length]}`}>
                {item.produk} Produk
              </span>
            </div>
            <h3 className="font-black text-lg">{item.nama}</h3>
            <p className="text-sm text-base-content/60 mt-1">{item.deskripsi}</p>
            <div className="flex gap-2 mt-5">
              <button onClick={() => openEdit(item)} className="btn btn-ghost btn-sm rounded-xl flex-1 gap-1.5 hover:bg-warning/10 hover:text-warning font-bold">
                <Pencil className="w-4 h-4" /> Edit
              </button>
              <button onClick={() => openDel(item)} className="btn btn-ghost btn-sm rounded-xl flex-1 gap-1.5 hover:bg-error/10 hover:text-error font-bold">
                <Trash2 className="w-4 h-4" /> Hapus
              </button>
            </div>
          </div>
        ))}
      </div>

      {/* Add/Edit Modal */}
      {(modal === 'add' || modal === 'edit') && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/60 backdrop-blur-sm" onClick={e => e.target === e.currentTarget && close()}>
          <div className="bg-base-100 rounded-3xl w-full max-w-md shadow-2xl border border-base-200 animate-fade-in overflow-hidden">
            <div className="flex items-center justify-between p-6 border-b border-base-200">
              <h2 className="font-black text-xl">{modal === 'add' ? '+ Tambah Kategori' : '✏️ Edit Kategori'}</h2>
              <button onClick={close} className="btn btn-ghost btn-circle btn-sm"><X className="w-5 h-5" /></button>
            </div>
            <div className="p-6 space-y-4">
              <div className="form-control">
                <label className="label"><span className="label-text font-bold text-sm">Nama Kategori *</span></label>
                <input type="text" value={form.nama} onChange={e => setForm(p => ({ ...p, nama: e.target.value }))}
                  placeholder="Nama kategori" className="input input-bordered rounded-xl" />
              </div>
              <div className="form-control">
                <label className="label"><span className="label-text font-bold text-sm">Deskripsi</span></label>
                <textarea value={form.deskripsi} onChange={e => setForm(p => ({ ...p, deskripsi: e.target.value }))}
                  placeholder="Deskripsi kategori..." rows={3}
                  className="textarea textarea-bordered rounded-xl resize-none" />
              </div>
            </div>
            <div className="flex gap-3 p-6 border-t border-base-200">
              <button onClick={close} className="btn btn-ghost border border-base-300 rounded-2xl flex-1 font-bold">Batal</button>
              <button onClick={save} className="btn btn-primary rounded-2xl flex-1 font-bold gap-2 shadow-lg shadow-primary/30">
                <Save className="w-4 h-4" /> Simpan
              </button>
            </div>
          </div>
        </div>
      )}

      {/* Delete Modal */}
      {modal === 'delete' && selected && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/60 backdrop-blur-sm" onClick={e => e.target === e.currentTarget && close()}>
          <div className="bg-base-100 rounded-3xl w-full max-w-sm shadow-2xl border border-base-200 animate-fade-in overflow-hidden">
            <div className="p-8 text-center space-y-4">
              <div className="w-16 h-16 bg-error/10 rounded-full flex items-center justify-center mx-auto">
                <AlertTriangle className="w-9 h-9 text-error" />
              </div>
              <div>
                <h2 className="font-black text-xl">Hapus Kategori?</h2>
                <p className="text-base-content/60 text-sm mt-2">
                  Kategori <span className="font-black text-base-content">"{selected.nama}"</span> akan dihapus permanen.
                </p>
              </div>
            </div>
            <div className="flex gap-3 p-6 border-t border-base-200">
              <button onClick={close} className="btn btn-ghost border border-base-300 rounded-2xl flex-1 font-bold">Batal</button>
              <button onClick={del} className="btn btn-error rounded-2xl flex-1 font-bold text-white gap-2 shadow-lg shadow-error/30">
                <Trash2 className="w-4 h-4" /> Hapus
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
