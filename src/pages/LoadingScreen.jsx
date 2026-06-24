import React from 'react';
import { Sparkles } from 'lucide-react';

export default function LoadingScreen() {
  return (
    <div className="fixed inset-0 z-[9999] flex flex-col items-center justify-center bg-base-100 gap-6">
      {/* Animated logo */}
      <div className="relative">
        <div className="w-20 h-20 rounded-2xl bg-gradient-to-tr from-primary to-secondary flex items-center justify-center shadow-2xl shadow-primary/40 animate-bounce">
          <Sparkles className="w-10 h-10 text-white" />
        </div>
        <div className="absolute -inset-2 rounded-3xl bg-gradient-to-tr from-primary/30 to-secondary/30 blur-xl animate-pulse" />
      </div>

      <div className="text-center space-y-1">
        <h1 className="text-2xl font-black bg-gradient-to-r from-primary via-secondary to-accent bg-clip-text text-transparent tracking-wider">
          ZIID PONSEL
        </h1>
        <p className="text-base-content/40 text-sm font-medium">Memuat sesi Anda...</p>
      </div>

      {/* Loading bar */}
      <div className="w-48 h-1.5 bg-base-300 rounded-full overflow-hidden">
        <div className="h-full bg-gradient-to-r from-primary to-secondary rounded-full animate-[loading_1.2s_ease-in-out_infinite]"
          style={{ animation: 'loading 1.2s ease-in-out infinite' }} />
      </div>

      <style>{`
        @keyframes loading {
          0%   { width: 0%;   margin-left: 0; }
          50%  { width: 60%;  margin-left: 20%; }
          100% { width: 0%;   margin-left: 100%; }
        }
      `}</style>
    </div>
  );
}
