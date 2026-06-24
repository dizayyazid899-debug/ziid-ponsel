import React from 'react';
import { Smartphone, Filter, SlidersHorizontal, Search } from 'lucide-react';

export default function Katalog() {
  const dummyProducts = [
    { name: 'iPhone 15 Pro Max', brand: 'Apple', price: 'Rp 22.999.000', tag: 'Terpopuler', img: 'https://images.unsplash.com/photo-1695048133142-1a20484d2569?q=80&w=300&auto=format&fit=crop' },
    { name: 'Samsung Galaxy S24 Ultra', brand: 'Samsung', price: 'Rp 20.499.000', tag: 'Terbaru', img: 'https://images.unsplash.com/photo-1610945265064-0e34e5519bbf?q=80&w=300&auto=format&fit=crop' },
    { name: 'Xiaomi 14 Ultra', brand: 'Xiaomi', price: 'Rp 16.999.000', tag: 'Diskon 5%', img: 'https://images.unsplash.com/photo-1598327105666-5b89351aff97?q=80&w=300&auto=format&fit=crop' },
    { name: 'Asus ROG Phone 8', brand: 'Asus', price: 'Rp 15.999.000', tag: 'Gaming', img: 'https://images.unsplash.com/photo-1511707171634-5f897ff02aa9?q=80&w=300&auto=format&fit=crop' }
  ];

  return (
    <div className="space-y-6">
      <div className="flex flex-col md:flex-row justify-between items-start md:items-center gap-4">
        <div>
          <h1 className="text-3xl font-black tracking-tight">Katalog Ponsel</h1>
          <p className="text-sm text-base-content/60">Jelajahi berbagai smartphone unggulan dengan garansi resmi.</p>
        </div>

        {/* Filter actions */}
        <div className="flex gap-2 w-full md:w-auto">
          <button className="btn btn-outline border-base-300 gap-2 rounded-xl flex-1 md:flex-initial">
            <Filter className="w-4 h-4" /> Filter
          </button>
          <button className="btn btn-outline border-base-300 gap-2 rounded-xl flex-1 md:flex-initial">
            <SlidersHorizontal className="w-4 h-4" /> Urutkan
          </button>
        </div>
      </div>

      {/* Grid Katalog */}
      <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-6">
        {dummyProducts.map((p, idx) => (
          <div key={idx} className="card card-compact bg-base-100 border border-base-300/40 shadow-sm hover:shadow-xl transition-all duration-300 hover:-translate-y-1 group">
            <figure className="relative h-48 bg-base-200 overflow-hidden">
              <img src={p.img} alt={p.name} className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-500" />
              <span className="badge badge-primary absolute top-4 left-4 font-bold rounded-lg shadow-md">{p.tag}</span>
            </figure>
            <div className="card-body p-5">
              <div className="text-xs font-semibold text-primary uppercase tracking-wider mb-0.5">{p.brand}</div>
              <h2 className="card-title text-base font-bold text-base-content line-clamp-1">{p.name}</h2>
              <div className="text-lg font-black text-secondary mt-1">{p.price}</div>
              <div className="card-actions justify-end mt-4">
                <button className="btn btn-primary btn-sm btn-block rounded-lg gap-2 text-white font-bold">
                  Detail Produk <Smartphone className="w-4 h-4" />
                </button>
              </div>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}
