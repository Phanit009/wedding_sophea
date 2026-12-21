import { useEffect, useRef } from 'react';
import { createPortal } from 'react-dom';
import { X, ChevronLeft, ChevronRight } from 'lucide-react';
import { GalleryPhoto } from '../config/weddingConfig';

interface LightboxModalProps {
  photo: GalleryPhoto;
  photos: GalleryPhoto[];
  onClose: () => void;
  onSelectPhoto: (photo: GalleryPhoto) => void;
}

export const LightboxModal = ({
  photo,
  photos,
  onClose,
  onSelectPhoto,
}: LightboxModalProps) => {
  const dialogRef = useRef<HTMLDialogElement>(null);
  const touchStartX = useRef<number | null>(null);

  useEffect(() => {
    const dialog = dialogRef.current;
    dialog?.showModal();
    return () => dialog?.close();
  }, []);

  const navigate = (offset: number) => {
    const index = photos.findIndex(({ id }) => id === photo.id);
    onSelectPhoto(photos[(index + offset + photos.length) % photos.length]);
  };

  const closeViewer = () => {
    dialogRef.current?.close();
    onClose();
  };

  return createPortal(
    <dialog
      ref={dialogRef}
      aria-label="Wedding photo album"
      lang="en"
      onCancel={(event) => {
        event.preventDefault();
        closeViewer();
      }}
      onClick={(event) => {
        if (event.target === event.currentTarget) closeViewer();
      }}
      onKeyDown={(event) => {
        if (event.key === 'ArrowLeft') navigate(-1);
        if (event.key === 'ArrowRight') navigate(1);
      }}
      onTouchStart={(event) => { touchStartX.current = event.touches[0]?.clientX ?? null; }}
      onTouchEnd={(event) => {
        if (touchStartX.current === null) return;
        const distance = (event.changedTouches[0]?.clientX ?? touchStartX.current) - touchStartX.current;
        if (Math.abs(distance) > 45) navigate(distance > 0 ? -1 : 1);
        touchStartX.current = null;
      }}
      className="gallery-lightbox open:flex items-center backdrop-blur-md"
    >
      <button
        type="button"
        autoFocus
        onClick={closeViewer}
        aria-label="Close photo viewer"
        className="lightbox-close absolute z-10 p-2.5 rounded-full bg-[#542331]/90 text-white hover:bg-[#70323d] transition-colors cursor-pointer"
      >
        <X className="w-6 h-6" />
      </button>

      <figure className="min-w-0 max-w-4xl flex flex-col items-center text-center">
        <img
          key={photo.id}
          src={photo.url}
          alt={photo.title}
          className="lightbox-photo max-w-full object-contain rounded-xl shadow-2xl border border-white/20"
        />

        <figcaption aria-live="polite" className="mt-3 text-[#FFF9EF]">
          <p className="font-serif text-lg md:text-xl font-bold text-[#DAB870]">{photo.title}</p>
          <p className="text-sm text-[#FFF9EF]/80 mt-1">{photo.caption}</p>
        </figcaption>
      </figure>

      <div className="lightbox-navigation">
        <button
          type="button"
          onClick={() => navigate(-1)}
          aria-label="Previous photo"
          className="p-2.5 rounded-full bg-[#542331]/90 text-white hover:bg-[#70323d] transition-colors cursor-pointer"
        >
          <ChevronLeft className="w-6 h-6" />
        </button>
        <button
          type="button"
          onClick={() => navigate(1)}
          aria-label="Next photo"
          className="p-2.5 rounded-full bg-[#542331]/90 text-white hover:bg-[#70323d] transition-colors cursor-pointer"
        >
          <ChevronRight className="w-6 h-6" />
        </button>
      </div>
    </dialog>,
    document.body
  );
};
