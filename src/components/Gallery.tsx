import React, { useState } from 'react';
import { KhmerOrnament } from './KhmerOrnament';
import { weddingConfig, GalleryPhoto } from '../config/weddingConfig';
import { LightboxModal } from './LightboxModal';
import { Maximize2 } from 'lucide-react';

export const Gallery: React.FC = () => {
  const [selectedPhoto, setSelectedPhoto] = useState<GalleryPhoto | null>(null);

  return (
    <section id="gallery" aria-labelledby="gallery-title" className="relative">
      <div className="container">
        
        {/* Section Title */}
        <div className="text-center max-w-2xl mx-auto mb-10">
          <h2 id="gallery-title" className="khmer-moul-3d text-xl sm:text-3xl md:text-4xl mb-1" lang="km">
            អាល់ប៊ុមរូបថតមង្គលការ
          </h2>
          <p className="english-title text-sm tracking-[0.2em] text-[#FCE09B] font-semibold drop-shadow" lang="en">
            Photo Album
          </p>
          <KhmerOrnament type="divider" className="mt-3" />
        </div>

        <div className="grid max-w-5xl mx-auto grid-cols-2 md:grid-cols-3 gap-2.5 sm:gap-4">
          {weddingConfig.gallery.map((photo) => (
            <button
              type="button"
              key={photo.id}
              aria-haspopup="dialog"
              aria-label={`View ${photo.title}`}
              lang="en"
              onClick={() => setSelectedPhoto(photo)}
              className="group relative cursor-pointer overflow-hidden rounded-xl bg-[#391b29] shadow-sm border border-[#DAB870]/50 aspect-[4/5] w-full text-left focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#FCE09B]"
            >
              <img
                src={photo.url}
                alt=""
                className="w-full h-full object-cover motion-safe:group-hover:scale-105 motion-safe:transition-transform duration-500 ease-out"
                loading="lazy"
                decoding="async"
              />
              
              {/* Subtle Overlay on Hover */}
              <div aria-hidden="true" className="absolute inset-0 bg-gradient-to-t from-[#2a1320]/90 via-transparent to-transparent pointer-fine:opacity-0 group-hover:opacity-100 group-focus-visible:opacity-100 transition-opacity duration-300 flex flex-col justify-end p-2 sm:p-3 text-white">
                <span className="font-serif text-xs sm:text-sm font-bold text-[#DAB870]">
                  {photo.title}
                </span>
                <div className="absolute top-2.5 right-2.5 p-1.5 rounded-full bg-white/20 backdrop-blur-md text-white">
                  <Maximize2 className="w-3.5 h-3.5" />
                </div>
              </div>
            </button>
          ))}
        </div>

      </div>

      {selectedPhoto && (
        <LightboxModal
          photo={selectedPhoto}
          photos={weddingConfig.gallery}
          onClose={() => setSelectedPhoto(null)}
          onSelectPhoto={setSelectedPhoto}
        />
      )}
    </section>
  );
};
