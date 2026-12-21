import React, { useState } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import { AudioPlayer } from './components/AudioPlayer';
import { InvitationCover } from './components/InvitationCover';
import { WeddingPage } from './components/WeddingPage';

export const App: React.FC = () => {
  const previewContent = new URLSearchParams(window.location.search).get('preview') === 'content';
  const [isOpeningOpen, setIsOpeningOpen] = useState<boolean>(!previewContent);
  const [isPlayingMusic, setIsPlayingMusic] = useState<boolean>(false);

  const handleOpenInvitation = () => {
    setIsOpeningOpen(false);
    setIsPlayingMusic(true);

    // Reset the independently scrollable Page 2 content.
    setTimeout(() => {
      const scrollContainer = document.getElementById('page2-scroll-region');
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
      {!isOpeningOpen && (
        <AudioPlayer
          isPlaying={isPlayingMusic}
          onTogglePlay={handleToggleMusic}
        />
      )}

      {/* Opening Intro Screen Overlay */}
      <AnimatePresence>
        {isOpeningOpen && (
          <InvitationCover
            onOpenInvitation={handleOpenInvitation}
          />
        )}
      </AnimatePresence>

      <motion.div
        id="scroll-container"
        className={`invitation-scroll custom-scrollbar${isOpeningOpen ? ' invisible' : ' page2-visible'}`}
        initial={false}
        animate={isOpeningOpen
          ? { opacity: 0 }
          : { opacity: 1 }}
        transition={{
          duration: isOpeningOpen ? 0.2 : 3,
          delay: 0,
          ease: 'easeInOut',
        }}
        aria-hidden={isOpeningOpen || undefined}
      >
        <main>
          <WeddingPage />
        </main>
      </motion.div>
    </div>
  );
};

export default App;
