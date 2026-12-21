import React, { useState, useEffect } from 'react';
import { motion } from 'framer-motion';
import { weddingConfig } from '../config/weddingConfig';
import { Calendar, Clock, Timer, Sparkles } from 'lucide-react';

interface TimeLeft {
  days: number;
  hours: number;
  minutes: number;
  seconds: number;
}

const countdownUnits = [
  { key: 'days', khmer: 'ថ្ងៃ', english: 'Days', Icon: Calendar },
  { key: 'hours', khmer: 'ម៉ោង', english: 'Hours', Icon: Clock },
  { key: 'minutes', khmer: 'នាទី', english: 'Minutes', Icon: Timer },
  { key: 'seconds', khmer: 'វិនាទី', english: 'Seconds', Icon: Sparkles },
] as const;

const countdownReveal = {
  hidden: {},
  visible: { transition: { staggerChildren: .12 } },
};

const countdownItemReveal = {
  hidden: { opacity: 0, y: 24, scale: .9 },
  visible: { opacity: 1, y: 0, scale: 1 },
};

export const Countdown: React.FC = () => {
  const [timeLeft, setTimeLeft] = useState<TimeLeft>({ days: 0, hours: 0, minutes: 0, seconds: 0 });

  useEffect(() => {
    const targetDate = new Date(weddingConfig.page2.ceremonyDateISO).getTime();

    const updateCountdown = () => {
      const now = new Date().getTime();
      const difference = targetDate - now;

      if (difference > 0) {
        const days = Math.floor(difference / (1000 * 60 * 60 * 24));
        const hours = Math.floor((difference % (1000 * 60 * 60 * 24)) / (1000 * 60 * 60));
        const minutes = Math.floor((difference % (1000 * 60 * 60)) / (1000 * 60));
        const seconds = Math.floor((difference % (1000 * 60)) / 1000);
        setTimeLeft({ days, hours, minutes, seconds });
      } else {
        setTimeLeft({ days: 0, hours: 0, minutes: 0, seconds: 0 });
      }
    };

    updateCountdown();
    const interval = setInterval(updateCountdown, 1000);
    return () => clearInterval(interval);
  }, []);

  return (
    <section id="countdown" className="relative py-20 md:py-28 overflow-hidden flex items-center justify-center">
      <div className="container relative z-10 text-center text-white">
        
        <motion.div
          variants={countdownReveal}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, margin: '-40px' }}
          className="max-w-3xl mx-auto"
        >
          <motion.h2 variants={countdownItemReveal} transition={{ duration: .65 }} className="english-title text-xs md:text-sm tracking-[0.3em] text-[#DAB870] font-bold uppercase mb-2">
            SAVE THE DATE
          </motion.h2>
          
          <motion.p variants={countdownItemReveal} transition={{ duration: .65 }} className="khmer-moul-3d text-2xl sm:text-3xl md:text-4xl mb-2">
            {weddingConfig.page2.shortDateKhmer}
          </motion.p>

          <motion.p variants={countdownItemReveal} transition={{ duration: .65 }} className="countdown-date-english font-serif text-base md:text-xl text-[#DAB870] tracking-wider uppercase mb-10">
            {weddingConfig.page2.shortDateEnglish}
          </motion.p>

          <motion.div variants={countdownReveal} className="countdown-grid grid grid-cols-2 gap-3 sm:grid-cols-4 sm:gap-2.5">
            {countdownUnits.map(({ key, khmer, english, Icon }) => (
              <motion.div
                key={key}
                variants={countdownItemReveal}
                transition={{ duration: .65, ease: [0.22, 1, 0.36, 1] }}
                className="countdown-card wedding-panel flex min-w-0 flex-col items-center justify-center gap-1.5 rounded-2xl border border-[#DAB870]/70 px-3 py-4 shadow-lg sm:gap-1.5 sm:px-2 sm:py-3"
              >
                <div className="countdown-icon grid size-[clamp(2.25rem,10vw,3.25rem)] place-items-center rounded-full border border-[#DAB870] text-[#DAB870] shadow-md sm:size-[clamp(2rem,5vw,2.75rem)]">
                  <Icon className="size-1/2" aria-hidden="true" />
                </div>
                <span className="countdown-number whitespace-nowrap font-serif text-[clamp(2rem,10vw,2.8rem)] font-extrabold tabular-nums leading-none sm:text-[clamp(1.7rem,4.5vw,2.35rem)]">
                  {String(timeLeft[key]).padStart(2, '0')}
                </span>
                <span className="countdown-label font-semibold leading-snug">
                  <span className="block whitespace-nowrap text-xs sm:text-[.7rem]" lang="km">{khmer}</span>
                  <span className="block whitespace-nowrap text-[.62rem] uppercase tracking-[.08em] sm:text-[.56rem]" lang="en">{english}</span>
                </span>
              </motion.div>
            ))}
          </motion.div>
        </motion.div>

      </div>
    </section>
  );
};
