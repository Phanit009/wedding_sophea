import React from 'react';
import { motion } from 'framer-motion';
import { KbachBorder } from './KbachBorder';
import { weddingConfig } from '../config/weddingConfig';

interface HeroSectionProps {
  guestName?: string;
}

export const HeroSection: React.FC<HeroSectionProps> = ({ guestName }) => {
  return (
    <section id="hero" className="relative w-full py-2 sm:py-8 flex items-center justify-center overflow-hidden">

      {/* Main Centered Content Layout Container */}
      <div className="container relative z-20 py-1 sm:py-4 px-2 sm:px-4 flex justify-center items-center">
        <motion.div
          initial={{ opacity: 0, scale: 0.95 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ duration: 0.8 }}
          className="wedding-panel relative w-full max-w-4xl mx-auto flex flex-col items-center text-center px-6 sm:px-12 py-7 sm:py-10 md:py-14 space-y-2 sm:space-y-4 rounded-2xl sm:rounded-3xl shadow-2xl"
        >
          <KbachBorder />
          {/* Khmer Main Title in Khmer OS Muol Light 3D Gold */}
          <h1 className="khmer-moul-3d text-lg sm:text-2xl md:text-3xl lg:text-4xl drop-shadow-md">
            {weddingConfig.heroSubHeadingKhmer}
          </h1>

          {/* English Subtitle */}
          <span className="english-title text-[10px] sm:text-xs md:text-sm tracking-[0.2em] sm:tracking-[0.25em] text-[#DAB870] font-semibold drop-shadow uppercase">
            {weddingConfig.heroSubHeadingEnglish}
          </span>

          {/* Couple English Names */}
          <h2 className="font-serif text-xl sm:text-3xl md:text-4xl lg:text-5xl font-bold tracking-wide text-white drop-shadow-lg py-0.5 sm:py-1">
            {weddingConfig.groom.englishName} &amp; {weddingConfig.bride.englishName}
          </h2>

          {/* Couple Khmer Names */}
          <p className="khmer-moul-3d text-sm sm:text-lg md:text-xl lg:text-2xl text-[#FCE09B]">
            {weddingConfig.groom.khmerName} &amp; {weddingConfig.bride.khmerName}
          </p>

          {/* Divider Line */}
          <div className="w-32 sm:w-40 md:w-52 h-[1.5px] bg-gradient-to-r from-transparent via-[#DAB870] to-transparent my-1.5 sm:my-2" />

          {/* Date */}
          <p className="font-serif text-xs sm:text-sm md:text-base font-bold text-[#DAB870] tracking-widest uppercase drop-shadow pb-2 sm:pb-4">
            {weddingConfig.shortDateEnglish}
          </p>
        </motion.div>
      </div>
    </section>
  );
};
