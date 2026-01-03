
import React from 'react';
import { Music, Youtube, Instagram, Facebook, Twitter, Mail, ChevronRight, Headphones, Disc, BarChart3, MessageCircle } from 'lucide-react';

interface LinkItem {
  title: string;
  subtitle: string;
  url: string;
  icon: React.ReactNode;
  brandColor: string;
  isPrimary?: boolean;
}

const TikTokIcon = ({ className }: { className?: string }) => (
  <svg
    viewBox="0 0 24 24"
    fill="none"
    stroke="currentColor"
    strokeWidth="2.5"
    strokeLinecap="round"
    strokeLinejoin="round"
    className={className}
  >
    <path d="M9 12a4 4 0 1 0 4 4V4a5 5 0 0 0 5 5" />
  </svg>
);

const TidalIcon = ({ className }: { className?: string }) => (
  <svg
    viewBox="0 0 24 24"
    fill="currentColor"
    className={className}
  >
    <path d="M5.333 6l3.334 3.25l3.333 -3.25l3.333 3.25l3.334 -3.25l3.333 3.25l-3.333 3.25l-3.334 -3.25l-3.333 3.25l3.333 3.25l-3.333 3.25l-3.333 -3.25l3.333 -3.25l-3.333 -3.25l-3.334 3.25l-3.333 -3.25z" />
  </svg>
);

export const LinkGrid: React.FC = () => {
  const links: LinkItem[] = [
    {
      title: 'Spotify',
      subtitle: 'Son Albüm & Tekliler',
      url: 'https://open.spotify.com/intl-tr/artist/3yHjCzJFF8gE3fAc5FHkKn',
      icon: <Music className="w-5 h-5" />,
      brandColor: '#1DB954',
      isPrimary: true
    },
    {
      title: 'Apple Music',
      subtitle: 'Yüksek Kalite Ses',
      url: 'https://music.apple.com/us/album/bu-dere-ba%C5%9F-a%C5%9Fa%C4%9F%C4%B1/1646973122?i=1646973128&at=1000lHKX&ct=linktree_http&itsct=lt_m&itscg=30200&ls=1',
      icon: <Music className="w-5 h-5" />,
      brandColor: '#FA243C'
    },
    {
      title: 'Deezer',
      subtitle: 'Tam Müzik Kataloğu',
      url: 'https://deezer.page.link/LhLRhpy95W9rhK8p9',
      icon: <BarChart3 className="w-5 h-5" />,
      brandColor: '#EF5466'
    },
    {
      title: 'Fizy',
      subtitle: 'Müzik ve Video Dünyası',
      url: 'https://listen.fizy.com/sanatci/--/irfan-yilmaz/26731682/--/sarkilar/karisik?Country=TR&deeplink=Artist',
      icon: <Headphones className="w-5 h-5" />,
      brandColor: '#FFD400'
    },
    {
      title: 'Muud',
      subtitle: 'Sınırsız Yerli Müzik',
      url: 'https://www.muud.com.tr/sa/1667225',
      icon: <Disc className="w-5 h-5" />,
      brandColor: '#FF7F00'
    },
    {
      title: 'Tidal',
      subtitle: 'Master Ses Kalitesi',
      url: 'https://tidal.com/artist/7895408',
      icon: <TidalIcon className="w-5 h-5" />,
      brandColor: '#FFFFFF'
    },
    {
      title: 'YouTube',
      subtitle: 'Resmi Video Arşivi',
      url: 'https://www.youtube.com/@irfanyilmazofficial',
      icon: <Youtube className="w-5 h-5" />,
      brandColor: '#FF0000'
    },
    {
      title: 'TikTok',
      subtitle: 'Kısa İçerikler',
      url: 'https://www.tiktok.com/@irfan_yilmaz',
      icon: <TikTokIcon className="w-5 h-5" />,
      brandColor: '#00f2ea'
    },
    {
      title: 'Instagram',
      subtitle: 'Günlük Paylaşımlar',
      url: 'https://instagram.com/irfanyilmaz.official?igsh=MnlwZjhobXhyZTBs',
      icon: <Instagram className="w-5 h-5" />,
      brandColor: '#E4405F'
    },
    {
      title: 'Facebook',
      subtitle: 'Resmi Topluluk',
      url: 'https://facebook.com/irfanylmazdilsaz',
      icon: <Facebook className="w-5 h-5" />,
      brandColor: '#1877F2'
    },
    {
      title: 'Twitter (X)',
      subtitle: 'Güncel Duyurular',
      url: 'https://twitter.com/irfanylmazz',
      icon: <Twitter className="w-5 h-5" />,
      brandColor: '#ffffff'
    },
    {
      title: 'WhatsApp',
      subtitle: 'Resmi Kanal',
      url: 'https://www.whatsapp.com/channel/0029VaUk9BlJUM2cBDEGMp1I',
      icon: <MessageCircle className="w-5 h-5" />,
      brandColor: '#25D366'
    },
    {
      title: 'İletişim',
      subtitle: 'Organizasyon & İşbirliği',
      url: 'mailto:0606irfanylmz@gmail.com',
      icon: <Mail className="w-5 h-5" />,
      brandColor: '#9ca3af'
    }
  ];

  return (
    <div className="w-full space-y-3.5">
      {links.map((link, index) => (
        <a
          key={index}
          href={link.url}
          target="_blank"
          rel="noopener noreferrer"
          className={`reveal stagger-${index + 1} group relative flex items-center p-4 rounded-2xl border border-white/5 glass transition-all duration-500 hover:-translate-y-0.5 hover:shadow-[0_15px_30px_-10px_rgba(0,0,0,0.5)]`}
        >
          {/* Subtle Accent Glow */}
          <div
            className="absolute inset-0 opacity-0 group-hover:opacity-10 transition-opacity duration-500 rounded-2xl"
            style={{ backgroundColor: link.brandColor }}
          />

          <div className={`relative z-10 p-3 rounded-xl mr-4 flex items-center justify-center transition-all duration-500 ${link.isPrimary
              ? 'bg-[#1DB954] text-black scale-110 shadow-lg shadow-[#1DB954]/20'
              : 'bg-white/5 text-zinc-400 group-hover:text-white group-hover:scale-110'
            }`}>
            {link.icon}
          </div>

          <div className="relative z-10 flex-grow">
            <h3 className={`font-bold text-base tracking-tight transition-colors duration-300 ${link.isPrimary ? 'text-white' : 'text-zinc-200 group-hover:text-white'}`}>
              {link.title}
            </h3>
            <p className="text-zinc-500 text-xs font-medium group-hover:text-zinc-400 transition-colors">
              {link.subtitle}
            </p>
          </div>

          <div className="relative z-10 transform translate-x-2 opacity-0 group-hover:opacity-100 group-hover:translate-x-0 transition-all duration-300 text-zinc-500">
            <ChevronRight className="w-4 h-4" />
          </div>
        </a>
      ))}

      {/* Embedded Spotify Visualizer */}
      <div className="reveal stagger-7 mt-10 p-1 bg-white/5 rounded-[2rem] border border-white/10 glass">
        <iframe
          src="https://open.spotify.com/embed/artist/3yHjCzJFF8gE3fAc5FHkKn?utm_source=generator&theme=0"
          width="100%"
          height="80"
          frameBorder="0"
          allow="autoplay; clipboard-write; encrypted-media; fullscreen; picture-in-picture"
          loading="lazy"
          className="rounded-[1.8rem] opacity-90 hover:opacity-100 transition-opacity duration-500"
        />
      </div>
    </div>
  );
};
