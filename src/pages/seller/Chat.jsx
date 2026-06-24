import React, { useState, useRef, useEffect } from 'react';
import { MessageCircle, Send, Search, Phone, Video, MoreVertical, CheckCheck } from 'lucide-react';
import { useAuth } from '../../contexts/AuthContext';

const DEMO_CONTACTS = [
  { id: 1, name: 'ZIID PONSEL Support', avatar: '🏪', role: 'Admin', lastMsg: 'Halo, ada yang bisa kami bantu?', time: '10:30', unread: 1 },
  { id: 2, name: 'Pembeli - Budi Santoso', avatar: '👤', role: 'Pembeli', lastMsg: 'Apakah stok iPhone masih ada?', time: '09:15', unread: 2 },
  { id: 3, name: 'Pembeli - Siti Rahayu', avatar: '👤', role: 'Pembeli', lastMsg: 'Barang sudah diterima, terima kasih!', time: 'Kemarin', unread: 0 },
];

const DEMO_MESSAGES_MAP = {
  1: [
    { id: 1, from: 'them', text: 'Halo! Selamat datang di ZIID PONSEL. Ada yang bisa kami bantu?', time: '10:28' },
    { id: 2, from: 'me', text: 'Halo, saya mau tanya soal garansi produk.', time: '10:29' },
    { id: 3, from: 'them', text: 'Tentu! Semua produk baru kami dilengkapi garansi resmi 1 tahun dari produsen. Produk refurbished memiliki garansi toko 3 bulan.', time: '10:30' },
    { id: 4, from: 'them', text: 'Ada pertanyaan lain?', time: '10:30' },
  ],
  2: [
    { id: 1, from: 'them', text: 'Permisi, apakah stok iPhone 15 Pro Max 256GB masih ada?', time: '09:14' },
    { id: 2, from: 'me', text: 'Masih ada! Warna apa yang Anda inginkan?', time: '09:15' },
    { id: 3, from: 'them', text: 'Natural Titanium dong kak. Berapa ongkirnya ke Bandung?', time: '09:15' },
  ],
  3: [
    { id: 1, from: 'me', text: 'Paket sudah dikirim dengan resi JNE123456', time: 'Kemarin' },
    { id: 2, from: 'them', text: 'Barang sudah diterima, terima kasih! Kondisinya sempurna 👍', time: 'Kemarin' },
  ],
};

export default function Chat() {
  const { user } = useAuth();
  const [contacts] = useState(DEMO_CONTACTS);
  const [activeContact, setActiveContact] = useState(DEMO_CONTACTS[0]);
  const [messages, setMessages] = useState(DEMO_MESSAGES_MAP[1] || []);
  const [input, setInput] = useState('');
  const [search, setSearch] = useState('');
  const bottomRef = useRef(null);

  const filtered = contacts.filter(c =>
    c.name.toLowerCase().includes(search.toLowerCase())
  );

  const selectContact = (c) => {
    setActiveContact(c);
    setMessages(DEMO_MESSAGES_MAP[c.id] || []);
  };

  const sendMessage = (e) => {
    e.preventDefault();
    if (!input.trim()) return;
    const newMsg = {
      id: Date.now(),
      from: 'me',
      text: input.trim(),
      time: new Date().toLocaleTimeString('id-ID', { hour: '2-digit', minute: '2-digit' }),
    };
    setMessages(prev => [...prev, newMsg]);
    setInput('');

    // Simulate reply after 1.2s
    setTimeout(() => {
      setMessages(prev => [...prev, {
        id: Date.now() + 1,
        from: 'them',
        text: 'Pesan Anda sudah diterima. Tim kami akan segera merespons. 😊',
        time: new Date().toLocaleTimeString('id-ID', { hour: '2-digit', minute: '2-digit' }),
      }]);
    }, 1200);
  };

  useEffect(() => {
    bottomRef.current?.scrollIntoView({ behavior: 'smooth' });
  }, [messages]);

  return (
    <div className="animate-fade-in">
      <div className="mb-4">
        <h1 className="text-3xl font-black tracking-tight">Pesan & Diskusi</h1>
        <p className="text-base-content/60 mt-1">Komunikasikan pesanan dengan pembeli / penjual.</p>
      </div>

      <div className="bg-base-100 border border-base-200 rounded-3xl shadow-sm overflow-hidden flex" style={{ height: '70vh' }}>

        {/* Sidebar */}
        <div className="w-72 border-r border-base-200 flex flex-col flex-shrink-0">
          <div className="p-4 border-b border-base-200">
            <div className="relative">
              <input
                type="text"
                placeholder="Cari kontak..."
                value={search}
                onChange={e => setSearch(e.target.value)}
                className="input input-sm input-bordered w-full pl-9 rounded-xl"
              />
              <Search className="w-4 h-4 absolute left-3 top-1/2 -translate-y-1/2 text-base-content/40" />
            </div>
          </div>

          <div className="flex-1 overflow-y-auto">
            {filtered.map(contact => (
              <button
                key={contact.id}
                onClick={() => selectContact(contact)}
                className={`w-full flex items-center gap-3 p-4 hover:bg-base-200/50 transition-colors text-left ${activeContact.id === contact.id ? 'bg-primary/5 border-r-2 border-primary' : ''}`}
              >
                <div className="w-10 h-10 rounded-full bg-base-200 flex items-center justify-center text-lg flex-shrink-0">
                  {contact.avatar}
                </div>
                <div className="flex-1 min-w-0">
                  <div className="flex items-center justify-between gap-2">
                    <p className="font-bold text-sm truncate">{contact.name}</p>
                    <span className="text-[10px] text-base-content/40 flex-shrink-0">{contact.time}</span>
                  </div>
                  <p className="text-xs text-base-content/50 truncate mt-0.5">{contact.lastMsg}</p>
                </div>
                {contact.unread > 0 && (
                  <span className="badge badge-primary badge-sm font-bold flex-shrink-0">{contact.unread}</span>
                )}
              </button>
            ))}
          </div>
        </div>

        {/* Chat Area */}
        <div className="flex-1 flex flex-col">
          {/* Header */}
          <div className="p-4 border-b border-base-200 flex items-center justify-between">
            <div className="flex items-center gap-3">
              <div className="w-9 h-9 rounded-full bg-base-200 flex items-center justify-center text-lg">
                {activeContact.avatar}
              </div>
              <div>
                <p className="font-bold text-sm">{activeContact.name}</p>
                <p className="text-xs text-success font-semibold">● Online</p>
              </div>
            </div>
            <div className="flex items-center gap-1">
              <button className="btn btn-ghost btn-circle btn-sm"><Phone className="w-4 h-4" /></button>
              <button className="btn btn-ghost btn-circle btn-sm"><Video className="w-4 h-4" /></button>
              <button className="btn btn-ghost btn-circle btn-sm"><MoreVertical className="w-4 h-4" /></button>
            </div>
          </div>

          {/* Messages */}
          <div className="flex-1 overflow-y-auto p-4 space-y-4">
            {messages.map(msg => (
              <div key={msg.id} className={`flex gap-2 ${msg.from === 'me' ? 'flex-row-reverse' : 'flex-row'}`}>
                {msg.from === 'them' && (
                  <div className="w-7 h-7 rounded-full bg-base-200 flex items-center justify-center text-sm flex-shrink-0 self-end">
                    {activeContact.avatar}
                  </div>
                )}
                <div className={`max-w-[70%] ${msg.from === 'me' ? 'items-end' : 'items-start'} flex flex-col gap-1`}>
                  <div className={`px-4 py-2.5 rounded-2xl text-sm leading-relaxed ${
                    msg.from === 'me'
                      ? 'bg-primary text-primary-content rounded-br-sm'
                      : 'bg-base-200 text-base-content rounded-bl-sm'
                  }`}>
                    {msg.text}
                  </div>
                  <div className={`flex items-center gap-1 text-[10px] text-base-content/40 ${msg.from === 'me' ? 'flex-row-reverse' : ''}`}>
                    <span>{msg.time}</span>
                    {msg.from === 'me' && <CheckCheck className="w-3 h-3 text-primary" />}
                  </div>
                </div>
              </div>
            ))}
            <div ref={bottomRef} />
          </div>

          {/* Input */}
          <form onSubmit={sendMessage} className="p-4 border-t border-base-200 flex items-center gap-3">
            <input
              type="text"
              placeholder="Ketik pesan..."
              value={input}
              onChange={e => setInput(e.target.value)}
              className="input input-bordered flex-1 rounded-2xl focus:input-primary"
            />
            <button
              type="submit"
              disabled={!input.trim()}
              className="btn btn-primary btn-circle flex-shrink-0 shadow-lg shadow-primary/30 disabled:opacity-50"
            >
              <Send className="w-4 h-4" />
            </button>
          </form>
        </div>
      </div>
    </div>
  );
}
