import React, { useState } from 'react';
import { Link } from 'react-router-dom';
import { Heart, ShoppingCart, Eye, Star } from 'lucide-react';
import { useCart } from '../contexts/CartContext';
import { useWishlist } from '../contexts/WishlistContext';

// Helpers
const formatPrice = (n) => 'Rp ' + Number(n).toLocaleString('id-ID');
const discountPct = (orig, price) => Math.round(((orig - price) / orig) * 100);

export default function ProductCard({ product }) {
  const { addToCart } = useCart();
  const { toggleWishlist, isWishlisted } = useWishlist();
  
  const [adding, setAdding] = useState(false);
  const wished = isWishlisted(product.id);

  const disc = product.originalPrice ? discountPct(product.originalPrice, product.harga || product.price) : 0;
  const price = product.harga || product.price;

  const handleAddCart = (e) => {
    e.preventDefault();
    e.stopPropagation();
    addToCart(product, 1);
    setAdding(true);
    setTimeout(() => setAdding(false), 1000);
  };

  const handleWishlist = (e) => {
    e.preventDefault();
    e.stopPropagation();
    toggleWishlist(product);
  };

  return (
    <div className="card bg-base-100 shadow-sm hover:shadow-xl border border-base-200 hover:border-primary/30 transition-all duration-300 hover:-translate-y-1 group relative overflow-hidden h-full flex flex-col">
      {/* Badges */}
      {disc > 0 && (
        <div className="absolute top-3 left-3 z-10">
          <span className="badge badge-error text-white font-bold text-xs px-2 py-1 shadow-md">
            -{disc}%
          </span>
        </div>
      )}
      {(product.badge || product.kondisi) && (
        <div className="absolute top-3 right-10 z-10">
          <span className={`badge ${product.badgeColor || 'badge-accent'} text-white font-bold text-xs px-2 py-1 shadow-md`}>
            {product.badge || product.kondisi}
          </span>
        </div>
      )}
      
      {/* Wishlist Button */}
      <button
        onClick={handleWishlist}
        className="absolute top-2 right-2 z-10 btn btn-circle btn-sm bg-base-100/80 backdrop-blur border-0 hover:bg-base-200 transition-all shadow-sm"
        aria-label="Wishlist"
      >
        <Heart className={`w-4 h-4 transition-colors ${wished ? 'fill-red-500 text-red-500' : 'text-base-content/50'}`} />
      </button>

      {/* Image Gallery */}
      <figure className="relative overflow-hidden bg-base-200/50 aspect-[4/3] flex-shrink-0">
        <img
          src={product.gambar || product.image || `https://placehold.co/400x300/6366f1/ffffff?text=${encodeURIComponent(product.brand)}`}
          alt={product.nama || product.name}
          className="object-cover w-full h-full group-hover:scale-105 transition-transform duration-500"
          onError={(e) => { e.target.src = `https://placehold.co/400x300/6366f1/ffffff?text=${encodeURIComponent(product.brand)}`; }}
        />
        <div className="absolute inset-0 bg-black/40 opacity-0 group-hover:opacity-100 transition-opacity duration-300 flex items-center justify-center gap-3 backdrop-blur-[2px]">
          <Link to={`/products/${product.id}`} className="btn btn-sm btn-primary rounded-xl font-bold shadow-lg border-none hover:scale-105 transition-transform">
            <Eye className="w-4 h-4" /> Lihat Detail
          </Link>
        </div>
      </figure>

      {/* Content */}
      <div className="card-body p-4 gap-2 flex-1 flex flex-col">
        <p className="text-[10px] text-base-content/50 font-bold uppercase tracking-wider">{product.brand}</p>
        <h3 className="card-title text-sm font-bold leading-snug line-clamp-2">
          <Link to={`/products/${product.id}`} className="hover:text-primary transition-colors">
            {product.nama || product.name}
          </Link>
        </h3>

        {/* Specs summary (if any) */}
        {(product.specs || product.ram) && (
          <div className="flex flex-wrap gap-1 mt-1 mb-2">
            {(product.specs || [product.ram, product.storage]).slice(0, 3).map((s, i) => s && (
              <span key={i} className="badge badge-ghost badge-sm text-[10px] border border-base-300/50 bg-base-200/50">{s}</span>
            ))}
          </div>
        )}

        <div className="mt-auto pt-2 space-y-3">
          <div className="flex items-center justify-between">
            <div className="flex flex-col">
              <span className="text-lg font-black text-primary leading-none">{formatPrice(price)}</span>
              {product.originalPrice && product.originalPrice > price && (
                <span className="text-[11px] text-base-content/40 line-through mt-1">{formatPrice(product.originalPrice)}</span>
              )}
            </div>
          </div>

          <div className="flex items-center justify-between gap-2">
            <div className="flex items-center gap-1.5">
              <div className="flex">
                <Star className="w-3.5 h-3.5 fill-warning text-warning" />
              </div>
              <span className="text-xs text-base-content/60 font-semibold">{product.rating || '4.8'}</span>
            </div>
            
            <button 
              onClick={handleAddCart}
              disabled={adding || product.stok === 0}
              className={`btn btn-sm rounded-xl font-bold transition-all px-4 ${adding ? 'btn-success text-white' : 'btn-primary bg-primary/10 text-primary hover:bg-primary hover:text-white border-0'}`}
            >
              {adding ? 'Ditambahkan' : <><ShoppingCart className="w-4 h-4" /> Beli</>}
            </button>
          </div>
        </div>
      </div>
    </div>
  );
}
