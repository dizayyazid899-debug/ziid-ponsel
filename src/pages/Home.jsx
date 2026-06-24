import React, { useState } from 'react';
import { Link } from 'react-router-dom';
import {
  ShoppingBag, ArrowRight, Star, Shield, Zap, Truck, Headphones,
  Heart, ShoppingCart, Eye, TrendingUp, Sparkles, ChevronRight,
  BadgeCheck, MapPin, Quote
} from 'lucide-react';
import ProductCard from '../components/ProductCard';
import { useProduct } from '../contexts/ProductContext';

// ─── Data ─────────────────────────────────────────────────────────────────────

const stats = [
  { label: 'Ponsel Terjual', value: '50K+', icon: ShoppingBag, color: 'text-primary' },
  { label: 'Rating Pelanggan', value: '4.9★', icon: Star, color: 'text-warning' },
  { label: 'Kota Tersedia', value: '35+', icon: MapPin, color: 'text-secondary' },
  { label: 'Garansi Resmi', value: '100%', icon: Shield, color: 'text-success' },
];

const categories = [
  { name: 'Apple iPhone', slug: 'Apple', icon: '🍎', count: 48, color: 'from-slate-700 to-slate-900', badge: 'Premium' },
  { name: 'Samsung Galaxy', slug: 'Samsung', icon: '💠', count: 72, color: 'from-blue-600 to-blue-900', badge: 'Terlaris' },
  { name: 'Xiaomi / POCO', slug: 'Xiaomi', icon: '🟠', count: 65, color: 'from-orange-500 to-red-700', badge: 'Budget' },
  { name: 'OPPO / Reno', slug: 'OPPO', icon: '🟢', count: 54, color: 'from-emerald-500 to-teal-700', badge: 'Camera King' },
  { name: 'Vivo V-Series', slug: 'Vivo', icon: '🔵', count: 41, color: 'from-sky-500 to-blue-700', badge: 'Selfie' },
  { name: 'Realme GT', slug: 'Realme', icon: '⚡', count: 38, color: 'from-yellow-500 to-orange-600', badge: 'Gaming' },
];



const testimonials = [
  {
    name: 'Budi Santoso', city: 'Jakarta', avatar: 'https://api.dicebear.com/7.x/avataaars/svg?seed=Budi',
    rating: 5, product: 'iPhone 16 Pro Max',
    text: 'Pengalaman belanja sangat menyenangkan! Barang original 100%, pengiriman cepat hanya 2 jam, dan packaging rapi. Pasti balik lagi ke ZIID PONSEL!',
  },
  {
    name: 'Siti Rahayu', city: 'Surabaya', avatar: 'https://api.dicebear.com/7.x/avataaars/svg?seed=Siti',
    rating: 5, product: 'Samsung Galaxy S25',
    text: 'Harga bersaing, staf sangat ramah dan informatif. Cicilan 0% tanpa ribet, proses cepat. Rekomendasi banget buat teman-teman yang mau ganti HP!',
  },
  {
    name: 'Ahmad Fauzi', city: 'Bandung', avatar: 'https://api.dicebear.com/7.x/avataaars/svg?seed=Ahmad',
    rating: 5, product: 'Xiaomi 15 Ultra',
    text: 'Tukar tambah HP lama saya sangat mudah, dihargai dengan harga fair. Tidak ada biaya tersembunyi. Pelayanan A+, top banget deh ZIID PONSEL!',
  },
];

const benefits = [
  { icon: Shield, title: 'Garansi Resmi', desc: '100% original & garansi pabrikan', color: 'text-success' },
  { icon: Truck, title: 'Gratis Ongkir', desc: 'Pengiriman ke seluruh Indonesia', color: 'text-primary' },
  { icon: Headphones, title: 'CS 24/7', desc: 'Siap bantu kapan saja', color: 'text-secondary' },
  { icon: Zap, title: 'Cicilan 0%', desc: 'Tanpa bunga, tanpa ribet', color: 'text-warning' },
];

// ─── Helpers ──────────────────────────────────────────────────────────────────

const formatPrice = (n) => 'Rp ' + n.toLocaleString('id-ID');
const discountPct = (orig, price) => Math.round(((orig - price) / orig) * 100);

// ─── Main ─────────────────────────────────────────────────────────────────────

export default function Home() {
  const { products } = useProduct();
  const newProducts = products.slice(0, 4);
  const bestSellers = products.slice(4, 8);

  return (
    <div className="space-y-16 pb-8">

      {/* ── 1. HERO ──────────────────────────────────────────────────────────── */}
      <section className="relative overflow-hidden rounded-3xl min-h-[480px] flex items-center">
        <div className="absolute inset-0 bg-gradient-to-br from-primary via-indigo-700 to-secondary" />
        <div className="absolute -top-20 -right-20 w-96 h-96 bg-white/5 rounded-full blur-3xl pointer-events-none" />
        <div className="absolute bottom-0 left-1/4 w-64 h-64 bg-accent/20 rounded-full blur-3xl pointer-events-none" />

        {/* Floating phone */}
        <div className="absolute right-0 bottom-0 h-full w-1/2 hidden lg:flex items-end justify-center pr-12 pointer-events-none select-none">
          <div className="relative mb-4" style={{ animation: 'float 3s ease-in-out infinite' }}>
            <div className="w-56 h-[400px] bg-gradient-to-b from-gray-800 to-gray-950 rounded-[3rem] border-4 border-gray-700 shadow-2xl shadow-black/60 relative overflow-hidden">
              <div className="absolute top-3 left-1/2 -translate-x-1/2 w-20 h-5 bg-gray-950 rounded-full z-10" />
              <img
                src="https://images.unsplash.com/photo-1592750475338-74b7b21085ab?w=600&q=80"
                alt="Hero phone"
                className="absolute inset-0 w-full h-full object-cover opacity-80"
              />
              <div className="absolute inset-0 bg-gradient-to-br from-white/10 to-transparent rounded-[2.5rem]" />
            </div>
            {/* Floating badges */}
            <div className="absolute -left-16 top-16 bg-white/95 backdrop-blur shadow-xl rounded-2xl p-3 text-xs font-bold text-gray-800 flex items-center gap-2">
              <BadgeCheck className="w-5 h-5 text-success flex-shrink-0" /> 100% Original
            </div>
            <div className="absolute -right-12 top-36 bg-white/95 backdrop-blur shadow-xl rounded-2xl p-3 text-xs font-bold text-gray-800 flex items-center gap-2">
              <Zap className="w-5 h-5 text-warning flex-shrink-0" /> Cicilan 0%
            </div>
            <div className="absolute -left-14 bottom-24 bg-white/95 backdrop-blur shadow-xl rounded-2xl p-3 text-xs font-bold text-gray-800 flex items-center gap-2">
              <Truck className="w-5 h-5 text-primary flex-shrink-0" /> Gratis Ongkir
            </div>
          </div>
        </div>

        <div className="relative z-10 p-8 md:p-14 lg:max-w-[55%] space-y-6">
          <div className="inline-flex items-center gap-2 px-3 py-1.5 rounded-full bg-white/10 backdrop-blur border border-white/20 text-xs font-semibold text-white uppercase tracking-wider">
            <Sparkles className="w-3.5 h-3.5 text-yellow-300 fill-yellow-300" />
            🔥 Flash Sale — Hemat hingga 40%
          </div>

          <h1 className="text-4xl md:text-5xl lg:text-6xl font-black leading-tight tracking-tight text-white">
            Temukan Ponsel<br />
            <span className="text-yellow-300 drop-shadow">Impian Kamu</span><br />
            <span className="text-white/80 text-3xl md:text-4xl font-extrabold">dengan Harga Terbaik!</span>
          </h1>

          <p className="text-white/75 text-base md:text-lg leading-relaxed max-w-md">
            Ribuan pilihan smartphone original, garansi resmi, cicilan 0%, dan pengiriman cepat ke seluruh Indonesia.
          </p>

          <div className="flex flex-wrap gap-3 pt-2">
            <Link to="/products" className="btn bg-white text-primary border-none hover:bg-yellow-300 hover:text-neutral font-bold gap-2 rounded-xl px-7 shadow-xl shadow-black/20 hover:scale-105 transition-all duration-300">
              <ShoppingBag className="w-4 h-4" /> Belanja Sekarang
            </Link>
            <Link to="/sell" className="btn btn-outline border-white/40 text-white hover:bg-white/15 hover:border-white font-bold gap-2 rounded-xl px-7 transition-all duration-300">
              Jual HP Kamu <ArrowRight className="w-4 h-4" />
            </Link>
          </div>

          <div className="flex flex-wrap gap-4 pt-2">
            {['50K+ Terjual', '4.9★ Rating', 'Garansi Resmi', 'COD Tersedia'].map((t) => (
              <span key={t} className="flex items-center gap-1.5 text-white/70 text-xs font-medium">
                <BadgeCheck className="w-3.5 h-3.5 text-success" /> {t}
              </span>
            ))}
          </div>
        </div>
      </section>

      {/* ── 2. BENEFITS ──────────────────────────────────────────────────────── */}
      <section className="grid grid-cols-2 lg:grid-cols-4 gap-4">
        {benefits.map((b) => {
          const Icon = b.icon;
          return (
            <div key={b.title} className="flex items-center gap-3 bg-base-100 border border-base-300/40 rounded-2xl p-4 shadow-sm hover:shadow-md hover:border-primary/20 transition-all duration-300 group">
              <div className={`p-2.5 rounded-xl bg-base-200 group-hover:scale-110 transition-transform ${b.color}`}>
                <Icon className="w-5 h-5" />
              </div>
              <div>
                <p className="font-bold text-sm text-base-content">{b.title}</p>
                <p className="text-xs text-base-content/50">{b.desc}</p>
              </div>
            </div>
          );
        })}
      </section>

      {/* ── 3. STATISTIK ─────────────────────────────────────────────────────── */}
      <section className="relative overflow-hidden bg-gradient-to-r from-primary/5 via-base-100 to-secondary/5 border border-base-300/30 rounded-3xl p-8 md:p-12">
        <div className="grid grid-cols-2 lg:grid-cols-4 gap-8 text-center">
          {stats.map((s, i) => {
            const Icon = s.icon;
            return (
              <div key={i} className="space-y-3 group">
                <div className="flex justify-center">
                  <div className={`p-3 rounded-2xl bg-base-200 group-hover:scale-110 transition-transform ${s.color}`}>
                    <Icon className="w-7 h-7" />
                  </div>
                </div>
                <div className="text-4xl font-black bg-gradient-to-r from-primary to-secondary bg-clip-text text-transparent">
                  {s.value}
                </div>
                <div className="text-sm font-medium text-base-content/60">{s.label}</div>
              </div>
            );
          })}
        </div>
      </section>

      {/* ── 4. KATEGORI HP ───────────────────────────────────────────────────── */}
      <section className="space-y-6">
        <div className="flex items-end justify-between">
          <div>
            <p className="text-xs font-bold uppercase tracking-widest text-primary mb-1">Jelajahi</p>
            <h2 className="text-3xl font-black tracking-tight">Kategori Brand</h2>
          </div>
          <Link to="/products" className="btn btn-outline btn-primary btn-sm gap-1.5 rounded-xl hover:scale-105 transition-transform">
            Semua Produk <ChevronRight className="w-4 h-4" />
          </Link>
        </div>

        <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-6 gap-4">
          {categories.map((cat) => (
            <Link
              to={`/products?brand=${cat.slug}`}
              key={cat.slug}
              className="group relative overflow-hidden rounded-2xl"
            >
              <div className={`bg-gradient-to-br ${cat.color} p-5 text-white text-center space-y-2 transition-all duration-300 group-hover:scale-105 group-hover:shadow-xl shadow-md min-h-[130px] flex flex-col items-center justify-center`}>
                <span className="text-4xl">{cat.icon}</span>
                <p className="font-black text-sm leading-tight">{cat.name}</p>
                <span className="badge badge-sm bg-white/20 border-0 text-white text-[10px] font-semibold">{cat.badge}</span>
                <p className="text-white/70 text-[11px]">{cat.count} produk</p>
              </div>
            </Link>
          ))}
        </div>
      </section>

      {/* ── 5. PRODUK TERBARU ─────────────────────────────────────────────────── */}
      <section className="space-y-6">
        <div className="flex items-end justify-between">
          <div>
            <p className="text-xs font-bold uppercase tracking-widest text-primary mb-1">Koleksi</p>
            <h2 className="text-3xl font-black tracking-tight">Produk Terbaru</h2>
            <p className="text-sm text-base-content/55 mt-1">Smartphone terbaru pilihan editor ZIID PONSEL</p>
          </div>
          <Link to="/products?sort=newest" className="btn btn-outline btn-primary btn-sm gap-1.5 rounded-xl hover:scale-105 transition-transform">
            Lihat Semua <ChevronRight className="w-4 h-4" />
          </Link>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5">
          {newProducts.map((p) => (
            <ProductCard key={p.id} product={p} />
          ))}
        </div>
      </section>

      {/* ── PROMO BANNER ─────────────────────────────────────────────────────── */}
      <section className="relative overflow-hidden rounded-3xl bg-gradient-to-r from-accent via-pink-600 to-orange-500 p-8 md:p-10 text-white shadow-xl shadow-accent/20">
        <div className="absolute right-0 top-0 w-80 h-80 bg-white/5 rounded-full blur-3xl -mr-20 -mt-20 pointer-events-none" />
        <div className="relative z-10 flex flex-col md:flex-row items-center justify-between gap-6">
          <div className="space-y-3">
            <span className="badge bg-white/20 border-0 text-white font-bold uppercase text-xs tracking-wider px-3 py-1">
              ⚡ Flash Sale — Berakhir Hari Ini
            </span>
            <h3 className="text-2xl md:text-3xl font-black">Tukar HP Lama, Dapat HP Baru!</h3>
            <p className="text-white/80 text-sm max-w-md leading-relaxed">
              Bawa HP lama Anda, dapatkan taksiran harga terbaik & bawa pulang smartphone impian hari ini juga. Tanpa ribet, tanpa syarat tersembunyi.
            </p>
            <div className="flex gap-3 flex-wrap pt-1">
              <Link to="/sell" className="btn bg-white text-accent border-none font-bold hover:bg-yellow-100 gap-1.5 rounded-xl shadow-lg hover:scale-105 transition-all">
                <Zap className="w-4 h-4" /> Tukar Sekarang
              </Link>
              <Link to="/products" className="btn btn-outline border-white/40 text-white hover:bg-white/10 rounded-xl">
                Lihat Promo
              </Link>
            </div>
          </div>
          <div className="text-center space-y-1 flex-shrink-0">
            <div className="text-6xl md:text-7xl font-black text-yellow-300 drop-shadow-lg">40%</div>
            <div className="text-white/90 font-semibold text-lg">Hemat hingga</div>
            <div className="text-white/60 text-xs">*Berlaku untuk produk pilihan</div>
          </div>
        </div>
      </section>

      {/* ── 6. PRODUK TERLARIS ────────────────────────────────────────────────── */}
      <section className="space-y-6">
        <div className="flex items-end justify-between">
          <div>
            <p className="text-xs font-bold uppercase tracking-widest text-error mb-1">🔥 Populer</p>
            <h2 className="text-3xl font-black tracking-tight">Produk Terlaris</h2>
            <p className="text-sm text-base-content/55 mt-1">Paling banyak dibeli pelanggan ZIID PONSEL</p>
          </div>
          <Link to="/products?sort=bestseller" className="btn btn-outline btn-error btn-sm gap-1.5 rounded-xl hover:scale-105 transition-transform">
            Lihat Semua <TrendingUp className="w-4 h-4" />
          </Link>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-5 gap-5">
          {/* Featured #1 */}
          <div className="lg:col-span-2 card bg-gradient-to-br from-primary/5 to-secondary/5 border border-primary/20 shadow-lg overflow-hidden group hover:shadow-xl transition-all duration-300">
              {bestSellers[0] && (
                <>
                  <div className="relative overflow-hidden h-64 bg-base-200/50">
                    <img
                      src={bestSellers[0].image || bestSellers[0].gambar}
                      alt={bestSellers[0].name || bestSellers[0].nama}
                      className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
                      onError={(e) => { e.target.src = `https://placehold.co/600x400/6366f1/ffffff?text=${encodeURIComponent(bestSellers[0].brand)}`; }}
                    />
                    <div className="absolute top-3 left-3">
                      <span className="badge badge-primary font-black text-white px-3 py-2 text-sm shadow-lg">
                        🏆 {bestSellers[0].badge || '#1 Terlaris'}
                      </span>
                    </div>
                  </div>
                  <div className="card-body p-5 gap-2">
                    <p className="text-xs text-base-content/50 font-bold uppercase tracking-wide">{bestSellers[0].brand}</p>
                    <h3 className="text-xl font-black">{bestSellers[0].name || bestSellers[0].nama}</h3>
                    <div className="flex items-center gap-1.5">
                      {[...Array(5)].map((_, i) => (
                        <Star key={i} className="w-4 h-4 fill-warning text-warning" />
                      ))}
                      <span className="text-sm text-base-content/60 ml-1">
                        {bestSellers[0].rating} · {bestSellers[0].reviews?.toLocaleString('id-ID')} ulasan
                      </span>
                    </div>
                    <p className="text-success text-sm font-bold">{bestSellers[0].sold || 'Banyak Terjual'}</p>
                    <div className="flex items-center justify-between mt-2">
                      <span className="text-2xl font-black text-primary">{formatPrice(bestSellers[0].price || bestSellers[0].harga)}</span>
                      <Link to={`/products/${bestSellers[0].id}`} className="btn btn-primary btn-sm gap-1.5">
                        <ShoppingCart className="w-4 h-4" /> Beli
                      </Link>
                    </div>
                  </div>
                </>
              )}
          </div>

          {/* Others */}
          <div className="lg:col-span-3 grid grid-cols-1 sm:grid-cols-2 gap-5">
            {bestSellers.slice(1).map((p, idx) => (
              <div key={p.id} className="card card-side bg-base-100 border border-base-300/30 shadow-sm hover:shadow-md hover:border-primary/20 transition-all duration-300 overflow-hidden group hover:-translate-y-0.5">
                <figure className="relative w-32 flex-shrink-0 overflow-hidden bg-base-200/50">
                  <img
                    src={p.image || p.gambar}
                    alt={p.name || p.nama}
                    className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
                    onError={(e) => { e.target.src = `https://placehold.co/200x200/6366f1/ffffff?text=${encodeURIComponent(p.brand)}`; }}
                  />
                  <span className="absolute top-2 left-2 badge badge-sm bg-error text-white border-0 font-bold text-[10px] shadow">
                    #{idx + 2}
                  </span>
                </figure>
                <div className="card-body p-4 gap-1.5 justify-center">
                  <p className="text-[10px] text-base-content/50 font-bold uppercase tracking-wide">{p.brand}</p>
                  <h4 className="font-black text-sm leading-tight">{p.name || p.nama}</h4>
                  <div className="flex items-center gap-1">
                    <Star className="w-3 h-3 fill-warning text-warning" />
                    <span className="text-xs text-base-content/60">{p.rating} · {p.reviews?.toLocaleString('id-ID')} ulasan</span>
                  </div>
                  <p className="text-[11px] text-success font-semibold">{p.sold || 'Terjual'}</p>
                  <div className="font-black text-base text-primary">{formatPrice(p.price || p.harga)}</div>
                  <Link to={`/products/${p.id}`} className="btn btn-primary btn-xs gap-1 mt-1 w-fit">
                    <ShoppingCart className="w-3 h-3" /> Tambah
                  </Link>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ── 7. TESTIMONI ─────────────────────────────────────────────────────── */}
      <section className="space-y-6">
        <div className="text-center space-y-2 max-w-xl mx-auto">
          <p className="text-xs font-bold uppercase tracking-widest text-secondary">Ulasan Pelanggan</p>
          <h2 className="text-3xl font-black tracking-tight">Mereka Sudah Merasakan</h2>
          <p className="text-sm text-base-content/55">Ribuan pelanggan puas berbelanja di ZIID PONSEL</p>
          <div className="flex items-center justify-center gap-2 mt-2">
            <div className="flex">
              {[...Array(5)].map((_, i) => (
                <Star key={i} className="w-5 h-5 fill-warning text-warning" />
              ))}
            </div>
            <span className="font-black text-lg">4.9</span>
            <span className="text-base-content/50 text-sm">dari 12.000+ ulasan</span>
          </div>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          {testimonials.map((t, i) => (
            <div key={i} className="card bg-base-100 border border-base-300/30 shadow-sm hover:shadow-lg hover:-translate-y-1 hover:border-primary/20 transition-all duration-300 p-6 space-y-4">
              <Quote className="w-8 h-8 text-primary/20 fill-primary/10" />
              <p className="text-sm text-base-content/70 leading-relaxed italic">"{t.text}"</p>
              <div className="flex gap-1">
                {[...Array(t.rating)].map((_, j) => (
                  <Star key={j} className="w-4 h-4 fill-warning text-warning" />
                ))}
              </div>
              <div className="flex items-center gap-3 pt-2 border-t border-base-300/30">
                <div className="avatar">
                  <div className="w-10 rounded-full ring ring-primary/20 ring-offset-1">
                    <img src={t.avatar} alt={t.name} />
                  </div>
                </div>
                <div>
                  <p className="font-bold text-sm text-base-content">{t.name}</p>
                  <p className="text-xs text-base-content/50">{t.city} · Beli {t.product}</p>
                </div>
                <BadgeCheck className="w-5 h-5 text-success ml-auto flex-shrink-0" title="Verified Buyer" />
              </div>
            </div>
          ))}
        </div>
      </section>

      {/* ── 8. CTA BOTTOM ────────────────────────────────────────────────────── */}
      <section className="relative overflow-hidden rounded-3xl bg-gradient-to-br from-neutral via-slate-800 to-slate-900 p-10 md:p-14 text-center text-white space-y-6 shadow-2xl">
        <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_center,_var(--tw-gradient-stops))] from-primary/20 via-transparent to-transparent pointer-events-none" />
        <div className="relative z-10 space-y-4 max-w-xl mx-auto">
          <div className="inline-flex items-center gap-2 px-3 py-1.5 rounded-full bg-white/10 border border-white/10 text-xs font-semibold uppercase tracking-wider">
            <Sparkles className="w-3.5 h-3.5 text-yellow-300 fill-yellow-300" /> Bergabung Sekarang
          </div>
          <h2 className="text-3xl md:text-4xl font-black leading-tight">
            Siap Temukan HP <span className="text-yellow-300">Impian Kamu?</span>
          </h2>
          <p className="text-white/65 text-sm leading-relaxed">
            Daftar sekarang dan dapatkan voucher selamat datang senilai Rp 200.000 untuk pembelian pertamamu!
          </p>
          <div className="flex flex-wrap gap-3 justify-center pt-2">
            <Link to="/register" className="btn bg-primary border-none text-white font-bold gap-2 rounded-xl px-8 hover:scale-105 transition-all shadow-lg shadow-primary/30">
              Daftar Gratis <ArrowRight className="w-4 h-4" />
            </Link>
            <Link to="/products" className="btn btn-outline border-white/30 text-white hover:bg-white/10 rounded-xl px-8">
              Lihat Katalog
            </Link>
          </div>
        </div>
      </section>

    </div>
  );
}
