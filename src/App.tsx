import React, { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { getGuestName } from './utils/guestParams';
import { AudioPlayer } from './components/AudioPlayer';
import { OpeningScreen } from './components/OpeningScreen';
import { VideoScreen } from './components/VideoScreen';
import { HeroSection } from './components/HeroSection';
import { InvitationSection } from './components/InvitationSection';
import { Gallery } from './components/Gallery';
import { CoupleSection } from './components/CoupleSection';
import { Countdown } from './components/Countdown';
import { WeddingProgram } from './components/WeddingProgram';
import { Location } from './components/Location';
import { Gift } from './components/Gift';
import { Footer } from './components/Footer';
import { StarDropEffect } from './components/StarDropEffect';
import { KbachBorder } from './components/KbachBorder';

export const App: React.FC = () => {
  const [guestName, setGuestName] = useState<string>("Our Dear Friend");
  const [isOpeningOpen, setIsOpeningOpen] = useState<boolean>(true);
  const [isVideoPlaying, setIsVideoPlaying] = useState<boolean>(false);
  const [isPlayingMusic, setIsPlayingMusic] = useState<boolean>(false);

  useEffect(() => {
    const name = getGuestName();
    setGuestName(name);
  }, []);

  const handleOpenInvitation = () => {
    setIsOpeningOpen(false);
    setIsVideoPlaying(true);
  };

  const handleVideoComplete = () => {
    setIsVideoPlaying(false);
    setIsPlayingMusic(true);
    
    // Smooth scroll inside inner scroll container
    setTimeout(() => {
      const scrollContainer = document.getElementById('scroll-container');
      if (scrollContainer) {
        scrollContainer.scrollTo({ top: 0, behavior: 'smooth' });
      }
    }, 300);
  };

  const handleToggleMusic = () => {
    setIsPlayingMusic((prev) => !prev);
  };

  return (
    <div className="wedding-site selection:bg-[#B88A3B] selection:text-white">
      <div className="invitation-backdrop" aria-hidden="true">
        <motion.img
          src="/assets/angkor_sunset.png"
          alt=""
          initial={{ scale: 1 }}
          animate={{ scale: [1, 1.05, 1] }}
          transition={{ duration: 20, repeat: Infinity, ease: "easeInOut" }}
          className="absolute inset-0 w-full h-full object-cover object-center"
        />
        <StarDropEffect />
      </div>
      <KbachBorder className="viewport-border" />
      {!isOpeningOpen && !isVideoPlaying && (
        <AudioPlayer
          isPlaying={isPlayingMusic}
          onTogglePlay={handleToggleMusic}
        />
      )}

      {/* Opening Intro Screen Overlay */}
      <AnimatePresence>
        {isOpeningOpen && (
          <OpeningScreen
            onOpenInvitation={handleOpenInvitation}
          />
        )}
      </AnimatePresence>

      {/* Video Intro Transition */}
      <AnimatePresence>
        {isVideoPlaying && (
          <VideoScreen
            onVideoComplete={handleVideoComplete}
          />
        )}
      </AnimatePresence>

      <div
        id="scroll-container"
        className={`invitation-scroll custom-scrollbar${isOpeningOpen || isVideoPlaying ? ' invisible' : ''}`}
      >
        <main>
          <HeroSection guestName={guestName} />
          <CoupleSection />
          <InvitationSection guestName={guestName} />
          <Gallery />
          <Countdown />
          <WeddingProgram />
          <Location />
          <Gift />
          <Footer guestName={guestName} />
        </main>
      </div>
    </div>
  );
};

export default App;
