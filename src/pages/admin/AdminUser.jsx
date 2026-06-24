import React, { useState, useEffect } from 'react';
import { Users, Trash2, Search, Shield, ShoppingBag, Store, X } from 'lucide-react';

const ROLE_CONFIG = {
  admin:   { label: 'Admin',   icon: Shield,      badge: 'badge-error',   color: 'text-violet-600' },
  penjual: { label: 'Penjual', icon: Store,       badge: 'badge-success', color: 'text-teal-600' },
  pembeli: { label: 'Pembeli', icon: ShoppingBag, badge: 'badge-primary', color: 'text-blue-600' },
};

export default function AdminUser() {
  const [users, setUsers] = useState([]);
  const [search, setSearch] = useState('');
  const [deleteId, setDeleteId] = useState(null);
  const [isDeleteOpen, setIsDeleteOpen] = useState(false);

  useEffect(() => {
    try {
      const accounts = JSON.parse(localStorage.getItem('ziid-accounts') || '[]');
      setUsers(accounts);
    } catch { }
  }, []);

  const save = (list) => {
    setUsers(list);
    localStorage.setItem('ziid-accounts', JSON.stringify(list));
  };

  const confirmDelete = (id) => {
    setDeleteId(id);
    setIsDeleteOpen(true);
  };

  const handleDelete = () => {
    save(users.filter(u => u.id !== deleteId));
    setIsDeleteOpen(false);
    setDeleteId(null);
  };

  const filtered = users.filter(u =>
    u.nama?.toLowerCase().includes(search.toLowerCase()) ||
    u.email?.toLowerCase().includes(search.toLowerCase())
  );

  return (
    <div className="space-y-6 animate-fade-in">
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
        <div>
          <h1 className="text-3xl font-black tracking-tight">Kelola User</h1>
          <p className="text-base-content/60 mt-1">Total {users.length} akun terdaftar.</p>
        </div>
      </div>

      {/* Toolbar */}
      <div className="bg-base-100 p-4 rounded-2xl border border-base-200 shadow-sm">
        <div className="relative w-full max-w-sm">
          <input
            type="text"
            placeholder="Cari nama atau email..."
            value={search}
            onChange={e => setSearch(e.target.value)}
            className="input input-sm input-bordered w-full pl-9 rounded-lg"
          />
          <Search className="w-4 h-4 absolute left-3 top-1/2 -translate-y-1/2 text-base-content/40" />
        </div>
      </div>

      {/* Table */}
      <div className="bg-base-100 border border-base-200 rounded-3xl overflow-hidden shadow-sm">
        <div className="overflow-x-auto">
          <table className="table table-zebra">
            <thead>
              <tr className="bg-base-200 text-base-content/70">
                <th>#</th>
                <th>Nama</th>
                <th>Email</th>
                <th>Telepon</th>
                <th>Role</th>
                <th className="text-right">Aksi</th>
              </tr>
            </thead>
            <tbody>
              {filtered.map((u, idx) => {
                const role = ROLE_CONFIG[u.role] || ROLE_CONFIG.pembeli;
                const RoleIcon = role.icon;
                return (
                  <tr key={u.id}>
                    <td className="text-base-content/40 font-mono text-sm">{idx + 1}</td>
                    <td>
                      <div className="flex items-center gap-3">
                        <div className="avatar placeholder">
                          <div className="w-9 h-9 rounded-full bg-primary/10 text-primary flex items-center justify-center text-sm font-black">
                            {u.nama?.charAt(0)?.toUpperCase() || '?'}
                          </div>
                        </div>
                        <div className="font-bold">{u.nama}</div>
                      </div>
                    </td>
                    <td className="text-sm text-base-content/70">{u.email}</td>
                    <td className="text-sm">{u.telepon || '-'}</td>
                    <td>
                      <span className={`badge badge-sm font-semibold border-none ${role.badge}`}>
                        {role.label}
                      </span>
                    </td>
                    <td className="text-right">
                      <button
                        onClick={() => confirmDelete(u.id)}
                        className="btn btn-sm btn-circle btn-ghost text-error hover:bg-error/10"
                      >
                        <Trash2 className="w-4 h-4" />
                      </button>
                    </td>
                  </tr>
                );
              })}
              {filtered.length === 0 && (
                <tr>
                  <td colSpan="6" className="text-center py-10 text-base-content/50 font-semibold">
                    {users.length === 0
                      ? 'Belum ada akun terdaftar. Pengguna akan muncul di sini setelah mendaftar.'
                      : 'Tidak ada user yang cocok dengan pencarian.'}
                  </td>
                </tr>
              )}
            </tbody>
          </table>
        </div>
      </div>

      {/* Delete Modal */}
      <dialog className={`modal ${isDeleteOpen ? 'modal-open' : ''}`}>
        <div className="modal-box rounded-3xl max-w-sm text-center">
          <div className="w-16 h-16 bg-error/10 rounded-full flex items-center justify-center mx-auto mb-4">
            <Trash2 className="w-8 h-8 text-error" />
          </div>
          <h3 className="font-black text-xl">Hapus Akun?</h3>
          <p className="py-4 text-base-content/60">Akun yang dihapus tidak dapat dikembalikan. Lanjutkan?</p>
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
