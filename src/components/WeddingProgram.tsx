import React from 'react';
import { motion } from 'framer-motion';
import { weddingConfig } from '../config/weddingConfig';
import { CalendarDays, Clock, MapPin } from 'lucide-react';

export const WeddingProgram: React.FC = () => {
  return (
    <section id="program" className="py-16 md:py-24 relative">
      <div className="container">
        
        {/* Section Header */}
        <motion.div
          className="text-center max-w-2xl mx-auto mb-12"
          initial={{ opacity: 0, y: 24, scale: .96 }}
          whileInView={{ opacity: 1, y: 0, scale: 1 }}
          viewport={{ once: true, margin: '-40px' }}
          transition={{ duration: .75, ease: [0.22, 1, 0.36, 1] }}
        >
          <h1 className="khmer-moul-3d text-xl sm:text-3xl md:text-4xl mb-1">
            កម្មវិធីមង្គលការ
          </h1>
          <p className="english-title text-xs md:text-sm tracking-[0.2em] text-[#FCE09B] uppercase font-semibold drop-shadow">
            WEDDING PROGRAM
          </p>
        </motion.div>

        {/* Elegant Cards List Matching Reference Screenshot */}
        <div className="max-w-2xl mx-auto space-y-3 sm:space-y-5">
          {weddingConfig.page2.program.map((item, index) => (
            <motion.div
              key={index}
              initial={{ opacity: 0, y: 30, scale: .94 }}
              whileInView={{ opacity: 1, y: 0, scale: 1 }}
              viewport={{ once: true, margin: "-30px" }}
              transition={{ duration: .7, delay: Math.min(index * .07, .28), ease: [0.22, 1, 0.36, 1] }}
              className="wedding-panel rounded-2xl md:rounded-3xl p-3 sm:p-6 border border-[#DAB870]/50 border-l-4 border-l-[#DAB870] shadow-xl flex items-start sm:items-center gap-3 sm:gap-6 relative"
            >
              {/* Left Circular Badge Icon */}
              <div className="size-10 sm:size-16 rounded-full bg-[#391b29] border border-[#DAB870] flex items-center justify-center text-lg sm:text-3xl shrink-0 shadow-md">
                <span>{item.emoji}</span>
              </div>

              {/* Right Details Block */}
              <div className="flex-1 min-w-0 space-y-1">
                {/* Event Title */}
                <h3 className="schedule-title">
                  {item.titleKhmer}
                </h3>

                {/* Event time */}
                <div className="flex flex-wrap items-center gap-x-4 gap-y-1 text-xs sm:text-sm text-[#DAB870]">
                  <div className="flex items-center gap-1.5 font-medium text-[#FCE09B]">
                    <Clock className="w-4 h-4 text-[#DAB870] shrink-0" />
                    <span>{item.timeKhmer}</span>
                  </div>
                </div>

                <div className="schedule-meta" lang="km">
                  <div><CalendarDays aria-hidden="true" /><span>{item.dateKhmer}</span></div>
                  <div><MapPin aria-hidden="true" /><span>{item.locationKhmer}</span></div>
                </div>

                {item.descriptionKhmer && (
                  <p className="timeline-description khmer-body text-xs sm:text-sm">
                    {item.descriptionKhmer}
                  </p>
                )}
              </div>

            </motion.div>
          ))}
        </div>

      </div>
    </section>
  );
};
