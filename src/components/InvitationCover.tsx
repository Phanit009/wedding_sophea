import { useState } from 'react';
import { motion, useReducedMotion, type Transition } from 'framer-motion';
import { CalendarDays, MailOpen } from 'lucide-react';
import { weddingConfig } from '../config/weddingConfig';
import { weddingAssets } from '../config/weddingAssets';

interface InvitationCoverProps {
  onOpenInvitation: () => void;
}

const curtainTransition: Transition = {
  delay: 0.28,
  duration: 3.2,
  ease: [0.42, 0, 0.2, 1],
};

export const InvitationCover = ({ onOpenInvitation }: InvitationCoverProps) => {
  const prefersReducedMotion = useReducedMotion();
  const [curtainFinished, setCurtainFinished] = useState(false);
  const curtainOpening = !prefersReducedMotion && !curtainFinished;
  const coverRevealed = prefersReducedMotion || curtainFinished;

  return (
    <motion.div
      className="opening-screen"
      exit={{
        opacity: 0,
        scale: 1.035,
        filter: 'blur(7px)',
        transition: { duration: 0.9, ease: [0.22, 1, 0.36, 1] },
      }}
      transition={{ duration: 0.75 }}
    >
      <div className="opening-scroll custom-scrollbar" aria-hidden={curtainOpening || undefined}>
        <motion.article
          className="invitation-cover"
          initial={prefersReducedMotion ? false : { opacity: 0, scale: 0.86, y: 28 }}
          animate={coverRevealed
            ? { opacity: 1, scale: 1, y: 0 }
            : { opacity: 0, scale: 0.86, y: 28 }}
          transition={{ duration: 1.05, ease: [0.22, 1, 0.36, 1] }}
        >
          <img className="cover-template-art" src={weddingAssets.page1.coverArtwork} alt="" />
          <div className="cover-atmosphere" aria-hidden="true">
            {Array.from({ length: 12 }, (_, index) => (
              <i key={index} className={`cover-petal cover-petal-${index + 1}`} />
            ))}
            <i className="cover-sparkle cover-sparkle-1" />
            <i className="cover-sparkle cover-sparkle-2" />
            <i className="cover-sparkle cover-sparkle-3" />
          </div>
          <img className="cover-flower cover-flower-tl" src={weddingAssets.shared.floralCorner} alt="" />
          <img className="cover-flower cover-flower-tr" src={weddingAssets.shared.floralCorner} alt="" />
          <img className="cover-flower cover-flower-bl" src={weddingAssets.shared.floralCorner} alt="" />
          <img className="cover-flower cover-flower-br" src={weddingAssets.shared.floralCorner} alt="" />
          <div className="cover-side-pattern" aria-hidden="true" />
          <div className="cover-arch"><img src={weddingAssets.shared.arch} alt="" /></div>
          <img className="cover-crown" src={weddingAssets.shared.topOrnament} alt="" />

          <header className="cover-heading">
            <h1 lang="km">{weddingConfig.heroSubHeadingKhmer}</h1>
            <img className="gold-divider" src={weddingAssets.shared.divider} alt="" />
          </header>

          <div className="cover-angkor" aria-hidden="true"><img src={weddingAssets.shared.angkorWat} alt="" /></div>
          <div className="cover-centerpiece">
            <img className="cover-lotus" src={weddingAssets.shared.lotusCluster} alt="" />
            <img className="cover-rings" src={weddingAssets.shared.rings} alt="ក្បាច់ខ្មែរពណ៌មាស" />
          </div>

          <div className="cover-name-plaque">
            <img className="cover-name-frame" src={weddingAssets.shared.nameFrame} alt="" />
            <img
              className="cover-name-artwork"
              src={weddingAssets.page1.namesArtwork}
              alt={`${weddingConfig.groom.khmerName} & ${weddingConfig.bride.khmerName}`}
            />
          </div>

          <div className="cover-date-badge">
            <CalendarDays aria-hidden="true" />
            <span lang="km">{weddingConfig.formattedDateKhmer}</span>
          </div>

          <button className="opening-button" type="button" disabled={curtainOpening} onClick={onOpenInvitation}>
            <MailOpen aria-hidden="true" />
            <span lang="km">បើកសំបុត្រ</span>
          </button>
          <p className="cover-hint" lang="en">OPEN OUR WEDDING INVITATION</p>
          <img className="cover-bottom-ornament" src={weddingAssets.shared.topOrnament} alt="" />
        </motion.article>
      </div>

      {curtainOpening && (
        <div className="opening-curtain" aria-hidden="true">
          <motion.div className="opening-curtain-panel opening-curtain-left" animate={{ x: '-78%', scaleX: 0.76 }} transition={curtainTransition} />
          <motion.div
            className="opening-curtain-panel opening-curtain-right"
            animate={{ x: '78%', scaleX: 0.76 }}
            transition={curtainTransition}
            onAnimationComplete={() => setCurtainFinished(true)}
          />
          <div className="opening-curtain-valance" />
        </div>
      )}
    </motion.div>
  );
};
