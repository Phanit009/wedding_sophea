import { motion } from 'framer-motion';

interface SectionTitleProps {
  khmer: string;
  english?: string;
}

export const SectionTitle = ({ khmer, english }: SectionTitleProps) => (
  <motion.header
    className="section-heading"
    initial={{ opacity: 0, y: 26, scale: .96 }}
    whileInView={{ opacity: 1, y: 0, scale: 1 }}
    viewport={{ once: true, margin: '-45px' }}
    transition={{ duration: .75, ease: [0.22, 1, 0.36, 1] }}
  >
    <h2 lang="km">{khmer}</h2>
    {english && <p lang="en">{english}</p>}
  </motion.header>
);
