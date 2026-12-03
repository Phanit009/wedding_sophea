import { motion, useReducedMotion, type Transition } from 'framer-motion';
import { useState, type CSSProperties } from 'react';
import { Calendar, MailOpen } from 'lucide-react';
import { weddingConfig } from '../config/weddingConfig';
import { KbachBorder } from './KbachBorder';
import { KhmerOrnament } from './KhmerOrnament';
import { StarDropEffect } from './StarDropEffect';

interface OpeningScreenProps {
  onOpenInvitation: () => void;
}

const { groom, bride } = weddingConfig;
const englishNames = `${groom.englishName} & ${bride.englishName}`;
const khmerNames = `${groom.khmerRole} ${groom.khmerName} និង ${bride.khmerRole} ${bride.khmerName}`;

const nameScale = (text: string, comfortableLength: number) =>
  Math.min(1, comfortableLength / text.length);

const curtainTransition: Transition = {
  delay: 0.18,
  duration: 2.42,
  ease: [0.45, 0, 0.38, 1],
};

const coverReveal: Transition = { duration: 0.95, ease: [0.24, 0.65, 0.32, 1] };

export const OpeningScreen = ({ onOpenInvitation }: OpeningScreenProps) => {
  const prefersReducedMotion = useReducedMotion();
  const [curtainFinished, setCurtainFinished] = useState(false);
  const curtainOpening = !prefersReducedMotion && !curtainFinished;

  return (
    <motion.div
      initial={{ opacity: 1 }}
      exit={{ opacity: 0, transition: { duration: 0.8, ease: 'easeInOut' } }}
      className="opening-screen"
    >
      <StarDropEffect />
      <KbachBorder className="viewport-border" />

      <div className="opening-scroll custom-scrollbar" aria-hidden={curtainOpening || undefined}>
        <div
          className="opening-card"
          style={{
            '--opening-english-scale': nameScale(englishNames, 22),
            '--opening-khmer-scale': nameScale(khmerNames, 22),
          } as CSSProperties}
        >
          <motion.header
            className="opening-heading"
            initial={prefersReducedMotion ? false : { opacity: 0, y: 8 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ ...coverReveal, delay: 0.4 }}
          >
            <h1 className="khmer-moul-3d" lang="km">{weddingConfig.heroSubHeadingKhmer}</h1>
            <p className="english-title" lang="en">{weddingConfig.heroSubHeadingEnglish}</p>
            <KhmerOrnament type="line-accent" />
          </motion.header>

          <motion.div
            className="opening-details"
            initial={prefersReducedMotion ? false : { opacity: 0, y: 14 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ ...coverReveal, delay: 0.65 }}
          >
            <div className="opening-names">
              <KbachBorder />
              <p className="opening-english-names" lang="en">
                {groom.englishName}{' '}
                <span className="opening-ampersand">&amp;</span>{' '}
                {bride.englishName}
              </p>
              <p className="khmer-moul-3d" lang="km">
                {khmerNames}
              </p>
            </div>

            <div className="opening-date">
              <Calendar aria-hidden="true" className="size-4 shrink-0" />
              <time dateTime={weddingConfig.weddingDateISO} lang="en">{weddingConfig.formattedDateEnglish}</time>
            </div>

            <button
              type="button"
              className="opening-button"
              disabled={curtainOpening}
              onClick={onOpenInvitation}
            >
              <MailOpen aria-hidden="true" className="size-5 shrink-0" />
              <span>បើកលិខិតអញ្ជើញ <span aria-hidden="true">·</span> <span lang="en">Open Card</span></span>
            </button>
          </motion.div>
        </div>
      </div>
      {curtainOpening && (
        <div className="opening-curtain" aria-hidden="true">
          <motion.div
            className="opening-curtain-panel opening-curtain-left"
            initial={{ x: '0%', scaleX: 1 }}
            animate={{ x: '-77%', scaleX: 0.75 }}
            transition={curtainTransition}
          />
          <motion.div
            className="opening-curtain-panel opening-curtain-right"
            initial={{ x: '0%', scaleX: 1 }}
            animate={{ x: '77%', scaleX: 0.75 }}
            transition={curtainTransition}
            onAnimationComplete={() => setCurtainFinished(true)}
          />
          <motion.div
            className="opening-curtain-valance"
            initial={{ opacity: 1, y: 0 }}
            animate={{ opacity: 0, y: '-45%' }}
            transition={{ ...coverReveal, delay: 1.35 }}
          />
        </div>
      )}
    </motion.div>
  );
};
