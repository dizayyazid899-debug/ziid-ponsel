import React, { useState, useMemo } from 'react';
import { Link, useSearchParams } from 'react-router-dom';
import { Search, Filter } from 'lucide-react';
import { useProduct } from '../contexts/ProductContext';
import ProductCard from '../components/ProductCard';
import EmptyState from '../components/EmptyState';

export default function Products() {
  const { products } = useProduct();
  const [searchParams] = useSearchParams();
  const [search, setSearch] = useState(searchParams.get('search') || '');
  const [brand, setBrand] = useState(searchParams.get('brand') || 'Semua');
  const [price, setPrice] = useState('Semua');
  const [ram, setRam] = useState('Semua');
  const [storage, setStorage] = useState('Semua');
  const [kondisi, setKondisi] = useState('Semua');
  const [sort, setSort] = useState('Relevansi');
  
  const [showFilters, setShowFilters] = useState(false);
  const [loading, setLoading] = useState(false);

  const brands = ['Semua', ...new Set(products.map(p => p.brand))].sort();
  const rams = ['Semua', '4GB', '6GB', '8GB', '12GB', '16GB'];
  const storages = ['Semua', '128GB', '256GB', '512GB', '1TB'];
  const kondisis = ['Semua', 'Baru', 'Bekas'];
  const prices = [
    { label: 'Semua', value: 'Semua' },
    { label: '< Rp 5 Juta', value: '<5' },
    { label: 'Rp 5 - 10 Juta', value: '5-10' },
    { label: 'Rp 10 - 15 Juta', value: '10-15' },
    { label: '> Rp 15 Juta', value: '>15' }
  ];
  const sorts = ['Relevansi', 'Harga Termurah', 'Harga Termahal', 'Rating Tertinggi'];

  // Apply filters and sorting
  const filteredProducts = useMemo(() => {
    let result = products;

    if (search) {
      result = result.filter(p => (p.nama || p.name).toLowerCase().includes(search.toLowerCase()) || p.brand.toLowerCase().includes(search.toLowerCase()));
    }
    if (brand !== 'Semua') {
      result = result.filter(p => p.brand === brand);
    }
    if (ram !== 'Semua') {
      result = result.filter(p => p.ram === ram);
    }
    if (storage !== 'Semua') {
      result = result.filter(p => p.storage === storage);
    }
    if (kondisi !== 'Semua') {
      result = result.filter(p => p.kondisi === kondisi);
    }
    if (price !== 'Semua') {
      result = result.filter(p => {
        const val = p.harga || p.price;
        if (price === '<5') return val < 5000000;
        if (price === '5-10') return val >= 5000000 && val <= 10000000;
        if (price === '10-15') return val > 10000000 && val <= 15000000;
        if (price === '>15') return val > 15000000;
        return true;
      });
    }

    if (sort === 'Harga Termurah') {
      result = [...result].sort((a, b) => (a.harga || a.price) - (b.harga || b.price));
    } else if (sort === 'Harga Termahal') {
      result = [...result].sort((a, b) => (b.harga || b.price) - (a.harga || a.price));
    } else if (sort === 'Rating Tertinggi') {
      result = [...result].sort((a, b) => b.rating - a.rating);
    }

    return result;
  }, [search, brand, price, ram, storage, kondisi, sort]);

  // Simulate loading on filter change
  React.useEffect(() => {
    setLoading(true);
    const timer = setTimeout(() => setLoading(false), 400);
    return () => clearTimeout(timer);
  }, [search, brand, price, ram, storage, kondisi, sort]);

  const resetFilters = () => {
    setSearch('');
    setBrand('Semua');
    setPrice('Semua');
    setRam('Semua');
    setStorage('Semua');
    setKondisi('Semua');
    setSort('Relevansi');
  };

  return (
    <div className="animate-fade-in flex flex-col lg:flex-row gap-6">
      
      {/* Mobile Filter Toggle */}
      <div className="lg:hidden flex justify-between items-center mb-2">
        <button className="btn btn-outline btn-primary btn-sm gap-2 rounded-xl" onClick={() => setShowFilters(!showFilters)}>
          <Filter className="w-4 h-4" /> {showFilters ? 'Tutup Filter' : 'Filter Produk'}
        </button>
        <div className="text-sm font-semibold text-base-content/60">{filteredProducts.length} Produk</div>
      </div>

      {/* Sidebar Filters */}
      <div className={`w-full lg:w-1/4 flex-shrink-0 space-y-6 ${showFilters ? 'block' : 'hidden lg:block'}`}>
        <div className="bg-base-100 border border-base-300 rounded-3xl p-6 shadow-sm lg:sticky lg:top-24">
          <div className="flex items-center justify-between mb-6">
            <h2 className="font-extrabold text-xl flex items-center gap-2"><Filter className="w-5 h-5 text-primary"/> Filter</h2>
            <button onClick={resetFilters} className="text-sm text-base-content/50 font-semibold hover:text-primary transition-colors">Reset</button>
          </div>

          <div className="space-y-6">
            {/* Search */}
            <div>
              <div className="relative">
                <input type="text" placeholder="Cari tipe atau merk..." value={search} onChange={(e) => setSearch(e.target.value)} className="input input-bordered w-full pl-10 rounded-xl bg-base-50 focus:bg-base-100 transition-colors" />
                <Search className="w-4 h-4 absolute left-4 top-1/2 -translate-y-1/2 text-base-content/40" />
              </div>
            </div>

            {/* Brand */}
            <div>
              <h3 className="text-sm font-bold mb-3 text-base-content/80 uppercase tracking-wider">Brand</h3>
              <select className="select select-bordered w-full rounded-xl" value={brand} onChange={(e) => setBrand(e.target.value)}>
                {brands.map(b => <option key={b} value={b}>{b}</option>)}
              </select>
            </div>

            {/* Harga */}
            <div>
              <h3 className="text-sm font-bold mb-3 text-base-content/80 uppercase tracking-wider">Harga</h3>
              <div className="space-y-2">
                {prices.map(p => (
                  <label key={p.value} className="flex items-center gap-3 cursor-pointer group">
                    <input type="radio" name="price" className="radio radio-primary radio-sm transition-transform group-hover:scale-110" checked={price === p.value} onChange={() => setPrice(p.value)} />
                    <span className="text-sm font-medium">{p.label}</span>
                  </label>
                ))}
              </div>
            </div>

            {/* RAM */}
            <div>
              <h3 className="text-sm font-bold mb-3 text-base-content/80 uppercase tracking-wider">RAM</h3>
              <div className="flex flex-wrap gap-2">
                {rams.map(r => (
                  <button key={r} onClick={() => setRam(r)} className={`badge px-3 py-3 cursor-pointer font-semibold transition-all duration-300 ${ram === r ? 'badge-primary shadow-md shadow-primary/20 scale-105' : 'badge-ghost border border-base-300 hover:border-primary/50 hover:bg-base-200'}`}>
                    {r}
                  </button>
                ))}
              </div>
            </div>

            {/* Storage */}
            <div>
              <h3 className="text-sm font-bold mb-3 text-base-content/80 uppercase tracking-wider">Penyimpanan</h3>
              <div className="flex flex-wrap gap-2">
                {storages.map(s => (
                  <button key={s} onClick={() => setStorage(s)} className={`badge px-3 py-3 cursor-pointer font-semibold transition-all duration-300 ${storage === s ? 'badge-primary shadow-md shadow-primary/20 scale-105' : 'badge-ghost border border-base-300 hover:border-primary/50 hover:bg-base-200'}`}>
                    {s}
                  </button>
                ))}
              </div>
            </div>

            {/* Kondisi */}
            <div>
              <h3 className="text-sm font-bold mb-3 text-base-content/80 uppercase tracking-wider">Kondisi</h3>
              <div className="flex gap-4">
                {kondisis.map(k => (
                  <label key={k} className="flex items-center gap-2 cursor-pointer group">
                    <input type="radio" name="kondisi" className="radio radio-primary radio-sm transition-transform group-hover:scale-110" checked={kondisi === k} onChange={() => setKondisi(k)} />
                    <span className="text-sm font-medium">{k}</span>
                  </label>
                ))}
              </div>
            </div>

          </div>
        </div>
      </div>

      {/* Main Content */}
      <div className="flex-1 space-y-6">
        
        {/* Top bar */}
        <div className="hidden lg:flex justify-between items-center bg-base-100 p-4 rounded-3xl border border-base-300 shadow-sm">
          <h1 className="text-2xl font-black tracking-tight">Katalog <span className="text-primary">Produk</span> <span className="text-sm font-semibold text-base-content/50 ml-2 bg-base-200 px-2 py-1 rounded-lg">{filteredProducts.length} HP Ditemukan</span></h1>
          <div className="flex items-center gap-3">
            <span className="text-sm text-base-content/70 font-semibold">Urutkan:</span>
            <select className="select select-bordered select-sm w-44 rounded-xl font-medium" value={sort} onChange={(e) => setSort(e.target.value)}>
              {sorts.map(s => <option key={s} value={s}>{s}</option>)}
            </select>
          </div>
        </div>

        {/* Mobile sort */}
        <div className="lg:hidden flex items-center justify-between bg-base-100 p-4 rounded-2xl border border-base-300 mb-4 shadow-sm">
          <span className="text-sm font-bold text-base-content/80">Urutkan:</span>
          <select className="select select-bordered select-sm flex-1 ml-4 rounded-xl font-medium" value={sort} onChange={(e) => setSort(e.target.value)}>
            {sorts.map(s => <option key={s} value={s}>{s}</option>)}
          </select>
        </div>

        {/* Product Grid / Loading / Empty State */}
        {loading ? (
          <div className="grid grid-cols-1 sm:grid-cols-2 xl:grid-cols-3 gap-6">
            {[1, 2, 3, 4, 5, 6].map(i => (
              <div key={i} className="card bg-base-100 shadow-sm border border-base-200 h-full">
                <div className="skeleton h-52 w-full rounded-t-2xl rounded-b-none"></div>
                <div className="card-body p-4 gap-3">
                  <div className="skeleton h-4 w-16"></div>
                  <div className="skeleton h-5 w-3/4"></div>
                  <div className="skeleton h-4 w-1/2 mt-2"></div>
                  <div className="mt-auto pt-4 flex items-end justify-between">
                    <div className="skeleton h-6 w-24"></div>
                    <div className="skeleton h-8 w-20 rounded-xl"></div>
                  </div>
                </div>
              </div>
            ))}
          </div>
        ) : filteredProducts.length === 0 ? (
          <EmptyState 
            icon={Search}
            title="Produk Tidak Ditemukan"
            message="Maaf, kami tidak dapat menemukan smartphone yang sesuai dengan kriteria filter Anda. Coba hapus beberapa filter untuk melihat hasil."
            actionText="Reset Filter"
            actionLink="#"
            showAction={false}
          />
        ) : (
          <div className="grid grid-cols-1 sm:grid-cols-2 xl:grid-cols-3 gap-6">
            {filteredProducts.map(product => (
              <ProductCard key={product.id} product={product} />
            ))}
          </div>
        )}

      </div>
    </div>
  );
}
