import React from 'react';
import { motion } from 'framer-motion';
import { KhmerOrnament } from './KhmerOrnament';
import { weddingConfig } from '../config/weddingConfig';
import { Facebook, Heart, Send } from 'lucide-react';

interface FooterProps {
  guestName: string;
}

const contactLinks = [
  {
    name: 'Telegram',
    href: 'https://t.me/SOPHEADUM',
    icon: <Send className="size-5" aria-hidden="true" />,
  },
  {
    name: 'Facebook',
    href: 'https://www.facebook.com/DumSopheaCambodia',
    icon: <Facebook className="size-5" aria-hidden="true" />,
  },
  {
    name: 'Messenger',
    href: 'https://m.me/DumSopheaCambodia',
    icon: (
      <svg className="size-5" viewBox="0 0 24 24" aria-hidden="true" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round">
        <path d="M12 3c-5.2 0-9 3.8-9 8.6 0 2.6 1.1 4.7 3 6.3V21l3-1.6c.9.3 1.9.5 3 .5 5.2 0 9-3.8 9-8.6S17.2 3 12 3Z" />
        <path d="m7.5 13.5 3.5-3.7 2.2 2.1 3.3-2.1-3.5 3.7-2.2-2.1-3.3 2.1Z" fill="currentColor" stroke="none" />
      </svg>
    ),
  },
];

export const Footer: React.FC<FooterProps> = ({ guestName }) => {
  return (
    <footer id="footer" className="relative py-20 md:py-28 overflow-hidden text-center text-[#DAB870]">

      {/* Floating Flower Petals Animation */}
      <div className="absolute inset-0 z-10 pointer-events-none overflow-hidden">
        <div className="petal w-4 h-4 top-0 left-[15%]" style={{ animation: 'floatPetal 12s linear infinite' }} />
        <div className="petal w-3 h-3 top-0 left-[40%]" style={{ animation: 'floatPetal 15s linear infinite 3s' }} />
        <div className="petal w-5 h-5 top-0 left-[65%]" style={{ animation: 'floatPetal 10s linear infinite 6s' }} />
        <div className="petal w-3 h-3 top-0 left-[85%]" style={{ animation: 'floatPetal 14s linear infinite 2s' }} />
      </div>

      <div className="container relative z-20 px-4">

        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.8 }}
          className="max-w-2xl mx-auto"
        >
          {/* Main Khmer Thank You Title in 3D Gold */}
          <h1 className="khmer-moul-3d text-xl sm:text-3xl md:text-4xl mb-1">
            សូមថ្លែងអំណរគុណ
          </h1>

          <p className="english-title text-xs md:text-sm tracking-[0.3em] text-[#DAB870] uppercase mb-6 font-semibold drop-shadow">
            THANK YOU
          </p>

          {/* Couple Names in Radiant Gold */}
          <div className="my-5 grid justify-items-center gap-1">
            <p lang="en" className="text-balance font-serif text-base font-bold tracking-wide text-[#DAB870] drop-shadow-md sm:text-lg md:text-xl">
              {weddingConfig.groom.englishName} &amp; {weddingConfig.bride.englishName}
            </p>
            <p lang="km" className="khmer-moul-3d text-lg sm:text-xl text-[#FCE09B] drop-shadow">
              {weddingConfig.groom.khmerName} &amp; {weddingConfig.bride.khmerName}
            </p>
          </div>

          {/* Khmer Appreciation Message in Gold */}
          <p className="khmer-body text-sm md:text-base text-[#FCE09B] font-semibold max-w-md mx-auto leading-relaxed my-5 drop-shadow-[0_2px_4px_rgba(0,0,0,0.9)]">
            សូមថ្លែងអំណរគុណយ៉ាងជ្រាលជ្រៅចំពោះវត្តមាន និងពរជ័យរបស់លោកអ្នក ក្នុងថ្ងៃដ៏វិសេសវិសាលរបស់យើងខ្ញុំ។
          </p>

          {/* English Quote in Gold */}
          <p className="english-subtitle text-xs sm:text-sm text-[#FCE09B] italic mb-6 drop-shadow">
            "Thank you for celebrating our special day with us."
          </p>

          <KhmerOrnament type="line-accent" className="my-5" />

          {/* Personalized Guest Tribute */}
          <div className="inline-flex items-center gap-2 px-5 py-2 rounded-full bg-[#4B241F]/80 border border-[#B88A3B]/50 text-xs text-[#DAB870] font-serif shadow-md">
            <Heart className="w-3.5 h-3.5 shrink-0 fill-[#DAB870] text-[#DAB870]" />
            <span>Made especially for {guestName}</span>
          </div>

          <nav aria-label="Contact and social links" className="mt-8 flex flex-wrap justify-center gap-3">
            {contactLinks.map(({ name, href, icon }) => (
              <a
                key={name}
                href={href}
                target="_blank"
                rel="noopener noreferrer"
                aria-label={name}
                className="grid size-11 place-items-center rounded-full border border-[#DAB870]/60 bg-[#391b29] text-[#FCE09B] transition-colors hover:border-[#FCE09B] hover:bg-[#542331] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#FCE09B] min-[32rem]:size-15 min-[32rem]:[&>svg]:size-6"
              >
                {icon}
              </a>
            ))}
          </nav>
        </motion.div>

      </div>
    </footer>
  );
};
