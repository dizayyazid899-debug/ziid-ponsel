import React from 'react';
import { Link } from 'react-router-dom';
import { Sparkles, MapPin, Phone, Mail, Shield, Truck, Award, Clock } from 'lucide-react';

export default function Footer() {
  const year = new Date().getFullYear();

  const footerLinks = {
    Belanja: [
      { label: 'Semua Ponsel', to: '/products' },
      { label: 'Produk Terbaru', to: '/products?sort=newest' },
      { label: 'Produk Terlaris', to: '/products?sort=bestseller' },
      { label: 'Promo & Flash Sale', to: '/promo' },
      { label: 'Aksesoris', to: '/products?category=aksesoris' },
    ],
    Layanan: [
      { label: 'Tukar Tambah', to: '/sell' },
      { label: 'Servis & Garansi', to: '/garansi' },
      { label: 'Cicilan 0%', to: '/promo' },
      { label: 'COD Tersedia', to: '/katalog' },
      { label: 'Riwayat Pesanan', to: '/transactions' },
    ],
    Perusahaan: [
      { label: 'Tentang ZIID PONSEL', to: '/bantuan' },
      { label: 'Lokasi Toko', to: '/bantuan' },
      { label: 'Karir', to: '/bantuan' },
      { label: 'Blog & Review', to: '/bantuan' },
      { label: 'Hubungi Kami', to: '/bantuan' },
    ],
  };

  const badges = [
    { icon: Shield, label: 'Produk Original' },
    { icon: Truck, label: 'Gratis Ongkir' },
    { icon: Award, label: 'Garansi Resmi' },
    { icon: Clock, label: 'CS 24/7' },
  ];

  return (
    <footer className="bg-base-300 border-t border-base-300/40 mt-0">
      {/* Trust badges strip */}
      <div className="bg-base-200/60 border-b border-base-300/40">
        <div className="max-w-screen-xl mx-auto px-6 py-4">
          <div className="grid grid-cols-2 md:grid-cols-4 gap-3">
            {badges.map((b) => {
              const Icon = b.icon;
              return (
                <div key={b.label} className="flex items-center gap-2.5 justify-center md:justify-start">
                  <div className="p-2 rounded-xl bg-primary/10 text-primary flex-shrink-0">
                    <Icon className="w-4 h-4" />
                  </div>
                  <span className="text-sm font-semibold text-base-content/80">{b.label}</span>
                </div>
              );
            })}
          </div>
        </div>
      </div>

      {/* Main footer content */}
      <div className="max-w-screen-xl mx-auto px-6 py-12">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-5 gap-8">
          {/* Brand col */}
          <div className="lg:col-span-2 space-y-4">
            <div className="flex items-center gap-2">
              <div className="p-1.5 bg-gradient-to-tr from-primary to-secondary rounded-lg text-white">
                <Sparkles className="w-5 h-5" />
              </div>
              <span className="font-extrabold text-xl tracking-wider bg-gradient-to-r from-primary to-secondary bg-clip-text text-transparent">
                ZIID PONSEL
              </span>
            </div>
            <p className="text-sm leading-relaxed text-base-content/65 max-w-xs">
              Penyedia smartphone berkualitas, aksesoris premium, dan layanan purna jual terbaik di Indonesia. Dipercaya oleh 50.000+ pelanggan di 35+ kota.
            </p>

            {/* Contact info */}
            <div className="space-y-2 pt-2">
              <div className="flex items-center gap-2.5 text-sm text-base-content/65">
                <MapPin className="w-4 h-4 text-primary flex-shrink-0" />
                <span>Jl. Gatot Subroto No. 88, Jakarta Selatan</span>
              </div>
              <div className="flex items-center gap-2.5 text-sm text-base-content/65">
                <Phone className="w-4 h-4 text-primary flex-shrink-0" />
                <span>+62 21 5555-0123</span>
              </div>
              <div className="flex items-center gap-2.5 text-sm text-base-content/65">
                <Mail className="w-4 h-4 text-primary flex-shrink-0" />
                <span>support@ziidponsel.id</span>
              </div>
            </div>

            {/* Social media */}
            <div className="flex gap-2 pt-2">
              <a href="#" className="btn btn-ghost btn-circle btn-sm hover:bg-primary/10 hover:text-primary transition-all duration-200" aria-label="Facebook">
                <svg className="w-4 h-4 fill-current" viewBox="0 0 24 24"><path d="M9 8H7v3h2v9h4v-9h3.6l.4-3H13V6c0-.5.5-1 1-1h2V2h-3a5 5 0 00-5 5v1z" /></svg>
              </a>
              <a href="#" className="btn btn-ghost btn-circle btn-sm hover:bg-pink-500/10 hover:text-pink-500 transition-all duration-200" aria-label="Instagram">
                <svg className="w-4 h-4" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                  <rect x="2" y="2" width="20" height="20" rx="5" ry="5" />
                  <path d="M16 11.37A4 4 0 1112.63 8 4 4 0 0116 11.37z" />
                  <line x1="17.5" y1="6.5" x2="17.51" y2="6.5" />
                </svg>
              </a>
              <a href="#" className="btn btn-ghost btn-circle btn-sm hover:bg-sky-500/10 hover:text-sky-500 transition-all duration-200" aria-label="Twitter">
                <svg className="w-4 h-4 fill-current" viewBox="0 0 24 24"><path d="M18.244 2.25h3.308l-7.227 8.26 8.502 11.24H16.17l-5.214-6.817L4.99 21.75H1.68l7.73-8.835L1.254 2.25H8.08l4.713 6.231zm-1.161 17.52h1.833L7.084 4.126H5.117z" /></svg>
              </a>
              <a href="#" className="btn btn-ghost btn-circle btn-sm hover:bg-red-500/10 hover:text-red-500 transition-all duration-200" aria-label="Youtube">
                <svg className="w-4 h-4 fill-current" viewBox="0 0 24 24"><path d="M23.498 6.163a3.003 3.003 0 00-2.11-2.11C19.518 3.5 12 3.5 12 3.5s-7.518 0-9.388.553a3.002 3.002 0 00-2.11 2.11C0 8.033 0 12 0 12s0 3.967.502 5.837a3.003 3.003 0 002.11 2.11c1.87.553 9.388.553 9.388.553s7.518 0 9.388-.553a3.002 3.002 0 002.11-2.11C24 15.967 24 12 24 12s0-3.967-.502-5.837zM9.545 15.568V8.432L15.818 12l-6.273 3.568z" /></svg>
              </a>
              <a href="#" className="btn btn-ghost btn-circle btn-sm hover:bg-green-500/10 hover:text-green-500 transition-all duration-200" aria-label="WhatsApp">
                <svg className="w-4 h-4 fill-current" viewBox="0 0 24 24"><path d="M17.472 14.382c-.297-.149-1.758-.867-2.03-.967-.273-.099-.471-.148-.67.15-.197.297-.767.966-.94 1.164-.173.199-.347.223-.644.075-.297-.15-1.255-.463-2.39-1.475-.883-.788-1.48-1.761-1.653-2.059-.173-.297-.018-.458.13-.606.134-.133.298-.347.446-.52.149-.174.198-.298.298-.497.099-.198.05-.371-.025-.52-.075-.149-.669-1.612-.916-2.207-.242-.579-.487-.5-.669-.51-.173-.008-.371-.01-.57-.01-.198 0-.52.074-.792.372-.272.297-1.04 1.016-1.04 2.479 0 1.462 1.065 2.875 1.213 3.074.149.198 2.096 3.2 5.077 4.487.709.306 1.262.489 1.694.625.712.227 1.36.195 1.871.118.571-.085 1.758-.719 2.006-1.413.248-.694.248-1.289.173-1.413-.074-.124-.272-.198-.57-.347m-5.421 7.403h-.004a9.87 9.87 0 01-5.031-1.378l-.361-.214-3.741.982.998-3.648-.235-.374a9.86 9.86 0 01-1.51-5.26c.001-5.45 4.436-9.884 9.888-9.884 2.64 0 5.122 1.03 6.988 2.898a9.825 9.825 0 012.893 6.994c-.003 5.45-4.437 9.884-9.885 9.884m8.413-18.297A11.815 11.815 0 0012.05 0C5.495 0 .16 5.335.157 11.892c0 2.096.547 4.142 1.588 5.945L.057 24l6.305-1.654a11.882 11.882 0 005.683 1.448h.005c6.554 0 11.89-5.335 11.893-11.893a11.821 11.821 0 00-3.48-8.413z" /></svg>
              </a>
            </div>
          </div>

          {/* Link cols */}
          {Object.entries(footerLinks).map(([section, links]) => (
            <div key={section} className="space-y-4">
              <span className="font-extrabold text-sm uppercase tracking-wider text-base-content">{section}</span>
              <ul className="space-y-2">
                {links.map((l) => (
                  <li key={l.label}>
                    <Link to={l.to} className="text-sm text-base-content/65 hover:text-primary transition-colors duration-200">
                      {l.label}
                    </Link>
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>
      </div>

      {/* Bottom bar */}
      <div className="border-t border-base-300/40">
        <div className="max-w-screen-xl mx-auto px-6 py-4 flex flex-col md:flex-row items-center justify-between gap-3">
          <p className="text-xs text-base-content/50">
            © {year} ZIID PONSEL. Semua hak dilindungi undang-undang.
          </p>
          <div className="flex items-center gap-4 text-xs text-base-content/50">
            <a href="#" className="hover:text-primary transition-colors">Syarat & Ketentuan</a>
            <span>·</span>
            <a href="#" className="hover:text-primary transition-colors">Kebijakan Privasi</a>
            <span>·</span>
            <a href="#" className="hover:text-primary transition-colors">Kebijakan Pengembalian</a>
          </div>
          {/* Payment methods */}
          <div className="flex items-center gap-2">
            {['VISA', 'MC', 'GoPay', 'OVO', 'BCA'].map((m) => (
              <span key={m} className="badge badge-ghost badge-sm text-[10px] border border-base-300/50 font-bold">{m}</span>
            ))}
          </div>
        </div>
      </div>
    </footer>
  );
}
