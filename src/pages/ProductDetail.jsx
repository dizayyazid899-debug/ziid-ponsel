import React, { useState, useMemo } from 'react';
import { useParams, Link, useNavigate } from 'react-router-dom';
import {
  ArrowLeft, Heart, ShoppingCart, Star, Shield, Truck,
  RefreshCcw, Zap, MessageCircle, ChevronLeft, ChevronRight,
  Package, Cpu, HardDrive, MemoryStick, Battery, Camera,
  Smartphone, Palette, CheckCircle, XCircle
} from 'lucide-react';
import { useCart } from '../contexts/CartContext';
import { useWishlist } from '../contexts/WishlistContext';
import { useProduct } from '../contexts/ProductContext';

// --- Dummy Data Extensions ---
const specsMap = {
  1: { layar: '6.7" Super Retina XDR OLED', prosesor: 'Apple A17 Pro', kamera: '48 MP + 12 MP + 12 MP', baterai: '4422 mAh', os: 'iOS 17', berat: '221 g', dimensi: '159.9 x 76.7 x 8.25 mm' },
  2: { layar: '6.8" Dynamic AMOLED 2X 120Hz', prosesor: 'Snapdragon 8 Gen 3', kamera: '200 MP + 50 MP + 10 MP + 12 MP', baterai: '5000 mAh', os: 'Android 14 (One UI 6)', berat: '232 g', dimensi: '163.4 x 79 x 8.6 mm' },
  3: { layar: '6.67" LTPO AMOLED 120Hz', prosesor: 'Snapdragon 8 Gen 3', kamera: '50 MP + 50 MP + 50 MP', baterai: '4610 mAh', os: 'Android 14 (MIUI 15)', berat: '223 g', dimensi: '161.4 x 75.3 x 8.5 mm' },
  4: { layar: '6.82" LTPO OLED 120Hz', prosesor: 'Dimensity 9300', kamera: '50 MP + 50 MP + 64 MP', baterai: '5000 mAh', os: 'Android 14 (ColorOS 14)', berat: '219 g', dimensi: '163.9 x 76 x 9.5 mm' },
  5: { layar: '6.78" LTPO AMOLED 120Hz', prosesor: 'Dimensity 9300+', kamera: '50 MP + 50 MP + 50 MP', baterai: '5400 mAh', os: 'Android 14 (OriginOS 4)', berat: '225 g', dimensi: '164.4 x 75.9 x 9.5 mm' },
};

const galleryMap = {
  1: [
    'https://images.unsplash.com/photo-1695048133142-1a20484d2569?q=80&w=800&auto=format&fit=crop',
    'https://images.unsplash.com/photo-1510557880182-3d4d3cba35a5?q=80&w=800&auto=format&fit=crop',
    'https://images.unsplash.com/photo-1592899677977-9c10ca588bbd?q=80&w=800&auto=format&fit=crop',
    'https://images.unsplash.com/photo-1512054502232-10a0a035d672?q=80&w=800&auto=format&fit=crop',
  ],
  2: [
    'https://images.unsplash.com/photo-1610945415295-d9bbf067e59c?q=80&w=800&auto=format&fit=crop',
    'https://images.unsplash.com/photo-1546054454-aa26e2b734c7?q=80&w=800&auto=format&fit=crop',
    'https://images.unsplash.com/photo-1605236453806-6ff36851218e?q=80&w=800&auto=format&fit=crop',
  ],
};

const reviewsData = [
  { id: 1, user: 'Budi Santoso', avatar: 'https://i.pravatar.cc/40?img=1', rating: 5, date: '20 Jun 2025', comment: 'Kualitasnya luar biasa! Sangat puas dengan pembelian ini. Pengirimannya cepat dan kondisi barang sesuai deskripsi. Recommended banget!', verified: true },
  { id: 2, user: 'Siti Rahma', avatar: 'https://i.pravatar.cc/40?img=5', rating: 4, date: '18 Jun 2025', comment: 'Produknya bagus, performa kamera memang top. Cuma box agak sedikit lecet tapi unit oke. Seller responsif dan fast respon.', verified: true },
  { id: 3, user: 'Ahmad Fauzi', avatar: 'https://i.pravatar.cc/40?img=3', rating: 5, date: '15 Jun 2025', comment: 'Ini smartphone terbaik yang pernah saya pakai. Baterai tahan lama dan performa gaming tidak ada saingannya di kelas ini.', verified: false },
  { id: 4, user: 'Dewi Lestari', avatar: 'https://i.pravatar.cc/40?img=10', rating: 5, date: '10 Jun 2025', comment: 'Sangat puas! Warna Natural Titanium memang elegan banget di tangan. Terima kasih seller, semoga makin sukses.', verified: true },
  { id: 5, user: 'Rizky Maulana', avatar: 'https://i.pravatar.cc/40?img=7', rating: 4, date: '8 Jun 2025', comment: 'Produk asli dan sesuai spesifikasi. Proses pembelian mudah. Sedikit sayang tidak ada charger dalam box.', verified: true },
];

const specIcons = { layar: Smartphone, prosesor: Cpu, kamera: Camera, baterai: Battery, os: Package, berat: Package, dimensi: Package };

function StarRating({ rating, size = 'sm' }) {
  const sz = size === 'sm' ? 'w-4 h-4' : 'w-5 h-5';
  return (
    <div className="flex items-center gap-0.5">
      {[1, 2, 3, 4, 5].map(i => (
        <Star key={i} className={`${sz} ${i <= Math.round(rating) ? 'fill-warning text-warning' : 'text-base-300'}`} />
      ))}
    </div>
  );
}

function RatingBar({ stars, count, total }) {
  const pct = total > 0 ? Math.round((count / total) * 100) : 0;
  return (
    <div className="flex items-center gap-3 text-sm">
      <span className="w-3 text-right font-semibold text-base-content/70">{stars}</span>
      <Star className="w-3.5 h-3.5 fill-warning text-warning flex-shrink-0" />
      <div className="flex-1 bg-base-200 rounded-full h-2 overflow-hidden">
        <div className="h-full bg-warning rounded-full transition-all duration-700" style={{ width: `${pct}%` }} />
      </div>
      <span className="w-8 text-base-content/50 text-xs">{count}</span>
    </div>
  );
}

export default function ProductDetail() {
  const { id } = useParams();
  const navigate = useNavigate();
  const { products } = useProduct();
  const product = useMemo(() => products.find(p => p.id === parseInt(id)), [id, products]);
  const { addToCart, isInCart } = useCart();
  const { toggleWishlist, isWishlisted } = useWishlist();

  const [activeImg, setActiveImg] = useState(0);
  const [qty, setQty] = useState(1);
  const [added, setAdded] = useState(false);
  const [activeTab, setActiveTab] = useState('specs');

  const wishlisted = product ? isWishlisted(product.id) : false;

  if (!product) {
    return (
      <div className="min-h-[60vh] flex flex-col items-center justify-center text-center gap-6">
        <div className="text-8xl">📭</div>
        <h1 className="text-3xl font-black">Produk Tidak Ditemukan</h1>
        <p className="text-base-content/60">Produk yang Anda cari tidak tersedia atau telah dihapus.</p>
        <Link to="/products" className="btn btn-primary rounded-xl gap-2"><ArrowLeft className="w-4 h-4" /> Kembali ke Katalog</Link>
      </div>
    );
  }

  const specs = specsMap[product.id] || {
    layar: 'Lihat deskripsi', prosesor: 'Lihat deskripsi', kamera: 'Lihat deskripsi',
    baterai: 'Lihat deskripsi', os: 'Android', berat: '-', dimensi: '-'
  };

  const gallery = galleryMap[product.id] || [product.gambar, product.gambar, product.gambar];

  const ratingDist = { 5: 3, 4: 2, 3: 0, 2: 0, 1: 0 };
  const totalReviews = Object.values(ratingDist).reduce((a, b) => a + b, 0);

  const handleAddCart = () => {
    addToCart(product, qty);
    setAdded(true);
    setTimeout(() => setAdded(false), 2000);
  };

  const handleWishlist = () => {
    toggleWishlist(product);
  };

  const prevImg = () => setActiveImg(i => (i - 1 + gallery.length) % gallery.length);
  const nextImg = () => setActiveImg(i => (i + 1) % gallery.length);

  return (
    <div className="animate-fade-in space-y-10 pb-12">

      {/* Breadcrumb */}
      <div className="flex items-center gap-2 text-sm text-base-content/50 font-medium">
        <Link to="/" className="hover:text-primary transition-colors">Beranda</Link>
        <span>/</span>
        <Link to="/products" className="hover:text-primary transition-colors">Produk</Link>
        <span>/</span>
        <span className="text-base-content font-semibold truncate max-w-[200px]">{product.nama}</span>
      </div>

      <div className="grid lg:grid-cols-2 gap-10 xl:gap-16">

        {/* ─── LEFT: Gallery ─── */}
        <div className="space-y-4">
          {/* Main Image */}
          <div className="relative rounded-3xl overflow-hidden bg-base-200 aspect-square shadow-xl group">
            <img
              src={gallery[activeImg]}
              alt={product.nama}
              className="w-full h-full object-cover transition-all duration-500"
            />
            {/* Arrows */}
            <button onClick={prevImg} className="absolute left-3 top-1/2 -translate-y-1/2 btn btn-circle btn-sm bg-black/40 backdrop-blur-md border-none text-white hover:bg-black/60 opacity-0 group-hover:opacity-100 transition-all">
              <ChevronLeft className="w-4 h-4" />
            </button>
            <button onClick={nextImg} className="absolute right-3 top-1/2 -translate-y-1/2 btn btn-circle btn-sm bg-black/40 backdrop-blur-md border-none text-white hover:bg-black/60 opacity-0 group-hover:opacity-100 transition-all">
              <ChevronRight className="w-4 h-4" />
            </button>
            {/* Kondisi badge */}
            <div className="absolute top-4 left-4">
              {product.kondisi === 'Baru' ? (
                <span className="badge badge-primary badge-lg font-bold shadow-lg">✓ Baru</span>
              ) : (
                <span className="badge badge-warning badge-lg font-bold shadow-lg">Bekas</span>
              )}
            </div>
            {/* Counter indicator */}
            <div className="absolute bottom-4 right-4 bg-black/50 backdrop-blur-md text-white text-xs font-bold px-3 py-1.5 rounded-full">
              {activeImg + 1} / {gallery.length}
            </div>
          </div>

          {/* Thumbnails */}
          <div className="flex gap-3 overflow-x-auto pb-1">
            {gallery.map((img, i) => (
              <button key={i} onClick={() => setActiveImg(i)}
                className={`flex-shrink-0 w-20 h-20 rounded-2xl overflow-hidden border-2 transition-all duration-300 ${activeImg === i ? 'border-primary shadow-lg shadow-primary/30 scale-105' : 'border-base-300 hover:border-primary/40'}`}>
                <img src={img} alt={`thumb-${i}`} className="w-full h-full object-cover" />
              </button>
            ))}
          </div>

          {/* Seller Card */}
          <div className="bg-base-100 border border-base-300 rounded-2xl p-5 flex items-center justify-between shadow-sm">
            <div className="flex items-center gap-4">
              <div className="w-12 h-12 rounded-full bg-gradient-to-br from-primary to-secondary flex items-center justify-center text-primary-content font-black text-lg shadow">
                Z
              </div>
              <div>
                <p className="font-black text-base">Ziid Official Store</p>
                <div className="flex items-center gap-2 mt-0.5">
                  <div className="w-2 h-2 rounded-full bg-success animate-pulse" />
                  <span className="text-xs text-success font-semibold">Online</span>
                  <span className="text-xs text-base-content/50">• Respons cepat</span>
                </div>
              </div>
            </div>
            <Link to="#" className="btn btn-sm btn-outline rounded-xl font-bold gap-2">
              <MessageCircle className="w-4 h-4" /> Chat
            </Link>
          </div>
        </div>

        {/* ─── RIGHT: Info ─── */}
        <div className="space-y-6">

          {/* Brand & Name */}
          <div>
            <div className="flex items-center gap-3 mb-2">
              <span className="text-xs font-black text-primary uppercase tracking-widest bg-primary/10 px-3 py-1.5 rounded-lg">{product.brand}</span>
              <span className="badge badge-ghost border border-base-300 text-xs font-semibold">{product.warna}</span>
            </div>
            <h1 className="text-3xl md:text-4xl font-black text-base-content leading-tight">{product.name || product.nama}</h1>
          </div>

          {/* Rating summary */}
          <div className="flex items-center gap-4">
            <StarRating rating={product.rating} size="md" />
            <span className="font-black text-xl">{product.rating}</span>
            <span className="text-base-content/50 text-sm">({totalReviews} ulasan)</span>
            <span className="text-base-content/30">•</span>
            <span className={`text-sm font-semibold ${product.stok > 0 ? 'text-success' : 'text-error'}`}>
              {product.stok > 0 ? `Stok: ${product.stok}` : 'Habis'}
            </span>
          </div>

          {/* Price */}
          <div className="bg-gradient-to-r from-primary/5 to-secondary/5 border border-primary/10 rounded-2xl p-5">
            <p className="text-4xl sm:text-5xl font-black text-primary tracking-tight">
              Rp {(product.harga || product.price || 0).toLocaleString('id-ID')}
            </p>
            <p className="text-xs text-base-content/50 font-medium">
              ≈ Rp {Math.round((product.harga || product.price || 0) / 12).toLocaleString('id-ID')} / bulan (cicilan 12 bulan)
            </p>
          </div>

          {/* Quick Specs Badges */}
          <div className="flex flex-wrap gap-2">
            {[
              { icon: MemoryStick, label: `RAM ${product.ram}` },
              { icon: HardDrive, label: `Storage ${product.storage}` },
              { icon: Smartphone, label: product.kondisi },
              { icon: Palette, label: product.warna },
            ].map(({ icon: Icon, label }) => (
              <div key={label} className="flex items-center gap-2 bg-base-200 rounded-xl px-3 py-2 text-sm font-semibold text-base-content/80">
                <Icon className="w-4 h-4 text-primary" />
                <span>{label}</span>
              </div>
            ))}
          </div>

          {/* Description */}
          <p className="text-base-content/70 leading-relaxed text-sm border-l-4 border-primary/30 pl-4 py-1 italic">
            {product.deskripsi}
          </p>

          {/* Guarantees */}
          <div className="grid grid-cols-3 gap-3">
            {[
              { icon: Shield, label: 'Garansi Resmi', sub: '1 Tahun' },
              { icon: Truck, label: 'Gratis Ongkir', sub: 'Se-Indonesia' },
              { icon: RefreshCcw, label: 'Retur', sub: '7 Hari' },
            ].map(({ icon: Icon, label, sub }) => (
              <div key={label} className="bg-base-100 border border-base-200 hover:border-primary/30 rounded-2xl p-3 flex flex-col items-center gap-1.5 text-center transition-colors shadow-sm">
                <div className="w-10 h-10 bg-primary/10 rounded-xl flex items-center justify-center">
                  <Icon className="w-5 h-5 text-primary" />
                </div>
                <p className="text-xs font-bold text-base-content/80 leading-tight">{label}</p>
                <p className="text-xs text-base-content/50">{sub}</p>
              </div>
            ))}
          </div>

          {/* Qty Selector */}
          <div className="flex items-center gap-4">
            <span className="text-sm font-bold text-base-content/70">Jumlah:</span>
            <div className="flex items-center border border-base-300 rounded-xl overflow-hidden">
              <button onClick={() => setQty(Math.max(1, qty - 1))}
                className="w-10 h-10 flex items-center justify-center text-xl font-bold hover:bg-base-200 transition-colors text-base-content/70 hover:text-primary">
                −
              </button>
              <span className="w-12 text-center font-black text-lg">{qty}</span>
              <button onClick={() => setQty(Math.min(product.stok, qty + 1))}
                className="w-10 h-10 flex items-center justify-center text-xl font-bold hover:bg-base-200 transition-colors text-base-content/70 hover:text-primary">
                +
              </button>
            </div>
            <span className="text-xs text-base-content/40 font-semibold">Maks. {product.stok} unit</span>
          </div>

          {/* Action Buttons */}
          <div className="grid grid-cols-2 gap-3">
            <button
              onClick={handleWishlist}
              className={`btn rounded-2xl font-bold gap-2 transition-all duration-300 ${wishlisted ? 'bg-red-50 border-red-300 text-red-500 hover:bg-red-100' : 'btn-outline hover:border-red-400 hover:text-red-500'}`}>
              <Heart className={`w-5 h-5 ${wishlisted ? 'fill-red-500' : ''}`} />
              {wishlisted ? 'Tersimpan' : 'Wishlist'}
            </button>

            <Link to="#" className="btn btn-outline btn-secondary rounded-2xl font-bold gap-2">
              <MessageCircle className="w-5 h-5" />
              Chat Penjual
            </Link>

            <button
              onClick={handleAddCart}
              disabled={product.stok === 0}
              className={`btn rounded-2xl font-bold gap-2 transition-all duration-300 ${added ? 'btn-success' : 'btn-outline btn-primary'}`}>
              {added ? (
                <><CheckCircle className="w-5 h-5" /> Ditambahkan!</>
              ) : (
                <><ShoppingCart className="w-5 h-5" /> Keranjang</>
              )}
            </button>

            <button
              onClick={() => {
                addToCart(product, qty);
                navigate('/checkout');
              }}
              className="btn btn-primary rounded-2xl font-bold gap-2 shadow-lg shadow-primary/30 hover:shadow-primary/50 transition-shadow">
              <Zap className="w-5 h-5" />
              Beli Sekarang
            </button>
          </div>

        </div>
      </div>

      {/* ─── Tabs: Specs & Reviews ─── */}
      <div className="bg-base-100 border border-base-200 rounded-3xl overflow-hidden shadow-sm">

        {/* Tab Headers */}
        <div className="flex border-b border-base-200">
          {['specs', 'reviews'].map(tab => (
            <button key={tab} onClick={() => setActiveTab(tab)}
              className={`flex-1 py-5 font-black text-base transition-all duration-300 ${activeTab === tab ? 'text-primary border-b-2 border-primary bg-primary/5' : 'text-base-content/50 hover:text-base-content hover:bg-base-200/50'}`}>
              {tab === 'specs' ? '📋 Spesifikasi Lengkap' : `⭐ Ulasan (${totalReviews})`}
            </button>
          ))}
        </div>

        {/* Tab Content */}
        <div className="p-6 lg:p-10">

          {activeTab === 'specs' && (
            <div className="space-y-4">
              <div className="grid sm:grid-cols-2 gap-4">
                {/* Fixed fields from product */}
                {[
                  { key: 'RAM', val: product.ram, icon: MemoryStick },
                  { key: 'Penyimpanan', val: product.storage, icon: HardDrive },
                  { key: 'Warna', val: product.warna, icon: Palette },
                  { key: 'Kondisi', val: product.kondisi, icon: CheckCircle },
                ].map(({ key, val, icon: Icon }) => (
                  <div key={key} className="flex items-start gap-4 p-4 bg-base-50 hover:bg-base-200/40 border border-base-200 rounded-2xl transition-colors group">
                    <div className="w-10 h-10 bg-primary/10 rounded-xl flex items-center justify-center flex-shrink-0 group-hover:bg-primary/20 transition-colors">
                      <Icon className="w-5 h-5 text-primary" />
                    </div>
                    <div>
                      <p className="text-xs font-bold text-base-content/50 uppercase tracking-wider">{key}</p>
                      <p className="font-bold text-base-content mt-0.5">{val}</p>
                    </div>
                  </div>
                ))}
                {/* Extended specs */}
                {Object.entries(specs).map(([key, val]) => {
                  const Icon = specIcons[key] || Package;
                  const label = key.charAt(0).toUpperCase() + key.slice(1);
                  return (
                    <div key={key} className="flex items-start gap-4 p-4 bg-base-50 hover:bg-base-200/40 border border-base-200 rounded-2xl transition-colors group">
                      <div className="w-10 h-10 bg-primary/10 rounded-xl flex items-center justify-center flex-shrink-0 group-hover:bg-primary/20 transition-colors">
                        <Icon className="w-5 h-5 text-primary" />
                      </div>
                      <div>
                        <p className="text-xs font-bold text-base-content/50 uppercase tracking-wider">{label}</p>
                        <p className="font-bold text-base-content mt-0.5">{val}</p>
                      </div>
                    </div>
                  );
                })}
              </div>
            </div>
          )}

          {activeTab === 'reviews' && (
            <div className="space-y-8">

              {/* Rating Summary */}
              <div className="flex flex-col sm:flex-row gap-8 items-center sm:items-start p-6 bg-base-200/40 rounded-2xl border border-base-200">
                {/* Big score */}
                <div className="text-center">
                  <p className="text-6xl font-black text-primary">{product.rating}</p>
                  <StarRating rating={product.rating} size="md" />
                  <p className="text-sm text-base-content/50 mt-2 font-semibold">{totalReviews} Ulasan</p>
                </div>
                {/* Bars */}
                <div className="flex-1 w-full space-y-2.5 max-w-xs">
                  {[5, 4, 3, 2, 1].map(s => (
                    <RatingBar key={s} stars={s} count={ratingDist[s] || 0} total={totalReviews} />
                  ))}
                </div>
              </div>

              {/* Review Cards */}
              <div className="space-y-5">
                {reviewsData.map(review => (
                  <div key={review.id} className="p-5 bg-base-100 border border-base-200 rounded-2xl shadow-sm hover:shadow-md hover:border-primary/20 transition-all duration-300">
                    <div className="flex items-start justify-between gap-4">
                      <div className="flex items-center gap-3">
                        <img src={review.avatar} alt={review.user} className="w-10 h-10 rounded-full object-cover ring-2 ring-primary/20" />
                        <div>
                          <div className="flex items-center gap-2">
                            <p className="font-black text-sm">{review.user}</p>
                            {review.verified && (
                              <span className="flex items-center gap-1 text-success text-xs font-semibold">
                                <CheckCircle className="w-3.5 h-3.5" /> Terverifikasi
                              </span>
                            )}
                          </div>
                          <p className="text-xs text-base-content/40 mt-0.5">{review.date}</p>
                        </div>
                      </div>
                      <StarRating rating={review.rating} size="sm" />
                    </div>
                    <p className="mt-4 text-sm text-base-content/80 leading-relaxed pl-12">{review.comment}</p>
                  </div>
                ))}
              </div>

              {/* Load more button */}
              <div className="text-center">
                <button className="btn btn-outline rounded-2xl font-bold px-10 hover:btn-primary transition-all">
                  Lihat Semua Ulasan
                </button>
              </div>
            </div>
          )}

        </div>
      </div>

      {/* Related Products */}
      <div>
        <h2 className="text-2xl font-black mb-6">Produk <span className="text-primary">Serupa</span></h2>
        <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
          {products
            .filter(p => p.brand === product.brand && p.id !== product.id)
            .slice(0, 4)
            .concat(products.filter(p => p.brand !== product.brand).slice(0, 4))
            .slice(0, 4)
            .map(p => (
              <Link to={`/products/${p.id}`} key={p.id}
                className="card bg-base-100 border border-base-200 hover:border-primary/30 shadow-sm hover:shadow-lg hover:-translate-y-1 transition-all duration-300 overflow-hidden group">
                <figure className="h-40 bg-base-200 overflow-hidden">
                  <img src={p.image || p.gambar} alt={p.name || p.nama} className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-500" />
                </figure>
                <div className="card-body p-4 gap-1">
                  <span className="text-xs font-black text-primary uppercase tracking-wider">{p.brand}</span>
                  <p className="font-bold text-sm leading-tight line-clamp-2">{p.nama}</p>
                  <p className="font-black text-primary text-sm mt-1">Rp {(p.harga || p.price || 0).toLocaleString('id-ID')}</p>
                </div>
              </Link>
            ))}
        </div>
      </div>

    </div>
  );
}
