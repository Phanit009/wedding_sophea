import React from 'react';
import { motion } from 'framer-motion';
import { KhmerOrnament } from './KhmerOrnament';
import { KbachBorder } from './KbachBorder';
import { weddingConfig } from '../config/weddingConfig';

interface InvitationSectionProps {
  guestName: string;
}

export const InvitationSection: React.FC<InvitationSectionProps> = ({ guestName }) => {
  return (
    <section id="invitation-card" className="relative z-20 py-8 sm:py-12">
      <div className="container">
        
        {/* Dark Luxury Blur Card */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-50px" }}
          transition={{ duration: 0.8 }}
          className="wedding-panel w-full max-w-[760px] mx-auto rounded-3xl p-6 sm:p-10 md:p-12 shadow-2xl relative text-center"
        >
          <KbachBorder />

          {/* Khmer Main Title */}
          <h1 className="khmer-moul-3d text-2xl sm:text-3xl md:text-4xl lg:text-5xl mb-1">
            សូមគោរពអញ្ជើញ
          </h1>

          {/* English Subtitle */}
          <p className="english-title text-xs md:text-sm tracking-[0.2em] text-[#DAB870] uppercase mb-4 font-semibold">
            YOU ARE WARMLY INVITED
          </p>

          {/* Guest Name Badge */}
          <div className="my-3 inline-block max-w-full bg-[#391b29] border border-[#DAB870]/60 px-4 sm:px-6 py-2.5 rounded-2xl shadow-md">
            <span className="font-serif text-xl sm:text-2xl md:text-3xl font-bold text-[#FCE09B]">
              Dear {guestName}
            </span>
          </div>

          {/* Kbach Line Divider */}
          <KhmerOrnament type="line-accent" className="my-4" />

          {/* Invitation Messages */}
          <div className="space-y-3 max-w-md mx-auto my-5 text-[#DAB870]">
            <p className="khmer-body text-sm md:text-base text-[#DAB870] font-medium max-w-md mx-auto leading-relaxed my-5 drop-shadow">
              {weddingConfig.invitationMessageKhmer} ក្នុងពិធីសិរីមង្គលអាពាហ៍ពិពាហ៍ ដើម្បីរួមចំណែកផ្តល់នូវពរជ័យ និងសិរីសួស្តីដល់យើងខ្ញុំទាំងពីរនាក់។
            </p>
            <p className="english-subtitle text-xs sm:text-sm text-[#FCE09B] italic leading-relaxed drop-shadow">
              "{weddingConfig.invitationMessageEnglish}"
            </p>
          </div>

        </motion.div>

      </div>
    </section>
  );
};
