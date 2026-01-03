
import React from 'react';
import logo from '../logo.jpg';

export const HubHeader: React.FC = () => {
  return (
    <div className="text-center mb-14 reveal">
      <div className="relative inline-block mb-8 group">
        <div className="absolute inset-0 bg-gradient-to-tr from-[#1DB954] to-blue-400 rounded-[2.5rem] blur-2xl opacity-20 group-hover:opacity-40 transition-opacity duration-700" />
        <div className="relative p-1 bg-white/5 rounded-[2.5rem] backdrop-blur-sm border border-white/10 overflow-hidden">
          <img
            src={logo}
            alt="İrfan Yılmaz"
            className="w-32 h-32 md:w-36 md:h-36 rounded-[2.2rem] object-cover grayscale brightness-90 group-hover:grayscale-0 group-hover:scale-105 transition-all duration-700 ease-out"
          />
        </div>
      </div>

      <div className="space-y-3">
        <h1 className="text-4xl md:text-5xl font-serif font-bold italic tracking-tight text-white">
          İrfan Yılmaz
        </h1>
        <div className="flex items-center justify-center space-x-3">
          <div className="h-px w-6 bg-zinc-800" />
          <span className="text-[#1DB954] font-semibold tracking-[0.25em] uppercase text-[10px] md:text-xs">
            Halk Müziği Besteci ve İcracısı & Öğretmen
          </span>
          <div className="h-px w-6 bg-zinc-800" />
        </div>
        <p className="text-zinc-400 max-w-sm mx-auto leading-relaxed text-sm italic font-light">
          "Saza danışır, Türkü eyleriz, Söze karışır, Gönül eyleriz..."
        </p>
      </div>
    </div>
  );
};
