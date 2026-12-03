import React from 'react';
import { motion } from 'framer-motion';
import { KhmerOrnament } from './KhmerOrnament';
import { weddingConfig } from '../config/weddingConfig';
import { Clock, MapPin } from 'lucide-react';

export const WeddingProgram: React.FC = () => {
  return (
    <section id="program" className="py-16 md:py-24 relative">
      <div className="container">
        
        {/* Section Header */}
        <div className="text-center max-w-2xl mx-auto mb-12">
          <h1 className="khmer-moul-3d text-xl sm:text-3xl md:text-4xl mb-1">
            កម្មវិធីមង្គលការ
          </h1>
          <p className="english-title text-xs md:text-sm tracking-[0.2em] text-[#FCE09B] uppercase font-semibold drop-shadow">
            WEDDING PROGRAM
          </p>
          <KhmerOrnament type="divider" className="mt-3" />
        </div>

        {/* Elegant Cards List Matching Reference Screenshot */}
        <div className="max-w-2xl mx-auto space-y-3 sm:space-y-5">
          {weddingConfig.program.map((item, index) => (
            <motion.div
              key={index}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: "-30px" }}
              transition={{ duration: 0.5, delay: index * 0.08 }}
              className="wedding-panel rounded-2xl md:rounded-3xl p-3 sm:p-6 border border-[#DAB870]/50 border-l-4 border-l-[#DAB870] shadow-xl flex items-start sm:items-center gap-3 sm:gap-6 relative"
            >
              {/* Left Circular Badge Icon */}
              <div className="size-10 sm:size-16 rounded-full bg-[#391b29] border border-[#DAB870] flex items-center justify-center text-lg sm:text-3xl shrink-0 shadow-md">
                <span>{item.emoji}</span>
              </div>

              {/* Right Details Block */}
              <div className="flex-1 min-w-0 space-y-1">
                {/* Event Title */}
                <h3 className="khmer-moul-3d text-base sm:text-xl text-[#FCE09B] font-bold">
                  {item.titleKhmer}
                </h3>

                {/* Time & Location Row */}
                <div className="flex flex-wrap items-center gap-x-4 gap-y-1 text-xs sm:text-sm text-[#DAB870]">
                  {/* Time with Clock Icon */}
                  <div className="flex items-center gap-1.5 font-medium text-[#FCE09B]">
                    <Clock className="w-4 h-4 text-[#DAB870] shrink-0" />
                    <span>{item.timeKhmer}</span>
                  </div>

                  {/* Location with MapPin Icon */}
                  <div className="flex items-center gap-1.5 font-medium text-[#DAB870]/90">
                    <MapPin className="w-4 h-4 text-[#DAB870] shrink-0" />
                    <span>{item.locationKhmer}</span>
                  </div>
                </div>

                {/* Date Line */}
                <p className="khmer-body text-xs sm:text-sm text-[#DAB870]/75 italic pt-0.5">
                  {item.dateKhmer}
                </p>
              </div>

            </motion.div>
          ))}
        </div>

      </div>
    </section>
  );
};
