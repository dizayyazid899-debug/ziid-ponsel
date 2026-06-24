import React, { useState } from 'react';
import { Link } from 'react-router-dom';
import {
  Trash2, ShoppingCart, Plus, Minus, Tag,
  ArrowRight, PackageOpen
} from 'lucide-react';
import EmptyState from '../components/EmptyState';
import { useCart } from '../contexts/CartContext';

export default function Cart() {
  const {
    cartItems, removeFromCart, updateQty,
    clearCart, totalItems, totalPrice
  } = useCart();

  const [coupon, setCoupon]         = useState('');
  const [couponApplied, setCouponApplied] = useState(false);
  const [couponError, setCouponError]     = useState('');

  const VALID_COUPON = 'ZIID10';
  const discount  = couponApplied ? Math.round(totalPrice * 0.10) : 0;
  const shipping  = 0;
  const grandTotal = totalPrice - discount + shipping;

  const applyCoupon = () => {
    if (coupon.trim().toUpperCase() === VALID_COUPON) {
      setCouponApplied(true);
      setCouponError('');
    } else {
      setCouponError('Kode kupon tidak valid.');
    }
  };

  const removeCoupon = () => {
    setCouponApplied(false);
    setCoupon('');
    setCouponError('');
  };

  /* ─── Empty state ─── */
  if (cartItems.length === 0) {
    return (
      <EmptyState 
        icon={ShoppingCart}
        title="Keranjang Kosong"
        message="Sepertinya Anda belum menambahkan produk ke keranjang. Yuk mulai belanja!"
        actionText="Mulai Belanja"
        actionLink="/products"
      />
    );
  }

  return (
    <div className="animate-fade-in space-y-8">

      {/* Header */}
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-3xl font-black tracking-tight flex items-center gap-3">
            <ShoppingCart className="w-8 h-8 text-primary" /> Keranjang Belanja
          </h1>
          <p className="text-base-content/60 text-sm mt-1">{totalItems} item dipilih</p>
        </div>
        <button
          onClick={clearCart}
          className="btn btn-ghost btn-sm text-error hover:bg-error/10 rounded-xl gap-2 font-semibold"
        >
          <Trash2 className="w-4 h-4" /> Kosongkan
        </button>
      </div>

      <div className="grid lg:grid-cols-3 gap-8">

        {/* ─── Cart Items ─── */}
        <div className="lg:col-span-2 space-y-4">
          {cartItems.map(item => (
            <div
              key={item.id}
              className="bg-base-100 border border-base-200 rounded-2xl p-5 flex gap-5 shadow-sm hover:shadow-md hover:border-primary/20 transition-all duration-300 group"
            >
              {/* Thumbnail */}
              <div className="w-24 h-24 rounded-xl overflow-hidden flex-shrink-0 bg-base-200 shadow-sm">
                <img
                  src={item.gambar}
                  alt={item.nama}
                  className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
                />
              </div>

              {/* Info */}
              <div className="flex-1 min-w-0 space-y-2">
                <div>
                  <p className="text-xs font-black text-primary uppercase tracking-widest">{item.brand}</p>
                  <h3 className="font-black text-base leading-tight mt-0.5 line-clamp-1">{item.nama || item.name}</h3>
                  <div className="flex gap-2 mt-1.5">
                    <span className="badge badge-ghost badge-sm border border-base-300 font-semibold text-xs">{item.ram}</span>
                    <span className="badge badge-ghost badge-sm border border-base-300 font-semibold text-xs">{item.storage}</span>
                    <span className={`badge badge-sm font-semibold text-xs border-none ${item.kondisi === 'Baru' ? 'badge-primary' : 'badge-warning'}`}>{item.kondisi}</span>
                  </div>
                </div>

                <div className="flex items-center justify-between flex-wrap gap-3">
                  {/* Qty controls */}
                  <div className="flex items-center border border-base-300 rounded-xl overflow-hidden">
                    <button
                      onClick={() => updateQty(item.id, item.qty - 1)}
                      className="w-9 h-9 flex items-center justify-center hover:bg-base-200 transition-colors text-base-content/70 hover:text-error"
                    >
                      <Minus className="w-3.5 h-3.5" />
                    </button>
                    <span className="w-10 text-center font-black text-sm">{item.qty}</span>
                    <button
                      onClick={() => updateQty(item.id, item.qty + 1)}
                      className="w-9 h-9 flex items-center justify-center hover:bg-base-200 transition-colors text-base-content/70 hover:text-primary"
                    >
                      <Plus className="w-3.5 h-3.5" />
                    </button>
                  </div>

                  <p className="font-black text-primary text-base">
                    Rp {((item.harga || item.price || 0) * item.qty).toLocaleString('id-ID')}
                  </p>
                </div>
              </div>

              {/* Delete */}
              <button
                onClick={() => removeFromCart(item.id)}
                className="btn btn-circle btn-ghost btn-sm text-base-content/30 hover:text-error hover:bg-error/10 self-start flex-shrink-0 transition-all"
              >
                <Trash2 className="w-4 h-4" />
              </button>
            </div>
          ))}

          {/* Coupon Card */}
          <div className="bg-base-100 border border-base-200 rounded-2xl p-5 shadow-sm space-y-3">
            <div className="flex items-center gap-2">
              <div className="w-8 h-8 bg-primary/10 rounded-xl flex items-center justify-center">
                <Tag className="w-4 h-4 text-primary" />
              </div>
              <span className="font-black text-sm">Kode Kupon</span>
              {couponApplied && (
                <span className="badge badge-success badge-sm font-bold">ZIID10 — Hemat 10%</span>
              )}
            </div>

            {!couponApplied ? (
              <div className="space-y-2">
                <div className="flex gap-3">
                  <input
                    type="text"
                    placeholder="Masukkan kode kupon"
                    value={coupon}
                    onChange={e => { setCoupon(e.target.value); setCouponError(''); }}
                    className={`input input-bordered flex-1 rounded-xl font-mono uppercase tracking-widest text-sm ${couponError ? 'input-error' : ''}`}
                  />
                  <button
                    onClick={applyCoupon}
                    className="btn btn-primary rounded-xl font-bold"
                  >
                    Pakai
                  </button>
                </div>
                {couponError && <p className="text-error text-xs font-semibold">{couponError}</p>}
                <p className="text-xs text-base-content/40">
                  Gunakan kode <span className="font-mono font-bold text-primary">ZIID10</span> untuk diskon 10%
                </p>
              </div>
            ) : (
              <div className="flex items-center justify-between bg-success/5 border border-success/20 rounded-xl p-3">
                <p className="text-sm text-success font-bold">
                  Kupon berhasil! Hemat Rp {discount.toLocaleString('id-ID')}
                </p>
                <button onClick={removeCoupon} className="text-xs text-base-content/40 hover:text-error font-semibold transition-colors">
                  Hapus
                </button>
              </div>
            )}
          </div>
        </div>

        {/* ─── Order Summary ─── */}
        <div className="space-y-4">
          <div className="bg-base-100 border border-base-200 rounded-2xl p-6 shadow-sm sticky top-24 space-y-5">
            <h2 className="font-black text-lg flex items-center gap-2">
              <PackageOpen className="w-5 h-5 text-primary" /> Ringkasan Pesanan
            </h2>

            {/* Item list mini */}
            <div className="space-y-2 max-h-48 overflow-y-auto pr-1 scrollbar-thin">
              {cartItems.map(item => (
                <div key={item.id} className="flex justify-between text-sm gap-2">
                  <span className="text-base-content/70 line-clamp-1 flex-1">{item.nama} ×{item.qty}</span>
                  <span className="font-semibold flex-shrink-0">Rp {((item.harga || item.price || 0) * item.qty).toLocaleString('id-ID')}</span>
                </div>
              ))}
            </div>

            {/* Price breakdown */}
            <div className="space-y-3 text-sm border-t border-base-200 pt-4">
              <div className="flex justify-between">
                <span className="text-base-content/60">Subtotal ({totalItems} item)</span>
                <span className="font-semibold">Rp {totalPrice.toLocaleString('id-ID')}</span>
              </div>
              {couponApplied && (
                <div className="flex justify-between text-success">
                  <span className="font-semibold">Diskon Kupon (10%)</span>
                  <span className="font-bold">- Rp {discount.toLocaleString('id-ID')}</span>
                </div>
              )}
              <div className="flex justify-between">
                <span className="text-base-content/60">Ongkos Kirim</span>
                <span className="font-bold text-success">Gratis 🎉</span>
              </div>
            </div>

            {/* Total */}
            <div className="bg-primary/5 border border-primary/10 rounded-2xl p-4">
              <div className="flex justify-between items-center">
                <span className="font-black text-base">Total Bayar</span>
                <span className="text-2xl font-black text-primary">Rp {grandTotal.toLocaleString('id-ID')}</span>
              </div>
            </div>

            <Link
              to="/checkout"
              className="btn btn-primary w-full rounded-2xl font-black gap-2 shadow-lg shadow-primary/30 text-base"
            >
              Lanjut ke Pembayaran <ArrowRight className="w-5 h-5" />
            </Link>
            <Link to="/products" className="btn btn-ghost w-full rounded-2xl text-sm font-semibold">
              ← Lanjut Belanja
            </Link>
          </div>
        </div>

      </div>
    </div>
  );
}
