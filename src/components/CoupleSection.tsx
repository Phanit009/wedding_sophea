import React from 'react';
import { motion } from 'framer-motion';
import { weddingConfig } from '../config/weddingConfig';
import { Heart } from 'lucide-react';
import { KbachBorder } from './KbachBorder';

const couple = [
  { person: weddingConfig.groom, roleEnglish: 'Groom' },
  { person: weddingConfig.bride, roleEnglish: 'Bride' },
];

export const CoupleSection: React.FC = () => {
  return (
    <section id="bride-groom" aria-labelledby="couple-title" className="relative">
      <div className="container">
        <h2 id="couple-title" className="sr-only">{weddingConfig.groom.khmerRole} និង {weddingConfig.bride.khmerRole}</h2>

        {/* Relative Container for Cards & Centered Gold Divider */}
        <div className="relative max-w-5xl mx-auto">

          <div className="grid grid-cols-2 items-stretch gap-[clamp(1.125rem,4vw,1.5rem)] min-[32rem]:gap-10">
            {couple.map(({ person, roleEnglish }) => (
              <article
                key={roleEnglish}
                className="wedding-panel relative flex min-w-0 flex-col items-center rounded-2xl px-[clamp(0.65rem,3.2vw,1.25rem)] py-5 text-center shadow-2xl min-[32rem]:rounded-3xl min-[32rem]:p-8"
              >
                <KbachBorder />
                <p className="mb-3 text-xs font-semibold text-[#FCE09B] min-[32rem]:mb-4 min-[32rem]:text-base">
                  <span lang="km">{person.khmerRole}</span>
                  <span aria-hidden="true"> · </span>
                  <span lang="en" className="english-title">{roleEnglish}</span>
                </p>

                <div className="couple-portrait mb-3 min-[32rem]:mb-4">
                  <img
                    src={person.photo}
                    alt={`${roleEnglish} ${person.englishName}`}
                    lang="en"
                    loading="lazy"
                    decoding="async"
                    className="size-full object-cover object-top"
                  />
                </div>

                <h3 className="khmer-moul-3d text-xl min-[32rem]:text-2xl font-bold" lang="km">
                  {person.khmerName}
                </h3>
                <p className="mb-3 font-serif text-sm font-semibold tracking-wider text-[#DAB870] min-[32rem]:text-base" lang="en">
                  {person.englishName}
                </p>
                <p className="khmer-body mt-auto w-full border-t border-[#DAB870]/20 pt-2 text-xs italic text-[#DAB870] min-[32rem]:pt-3 min-[32rem]:text-sm" lang="km">
                  {person.fatherKhmer} &amp; {person.motherKhmer}
                </p>
              </article>
            ))}
          </div>

          {/* Centered Gold Kbach Emblem Ornament between cards with pulse/zoom animation */}
          <div className="pointer-events-none absolute left-1/2 top-1/2 z-20 -translate-x-1/2 -translate-y-1/2" aria-hidden="true">
            <motion.div
              animate={{ scale: [1, 1.25, 1, 1.25, 1] }}
              transition={{ duration: 1.8, repeat: Infinity, ease: "easeInOut" }}
              className="grid size-6 place-items-center rounded-full border border-[#DAB870] bg-[#391b29] text-[#DAB870] shadow-[0_0_20px_rgba(218,184,112,0.5)] min-[32rem]:size-9 min-[32rem]:border-2"
            >
              <Heart className="size-3 fill-current min-[32rem]:size-4" />
            </motion.div>
          </div>

        </div>

      </div>
    </section>
  );
};
