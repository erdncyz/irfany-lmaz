
import React from 'react';

export const Footer: React.FC = () => {
  return (
    <footer className="w-full py-16 text-center relative z-10 opacity-0 animate-[fadeIn_1s_ease_1.2s_forwards]">
      <div className="container mx-auto px-6 flex flex-col items-center">
        <div className="flex items-center justify-center space-x-2 mb-4">
            <div className="w-1 h-1 rounded-full bg-zinc-800" />
            <div className="w-8 h-px bg-zinc-900" />
            <div className="w-1 h-1 rounded-full bg-zinc-800" />
        </div>
        
        <p className="text-zinc-600 text-[10px] font-bold tracking-[0.4em] uppercase">
          İrfan Yılmaz &copy; {new Date().getFullYear()}
        </p>
        
        <p className="text-zinc-800 text-[9px] uppercase tracking-[0.2em] mt-2 font-medium">
          Dilsaz Sanat & Prodüksiyon
        </p>

        <a 
          href="https://erdincyilmaz.netlify.app/" 
          target="_blank" 
          rel="noopener noreferrer"
          className="mt-8 text-zinc-700 text-[9px] uppercase tracking-[0.15em] hover:text-[#1DB954] transition-colors duration-300 font-light"
        >
          Developed by <span className="font-bold">Erdinç Yılmaz</span>
        </a>
      </div>
      <style>{`
        @keyframes fadeIn { from { opacity: 0; } to { opacity: 1; } }
      `}</style>
    </footer>
  );
};
