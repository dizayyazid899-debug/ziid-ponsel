import React, { useState } from 'react';
import { Plus, Edit2, Trash2, Search, X } from 'lucide-react';
import { useProduct } from '../../contexts/ProductContext';

export default function SellerProducts() {
  const { products, addProduct, updateProduct, deleteProduct } = useProduct();

  const [search, setSearch] = useState('');
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [isDeleteOpen, setIsDeleteOpen] = useState(false);
  
  // Form State
  const [editingId, setEditingId] = useState(null);
  const [form, setForm] = useState({
    nama: '', brand: '', harga: '', kondisi: 'Baru', ram: '', storage: '', stok: '', gambar: ''
  });
  const [deleteId, setDeleteId] = useState(null);



  // For seller, let's pretend they only see some of the products, or for demo, they see all. 
  // Let's just show all for demo so CRUD is visible globally.
  const filtered = products.filter(p => p.nama.toLowerCase().includes(search.toLowerCase()) || p.brand.toLowerCase().includes(search.toLowerCase()));

  // Handlers
  const handleOpenModal = (product = null) => {
    if (product) {
      setEditingId(product.id);
      setForm({
        nama: product.nama, brand: product.brand, harga: product.harga, 
        kondisi: product.kondisi, ram: product.ram, storage: product.storage, 
        stok: product.stok, gambar: product.gambar || ''
      });
    } else {
      setEditingId(null);
      setForm({ nama: '', brand: '', harga: '', kondisi: 'Baru', ram: '', storage: '', stok: '', gambar: '' });
    }
    setIsModalOpen(true);
  };

  const handleCloseModal = () => {
    setIsModalOpen(false);
    setEditingId(null);
  };

  const handleChange = (e) => {
    setForm(prev => ({ ...prev, [e.target.name]: e.target.value }));
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    if (editingId) {
      updateProduct(editingId, { ...form, harga: Number(form.harga), stok: Number(form.stok) });
    } else {
      addProduct({ ...form, harga: Number(form.harga), stok: Number(form.stok) });
    }
    handleCloseModal();
  };

  const confirmDelete = (id) => {
    setDeleteId(id);
    setIsDeleteOpen(true);
  };

  const handleDelete = () => {
    deleteProduct(deleteId);
    setIsDeleteOpen(false);
    setDeleteId(null);
  };

  return (
    <div className="space-y-6 animate-fade-in">
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
        <div>
          <h1 className="text-3xl font-black tracking-tight text-teal-900 dark:text-teal-100">Produk Saya</h1>
          <p className="text-base-content/60 mt-1">Kelola etalase toko Anda. Total {products.length} produk.</p>
        </div>
        <button onClick={() => handleOpenModal()} className="btn bg-teal-500 hover:bg-teal-600 text-white rounded-xl font-bold gap-2 shadow-lg shadow-teal-500/30">
          <Plus className="w-5 h-5" /> Tambah Produk
        </button>
      </div>

      {/* Toolbar */}
      <div className="bg-base-100 p-4 rounded-2xl border border-base-200 shadow-sm flex items-center justify-between">
        <div className="relative w-full max-w-sm">
          <input type="text" placeholder="Cari di etalase..." value={search} onChange={e => setSearch(e.target.value)}
            className="input input-sm input-bordered w-full pl-9 rounded-lg focus:border-teal-500" />
          <Search className="w-4 h-4 absolute left-3 top-1/2 -translate-y-1/2 text-base-content/40" />
        </div>
      </div>

      {/* Table */}
      <div className="bg-base-100 border border-base-200 rounded-3xl overflow-hidden shadow-sm">
        <div className="overflow-x-auto">
          <table className="table table-zebra">
            <thead>
              <tr className="bg-base-200 text-base-content/70">
                <th>Produk</th>
                <th>Brand</th>
                <th>Harga</th>
                <th>Stok</th>
                <th>Kondisi</th>
                <th className="text-right">Aksi</th>
              </tr>
            </thead>
            <tbody>
              {filtered.map(p => (
                <tr key={p.id} className="hover:bg-base-200/50 transition-colors">
                  <td>
                    <div className="flex items-center gap-3">
                      <div className="avatar">
                        <div className="mask mask-squircle w-12 h-12 bg-base-200">
                          <img src={p.gambar || 'https://via.placeholder.com/150'} alt={p.nama} className="object-cover" />
                        </div>
                      </div>
                      <div>
                        <div className="font-bold line-clamp-1">{p.nama}</div>
                        <div className="text-xs opacity-50">{p.ram} • {p.storage}</div>
                      </div>
                    </div>
                  </td>
                  <td>
                    <span className="badge badge-ghost badge-sm font-semibold">{p.brand}</span>
                  </td>
                  <td className="font-bold text-teal-600">Rp {p.harga.toLocaleString('id-ID')}</td>
                  <td>{p.stok}</td>
                  <td>
                    <span className={`badge badge-sm font-semibold border-none ${p.kondisi === 'Baru' ? 'badge-primary bg-teal-500/10 text-teal-600' : 'badge-warning'}`}>
                      {p.kondisi}
                    </span>
                  </td>
                  <td className="text-right space-x-2">
                    <button onClick={() => handleOpenModal(p)} className="btn btn-sm btn-circle btn-ghost text-teal-600 hover:bg-teal-500/10">
                      <Edit2 className="w-4 h-4" />
                    </button>
                    <button onClick={() => confirmDelete(p.id)} className="btn btn-sm btn-circle btn-ghost text-error hover:bg-error/10">
                      <Trash2 className="w-4 h-4" />
                    </button>
                  </td>
                </tr>
              ))}
              {filtered.length === 0 && (
                <tr>
                  <td colSpan="6" className="text-center py-10 text-base-content/50 font-semibold">Tidak ada produk ditemukan.</td>
                </tr>
              )}
            </tbody>
          </table>
        </div>
      </div>

      {/* ─── Form Modal ─── */}
      <dialog className={`modal ${isModalOpen ? 'modal-open' : ''}`}>
        <div className="modal-box max-w-2xl rounded-3xl">
          <div className="flex justify-between items-center mb-6">
            <h3 className="font-black text-xl text-teal-800 dark:text-teal-200">{editingId ? 'Edit Produk' : 'Tambah Produk Baru'}</h3>
            <button onClick={handleCloseModal} className="btn btn-sm btn-circle btn-ghost"><X className="w-5 h-5"/></button>
          </div>
          <form onSubmit={handleSubmit} className="space-y-4">
            <div className="grid grid-cols-2 gap-4">
              <div className="form-control col-span-2">
                <label className="label"><span className="label-text font-bold">Nama Produk</span></label>
                <input required type="text" name="nama" value={form.nama} onChange={handleChange} className="input input-bordered rounded-xl focus:border-teal-500" />
              </div>
              <div className="form-control">
                <label className="label"><span className="label-text font-bold">Brand</span></label>
                <input required type="text" name="brand" value={form.brand} onChange={handleChange} className="input input-bordered rounded-xl focus:border-teal-500" />
              </div>
              <div className="form-control">
                <label className="label"><span className="label-text font-bold">Harga (Rp)</span></label>
                <input required type="number" name="harga" value={form.harga} onChange={handleChange} className="input input-bordered rounded-xl focus:border-teal-500" />
              </div>
              <div className="form-control">
                <label className="label"><span className="label-text font-bold">RAM</span></label>
                <input required type="text" name="ram" placeholder="ex: 8GB" value={form.ram} onChange={handleChange} className="input input-bordered rounded-xl focus:border-teal-500" />
              </div>
              <div className="form-control">
                <label className="label"><span className="label-text font-bold">Storage</span></label>
                <input required type="text" name="storage" placeholder="ex: 256GB" value={form.storage} onChange={handleChange} className="input input-bordered rounded-xl focus:border-teal-500" />
              </div>
              <div className="form-control">
                <label className="label"><span className="label-text font-bold">Stok</span></label>
                <input required type="number" name="stok" value={form.stok} onChange={handleChange} className="input input-bordered rounded-xl focus:border-teal-500" />
              </div>
              <div className="form-control">
                <label className="label"><span className="label-text font-bold">Kondisi</span></label>
                <select name="kondisi" value={form.kondisi} onChange={handleChange} className="select select-bordered rounded-xl focus:border-teal-500">
                  <option value="Baru">Baru</option>
                  <option value="Bekas">Bekas</option>
                </select>
              </div>
              <div className="form-control col-span-2">
                <label className="label"><span className="label-text font-bold">URL Gambar</span></label>
                <input type="url" name="gambar" value={form.gambar} onChange={handleChange} placeholder="https://..." className="input input-bordered rounded-xl focus:border-teal-500" />
              </div>
            </div>
            <div className="modal-action">
              <button type="button" onClick={handleCloseModal} className="btn btn-ghost rounded-xl">Batal</button>
              <button type="submit" className="btn bg-teal-500 hover:bg-teal-600 text-white rounded-xl px-8 font-bold">Simpan Produk</button>
            </div>
          </form>
        </div>
        <form method="dialog" className="modal-backdrop"><button onClick={handleCloseModal}>close</button></form>
      </dialog>

      {/* ─── Delete Modal ─── */}
      <dialog className={`modal ${isDeleteOpen ? 'modal-open' : ''}`}>
        <div className="modal-box rounded-3xl max-w-sm text-center">
          <div className="w-16 h-16 bg-error/10 rounded-full flex items-center justify-center mx-auto mb-4">
            <Trash2 className="w-8 h-8 text-error" />
          </div>
          <h3 className="font-black text-xl">Hapus Produk?</h3>
          <p className="py-4 text-base-content/60">Data yang dihapus tidak dapat dikembalikan. Lanjutkan?</p>
          <div className="flex gap-3 justify-center">
            <button onClick={() => setIsDeleteOpen(false)} className="btn btn-ghost rounded-xl flex-1">Batal</button>
            <button onClick={handleDelete} className="btn btn-error rounded-xl flex-1 text-white">Ya, Hapus</button>
          </div>
        </div>
        <form method="dialog" className="modal-backdrop"><button onClick={() => setIsDeleteOpen(false)}>close</button></form>
      </dialog>

    </div>
  );
}
