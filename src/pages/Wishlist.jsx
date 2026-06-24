import React from 'react';
import { Heart, Trash2 } from 'lucide-react';
import { useWishlist } from '../contexts/WishlistContext';
import ProductCard from '../components/ProductCard';
import EmptyState from '../components/EmptyState';

export default function Wishlist() {
  const { items, clearWishlist } = useWishlist();

  return (
    <div className="animate-fade-in space-y-8">
      {/* Header */}
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-3xl font-black tracking-tight flex items-center gap-3">
            <Heart className="w-8 h-8 text-red-500 fill-red-500" /> Wishlist Saya
          </h1>
          <p className="text-base-content/60 text-sm mt-1">{items.length} produk tersimpan</p>
        </div>
        {items.length > 0 && (
          <button onClick={clearWishlist} className="btn btn-sm btn-ghost text-error gap-2">
            <Trash2 className="w-4 h-4" /> Hapus Semua
          </button>
        )}
      </div>

      {items.length === 0 ? (
        <EmptyState 
          icon={Heart}
          title="Wishlist Masih Kosong"
          message="Simpan produk favorit Anda untuk dibeli nanti."
          actionText="Jelajahi Produk"
          actionLink="/products"
        />
      ) : (
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6">
          {items.map(item => (
            <ProductCard key={item.id} product={item} />
          ))}
        </div>
      )}
    </div>
  );
}
