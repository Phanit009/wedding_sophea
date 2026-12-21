import React from 'react';
import { motion } from 'framer-motion';
import { weddingConfig } from '../config/weddingConfig';
import { Landmark } from 'lucide-react';

export const Gift: React.FC = () => {
  return (
    <section id="gift" className="py-16 md:py-24 relative">
      <div className="container">

        {/* Section Header */}
        <motion.div
          className="text-center max-w-2xl mx-auto mb-10"
          initial={{ opacity: 0, y: 24, scale: .96 }}
          whileInView={{ opacity: 1, y: 0, scale: 1 }}
          viewport={{ once: true, margin: '-40px' }}
          transition={{ duration: .75, ease: [0.22, 1, 0.36, 1] }}
        >
          <h1 className="khmer-moul-3d text-xl sm:text-3xl md:text-4xl mb-1">
            ចំណង់ដៃអាពាហ៍ពិពាហ៍
          </h1>
          <p className="english-title text-xs md:text-sm tracking-[0.2em] text-[#FCE09B] uppercase font-semibold drop-shadow">
            BLESSINGS &amp; GIFTS
          </p>
        </motion.div>

        {/* Dark Luxury Blur Card */}
        <motion.div
          initial={{ opacity: 0, y: 38, scale: .94 }}
          whileInView={{ opacity: 1, y: 0, scale: 1 }}
          viewport={{ once: true, margin: "-50px" }}
          transition={{ duration: .85, ease: [0.22, 1, 0.36, 1] }}
          className="wedding-panel max-w-2xl mx-auto rounded-3xl p-4 sm:p-8 border border-[#DAB870]/60 shadow-2xl text-center space-y-3"
        >
          <p className="khmer-body text-sm sm:text-base text-[#FCE09B] font-medium leading-relaxed">
            {weddingConfig.bankGift.noteKhmer}
          </p>

          <p className="english-subtitle text-xs text-[#DAB870] italic">
            "{weddingConfig.bankGift.noteEnglish}"
          </p>

          <div className="max-w-sm mx-auto p-4 rounded-2xl bg-[#180a05]/90 border border-[#DAB870]/40 space-y-2 mt-2">
            <div className="flex items-center justify-center gap-2 text-[#DAB870] font-bold text-sm font-serif">
              <Landmark className="w-4 h-4 text-[#DAB870]" />
              <span>{weddingConfig.bankGift.bankName}</span>
            </div>

            <p className="khmer-title text-sm text-[#FCE09B] font-semibold">
              {weddingConfig.bankGift.accountName}
            </p>

            <figure className="mx-auto my-4 max-w-64">
              <a
                href={weddingConfig.bankGift.qrCodeUrl}
                target="_blank"
                rel="noopener noreferrer"
                aria-label="View full-size wedding gift QR code"
                className="block rounded-xl focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#FCE09B]"
              >
                <img
                  src={weddingConfig.bankGift.qrCodeUrl}
                  alt={`Wedding gift KHQR code for ${weddingConfig.bankGift.accountName}`}
                  width={591}
                  height={811}
                  loading="lazy"
                  decoding="async"
                  className="w-full rounded-xl bg-white"
                />
              </a>
            </figure>

          </div>
        </motion.div>

      </div>
    </section>
  );
};
