import React, { useState, useEffect, useRef } from 'react';
import { motion } from 'framer-motion';
import { weddingConfig } from '../config/weddingConfig';
import { SkipForward, Volume2, VolumeX } from 'lucide-react';
import { KbachBorder } from './KbachBorder';

interface VideoScreenProps {
  onVideoComplete: () => void;
}

export const VideoScreen: React.FC<VideoScreenProps> = ({ onVideoComplete }) => {
  const [duration, setDuration] = useState(0);
  const [currentTime, setCurrentTime] = useState(0);
  const [isMuted, setIsMuted] = useState<boolean>(false);
  const videoRef = useRef<HTMLVideoElement>(null);

  useEffect(() => {
    const video = videoRef.current;
    if (!video) return;

    let active = true;
    video.play().catch(() => {
      if (!active) return;
      video.muted = true;
      setIsMuted(true);
      video.play().catch((error) => console.warn('Video autoplay unavailable:', error));
    });

    return () => {
      active = false;
      video.pause();
    };
  }, []);

  const finishVideo = () => {
    videoRef.current?.pause();
    onVideoComplete();
  };

  const handleToggleMute = () => {
    if (videoRef.current) {
      videoRef.current.muted = !videoRef.current.muted;
      setIsMuted(videoRef.current.muted);
    }
  };

  const timeLeft = Math.max(0, Math.ceil(duration - currentTime));
  const progressPercentage = duration > 0 ? Math.min(100, (currentTime / duration) * 100) : 0;

  return (
    <motion.div
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      exit={{ opacity: 0 }}
      transition={{ duration: 0.6 }}
      className="video-screen"
    >
      <KbachBorder className="viewport-border" />

      {/* Full Screen Video Element */}
      <video
        ref={videoRef}
        src={weddingConfig.introVideoUrl}
        playsInline
        autoPlay
        onDurationChange={(event) => {
          const length = event.currentTarget.duration;
          if (Number.isFinite(length)) setDuration(length);
        }}
        onTimeUpdate={(event) => setCurrentTime(event.currentTarget.currentTime)}
        onEnded={finishVideo}
        onError={finishVideo}
        className="absolute inset-0 w-full h-full object-contain"
      />

      {/* Dark Gradient Overlay for Readability */}
      <div className="absolute inset-0 z-10 bg-gradient-to-b from-[#2a1320]/80 via-transparent to-[#2a1320]/90 pointer-events-none" />

      {/* Top Controls Overlay inside Golden Frame */}
      <div className="video-controls flex flex-wrap items-center justify-between gap-2">
        {/* Mute/Unmute Button */}
        <button
          onClick={handleToggleMute}
          className="flex min-h-11 items-center gap-2 px-3 rounded-full bg-[#391b29]/90 border border-[#DAB870]/60 text-[#FCE09B] text-xs font-semibold hover:bg-[#542331] transition-colors cursor-pointer shadow-lg"
        >
          {isMuted ? <VolumeX className="w-4 h-4 text-red-400" /> : <Volume2 className="w-4 h-4 text-emerald-400" />}
          <span>{isMuted ? "Sound Off" : "Sound On"}</span>
        </button>

        {/* Countdown & Skip Button */}
        <button
          onClick={finishVideo}
          className="flex min-h-11 items-center gap-2 px-3 rounded-full bg-gradient-to-r from-[#D9AA59] via-[#FCE09B] to-[#D9AA59] hover:brightness-110 text-[#1a0c07] text-xs sm:text-sm font-bold shadow-xl transition-all cursor-pointer border border-[#FFF8DC]/40"
        >
          <span>រំលង / Skip{timeLeft > 0 ? ` (${timeLeft}s)` : ''}</span>
          <SkipForward className="w-4 h-4" />
        </button>
      </div>

      {/* Bottom Banner with Title & Golden Progress Bar */}
      <div className="video-caption flex flex-col items-center text-center">
        <h2 className="khmer-moul-3d text-lg sm:text-2xl text-[#FCE09B] font-bold drop-shadow-lg mb-1">
          សិរីសួស្ដីអាពាហ៍ពិពាហ៍
        </h2>
        <p className="font-serif text-xs sm:text-sm tracking-widest text-[#DAB870] uppercase font-medium">
          {weddingConfig.groom.englishName} &amp; {weddingConfig.bride.englishName}
        </p>

        {/* Progress Bar Container */}
        <div className="w-full max-w-md bg-black/50 backdrop-blur-sm h-2 rounded-full overflow-hidden mt-4 border border-[#DAB870]/60 shadow-inner">
          <motion.div
            className="bg-gradient-to-r from-[#B88A3B] via-[#FCE09B] to-[#B88A3B] h-full rounded-full shadow-[0_0_10px_#DAB870]"
            style={{ width: `${progressPercentage}%` }}
            transition={{ ease: "linear", duration: 0.3 }}
          />
        </div>
      </div>
    </motion.div>
  );
};
