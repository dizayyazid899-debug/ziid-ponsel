import React from 'react';
import { HelpCircle, Search, Mail, MessageSquare } from 'lucide-react';

export default function Bantuan() {
  const faqs = [
    { q: 'Bagaimana metode pembayaran yang tersedia?', a: 'Kami melayani kartu kredit/debit, transfer bank via Virtual Account, cicilan tanpa kartu kredit (Akulaku, Kredivo), dan Cash on Delivery (COD).' },
    { q: 'Berapa lama proses klaim garansi resmi?', a: 'Proses klaim garansi resmi berkisar antara 3 hingga 14 hari kerja tergantung kebijakan service center brand resmi masing-masing.' }
  ];

  return (
    <div className="space-y-6">
      <div className="text-center max-w-lg mx-auto space-y-4 py-4">
        <h1 className="text-3xl font-black tracking-tight">Ada yang Bisa Kami Bantu?</h1>
        <p className="text-sm text-base-content/60">Cari solusi tercepat dari bank data FAQ kami atau hubungi kami langsung.</p>
        <div className="relative">
          <input 
            type="text" 
            placeholder="Cari pertanyaan..." 
            className="input input-bordered w-full pl-10 rounded-xl bg-base-200/50 focus:bg-base-100 transition-all focus:border-primary"
          />
          <Search className="w-4 h-4 absolute left-3 top-1/2 -translate-y-1/2 text-base-content/50" />
        </div>
      </div>

      {/* Accordions */}
      <div className="max-w-2xl mx-auto space-y-3">
        {faqs.map((faq, idx) => (
          <div key={idx} className="collapse collapse-plus bg-base-100 border border-base-300/40 rounded-xl">
            <input type="radio" name="faq-accordion" defaultChecked={idx === 0} /> 
            <div className="collapse-title text-base font-bold text-base-content flex items-center gap-2">
              <HelpCircle className="w-4.5 h-4.5 text-primary flex-shrink-0" />
              {faq.q}
            </div>
            <div className="collapse-content text-sm text-base-content/75 leading-relaxed">
              <p>{faq.a}</p>
            </div>
          </div>
        ))}
      </div>

      {/* Quick contacts */}
      <div className="max-w-2xl mx-auto grid grid-cols-2 gap-4 pt-6">
        <div className="border border-base-300/40 bg-base-100 p-5 rounded-2xl flex flex-col items-center text-center gap-2 group hover:border-primary/20 transition-all">
          <MessageSquare className="w-6 h-6 text-primary group-hover:scale-105 transition-transform" />
          <h4 className="font-bold text-sm">Live Chat WhatsApp</h4>
          <p className="text-xs text-base-content/50">Balasan instan 24 jam</p>
        </div>
        <div className="border border-base-300/40 bg-base-100 p-5 rounded-2xl flex flex-col items-center text-center gap-2 group hover:border-primary/20 transition-all">
          <Mail className="w-6 h-6 text-secondary group-hover:scale-105 transition-transform" />
          <h4 className="font-bold text-sm">E-mail Support</h4>
          <p className="text-xs text-base-content/50">Balasan dalam 24 jam kerja</p>
        </div>
      </div>
    </div>
  );
}
