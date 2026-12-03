import React, { useState } from 'react';
import { motion } from 'framer-motion';
import { KhmerOrnament } from './KhmerOrnament';
import { weddingConfig } from '../config/weddingConfig';
import { Copy, Check, Landmark, Gift as GiftIcon } from 'lucide-react';

export const Gift: React.FC = () => {
  const [copied, setCopied] = useState(false);

  const handleCopyAccount = () => {
    navigator.clipboard.writeText(weddingConfig.bankGift.accountNumber);
    setCopied(true);
    setTimeout(() => setCopied(false), 2500);
  };

  return (
    <section id="gift" className="py-16 md:py-24 relative">
      <div className="container">

        {/* Section Header */}
        <div className="text-center max-w-2xl mx-auto mb-10">
          <h1 className="khmer-moul-3d text-xl sm:text-3xl md:text-4xl mb-1">
            ចំណង់ដៃអាពាហ៍ពិពាហ៍
          </h1>
          <p className="english-title text-xs md:text-sm tracking-[0.2em] text-[#FCE09B] uppercase font-semibold drop-shadow">
            BLESSINGS &amp; GIFTS
          </p>
          <KhmerOrnament type="divider" className="mt-3" />
        </div>

        {/* Dark Luxury Blur Card */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-50px" }}
          transition={{ duration: 0.8 }}
          className="wedding-panel max-w-2xl mx-auto rounded-3xl p-4 sm:p-8 border border-[#DAB870]/60 shadow-2xl text-center space-y-3"
        >
          <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-[#381e13] text-[#DAB870] border border-[#DAB870]/40 text-xs font-semibold">
            <GiftIcon className="w-4 h-4 text-[#DAB870]" />
            <span>Wedding Blessings</span>
          </div>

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
                  width={370}
                  height={493}
                  loading="lazy"
                  decoding="async"
                  className="w-full rounded-xl bg-white"
                />
              </a>
              <figcaption className="mt-2 text-sm text-[#FCE09B]">Scan with ABA or a KHQR-enabled app</figcaption>
            </figure>

            <div className="flex flex-wrap items-center justify-center gap-2 bg-[#391b29] px-2 sm:px-3 py-1 rounded-xl border border-[#DAB870]/40">
              <span className="font-mono text-xs sm:text-sm text-[#FCE09B] font-semibold">
                {weddingConfig.bankGift.accountNumber}
              </span>

              <button
                onClick={handleCopyAccount}
                aria-label="Copy Account Number"
                className="grid size-11 shrink-0 place-items-center rounded hover:bg-[#542331] text-[#DAB870] transition-colors cursor-pointer"
              >
                {copied ? <Check className="w-4 h-4 text-green-400" /> : <Copy className="w-4 h-4" />}
              </button>
            </div>

            {copied && (
              <span className="text-[11px] text-green-400 font-serif block mt-1">
                Copied account number to clipboard!
              </span>
            )}
          </div>
        </motion.div>

      </div>
    </section>
  );
};
