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

export const Countdown: React.FC = () => {
  const [timeLeft, setTimeLeft] = useState<TimeLeft>({ days: 0, hours: 0, minutes: 0, seconds: 0 });

  useEffect(() => {
    const targetDate = new Date(weddingConfig.weddingDateISO).getTime();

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
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.8 }}
          className="max-w-3xl mx-auto"
        >
          <h2 className="english-title text-xs md:text-sm tracking-[0.3em] text-[#DAB870] font-bold uppercase mb-2">
            SAVE THE DATE
          </h2>
          
          <p className="khmer-moul-3d text-2xl sm:text-3xl md:text-4xl mb-2">
            {weddingConfig.shortDateKhmer}
          </p>

          <p className="font-serif text-base md:text-xl text-[#DAB870] tracking-wider uppercase mb-10">
            {weddingConfig.shortDateEnglish}
          </p>

          <div className="grid grid-cols-4 gap-[clamp(0.35rem,2vw,1.25rem)]">
            {countdownUnits.map(({ key, khmer, english, Icon }) => (
              <div
                key={key}
                className="wedding-panel flex min-w-0 flex-col items-center justify-center gap-1 rounded-xl border border-[#DAB870]/60 px-0.5 py-3 shadow-xl sm:gap-2 sm:rounded-3xl sm:p-5"
              >
                <div className="grid size-[clamp(1.75rem,7vw,3rem)] place-items-center rounded-full border border-[#DAB870] bg-[#381e13] text-[#DAB870] shadow-md">
                  <Icon className="size-1/2" aria-hidden="true" />
                </div>
                <span className="font-serif text-[clamp(1.35rem,6.5vw,3rem)] font-extrabold tabular-nums leading-none text-transparent bg-linear-to-b from-[#FFF2B3] to-[#DAB870] bg-clip-text">
                  {String(timeLeft[key]).padStart(2, '0')}
                </span>
                <span className="font-semibold leading-snug text-[#FCE09B]">
                  <span className="block text-xs sm:text-sm" lang="km">{khmer}</span>
                  <span className="block text-[clamp(0.7rem,2.6vw,0.875rem)] uppercase" lang="en">{english}</span>
                </span>
              </div>
            ))}
          </div>
        </motion.div>

      </div>
    </section>
  );
};
