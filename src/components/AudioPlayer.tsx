import React, { useRef, useEffect } from 'react';
import { Volume2, VolumeX, Music } from 'lucide-react';
import { weddingConfig } from '../config/weddingConfig';

interface AudioPlayerProps {
  isPlaying: boolean;
  onTogglePlay: () => void;
}

export const AudioPlayer: React.FC<AudioPlayerProps> = ({ isPlaying, onTogglePlay }) => {
  const audioRef = useRef<HTMLAudioElement | null>(null);

  useEffect(() => {
    if (audioRef.current) {
      if (isPlaying) {
        audioRef.current.play().catch((err) => {
          console.warn("Audio autoplay blocked by browser policy:", err);
        });
      } else {
        audioRef.current.pause();
      }
    }
  }, [isPlaying]);

  return (
    <>
      <audio
        ref={audioRef}
        src={weddingConfig.musicUrl}
        loop
        preload="auto"
      />
      <div className="music-control">
        <button
          onClick={onTogglePlay}
          aria-label={isPlaying ? "Mute music" : "Play music"}
          className="flex min-h-11 items-center gap-2.5 px-3 sm:px-4 rounded-full bg-[#391b29]/95 text-[#FFF9EF] border border-[#DAB870]/60 shadow-lg hover:bg-[#542331] hover:border-[#DAB870] transition-colors group cursor-pointer"
        >
          {isPlaying ? (
            <>
              <div className="flex items-end gap-1 h-4 w-4">
                <span className="w-1 bg-[#DAB870] rounded-full wave-bar-1" />
                <span className="w-1 bg-[#DAB870] rounded-full wave-bar-2" />
                <span className="w-1 bg-[#DAB870] rounded-full wave-bar-3" />
              </div>
              <span className="text-xs font-serif tracking-wider text-[#DAB870] uppercase hidden sm:inline">
                Music On
              </span>
              <Volume2 className="w-4 h-4 text-[#DAB870]" />
            </>
          ) : (
            <>
              <Music className="w-4 h-4 text-[#FFF9EF]/70 group-hover:text-[#DAB870]" />
              <span className="text-xs font-serif tracking-wider text-[#FFF9EF]/80 uppercase hidden sm:inline">
                Music Off
              </span>
              <VolumeX className="w-4 h-4 text-[#FFF9EF]/60" />
            </>
          )}
        </button>
      </div>
    </>
  );
};
