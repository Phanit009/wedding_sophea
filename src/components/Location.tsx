import React from 'react';
import { motion } from 'framer-motion';
import { KhmerOrnament } from './KhmerOrnament';
import { weddingConfig } from '../config/weddingConfig';
import { MapPin, Navigation, ExternalLink, Building2 } from 'lucide-react';

export const Location: React.FC = () => {
  return (
    <section id="location" className="py-16 md:py-24 relative">
      <div className="container">

        {/* Section Header */}
        <div className="text-center max-w-2xl mx-auto mb-12">
          <h1 className="khmer-moul-3d text-xl sm:text-3xl md:text-4xl mb-1">
            ទីតាំងកម្មវិធីមង្គលការ
          </h1>
          <p className="english-title text-xs md:text-sm tracking-[0.2em] text-[#FCE09B] uppercase font-semibold drop-shadow">
            WEDDING VENUE &amp; LOCATION
          </p>
          <KhmerOrnament type="divider" className="mt-3" />
        </div>

        <div className="max-w-2xl mx-auto">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: "-50px" }}
            transition={{ duration: 0.8 }}
            className="wedding-panel min-w-0 rounded-3xl p-4 sm:p-8 border border-[#DAB870]/60 shadow-2xl flex flex-col justify-center"
          >
            <div className="flex items-center gap-2.5 text-[#DAB870] mb-3">
              <Building2 className="w-5 h-5 text-[#DAB870]" />
              <span className="english-title text-xs tracking-[0.2em] font-semibold uppercase">
                Wedding Venue
              </span>
            </div>

            <h3 className="khmer-moul-3d text-xl sm:text-3xl text-[#FCE09B] font-bold mb-1">
              {weddingConfig.venue.nameKhmer}
            </h3>

            <p className="font-serif text-base font-semibold text-[#DAB870] mb-4">
              {weddingConfig.venue.nameEnglish}
            </p>

            <img
              src={weddingConfig.venue.photo}
              alt={`${weddingConfig.venue.nameEnglish} at night`}
              width={1376}
              height={768}
              loading="lazy"
              decoding="async"
              className="mb-5 w-full rounded-xl border border-[#DAB870]/40"
            />

            <div className="p-4 rounded-xl bg-[#180a05]/90 border border-[#DAB870]/40 mb-6 space-y-2">
              <div className="flex items-start gap-2 text-[#DAB870]">
                <MapPin className="w-4 h-4 text-[#DAB870] shrink-0 mt-1" />
                <div>
                  <p className="khmer-body text-xs sm:text-sm font-medium text-[#FCE09B]">
                    {weddingConfig.venue.hallKhmer}
                  </p>
                  <p className="english-subtitle text-xs text-[#DAB870]">
                    {weddingConfig.venue.hallEnglish}
                  </p>
                </div>
              </div>

              <div className="border-t border-[#DAB870]/20 pt-2 text-xs text-[#DAB870]/80 pl-6">
                <p className="khmer-body">{weddingConfig.venue.addressKhmer}</p>
                <p className="english-subtitle mt-0.5">{weddingConfig.venue.addressEnglish}</p>
              </div>
            </div>

            {/* Map Action Buttons */}
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 text-center">
              <a
                href={weddingConfig.venue.googleMapsUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="flex-1 inline-flex items-center justify-center gap-2 px-5 py-3 rounded-full bg-gradient-to-r from-[#B88A3B] via-[#DAB870] to-[#B88A3B] text-[#291713] font-serif font-bold text-xs tracking-wider uppercase shadow hover:shadow-md transition-all"
              >
                <ExternalLink className="w-4 h-4 shrink-0" />
                <span>Open Google Maps</span>
              </a>

              <a
                href={weddingConfig.venue.directDirectionsUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="flex-1 inline-flex items-center justify-center gap-2 px-5 py-3 rounded-full bg-[#381e13] border border-[#DAB870] text-[#DAB870] font-serif font-bold text-xs tracking-wider uppercase hover:bg-[#4a281a] transition-all"
              >
                <Navigation className="w-4 h-4 shrink-0 text-[#DAB870]" />
                <span>Get Directions</span>
              </a>
            </div>

          </motion.div>

        </div>

      </div>
    </section>
  );
};
