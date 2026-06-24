import React from 'react';
import { Link } from 'react-router-dom';
import { PackageOpen, ArrowRight } from 'lucide-react';

export default function EmptyState({ 
  icon: Icon = PackageOpen, 
  title = 'Tidak Ada Data', 
  message = 'Sepertinya belum ada data yang bisa ditampilkan di sini.',
  actionText = 'Mulai Belanja',
  actionLink = '/products',
  showAction = true
}) {
  return (
    <div className="flex flex-col items-center justify-center min-h-[50vh] text-center p-8 animate-fade-in bg-base-100 rounded-3xl border border-base-200 shadow-sm w-full">
      <div className="w-24 h-24 bg-base-200 rounded-full flex items-center justify-center mb-6 shadow-inner">
        <Icon className="w-12 h-12 text-base-content/30" strokeWidth={1.5} />
      </div>
      <h3 className="text-2xl font-black mb-2 text-base-content">{title}</h3>
      <p className="text-base-content/50 max-w-sm mx-auto mb-8 leading-relaxed">
        {message}
      </p>
      
      {showAction && (
        <Link to={actionLink} className="btn btn-primary rounded-xl font-bold gap-2 hover:scale-105 transition-transform shadow-lg shadow-primary/30">
          {actionText} <ArrowRight className="w-4 h-4" />
        </Link>
      )}
    </div>
  );
}
