import { motion } from 'framer-motion';
import { CalendarDays, MapPin, MessageCircle, Phone, Send } from 'lucide-react';
import { weddingConfig } from '../config/weddingConfig';
import { weddingAssets } from '../config/weddingAssets';
import { SectionTitle } from './SectionTitle';
import { Countdown } from './Countdown';
import { WeddingProgram } from './WeddingProgram';
import { Gallery } from './Gallery';
import { Gift } from './Gift';

const reveal = {
  initial: { opacity: 0, y: 36, scale: .96 },
  whileInView: { opacity: 1, y: 0, scale: 1 },
  viewport: { once: true, margin: '-70px' },
  transition: { duration: .8, ease: [0.22, 1, 0.36, 1] },
};

const FlowerCorners = () => (
  <div className="section-flowers" aria-hidden="true">
    <img src={weddingAssets.shared.floralCorner} alt="" />
    <img src={weddingAssets.shared.floralCorner} alt="" />
  </div>
);

export const WeddingPage = () => {
  const mapEmbedUrl = `https://www.google.com/maps?q=${encodeURIComponent(weddingConfig.page2.venueMapQuery)}&z=16&output=embed`;

  return (
    <div className="wedding-page page2-invitation-shell">
      <div className="page2-artboard">
      <img
        className="page2-frame-art"
        src={weddingAssets.page2.invitationFrame}
        alt=""
        aria-hidden="true"
      />

      <div className="page2-atmosphere" aria-hidden="true">
        {Array.from({ length: 12 }, (_, index) => (
          <i key={index} className={`cover-petal cover-petal-${index + 1}`} />
        ))}
      </div>

      <div
        id="page2-scroll-region"
        className="page2-scroll-region"
        role="region"
        aria-label="Wedding invitation details"
        tabIndex={0}
      >
      <section id="invitation" className="paper-section invitation-intro">

        <motion.div className="formal-invitation" {...reveal}>
          <p className="invitation-kicker" lang="km">យើងខ្ញុំមានកិត្តិយស សូមគោរពអញ្ជើញ</p>
          <p lang="km">{weddingConfig.page2.invitationMessageKhmer}</p>
          <div className="invitation-names">
            <div><small lang="km">កូនប្រុសនាម</small><strong lang="km">{weddingConfig.page2.groomKhmerName}</strong><span>{weddingConfig.page2.groomEnglishName}</span></div>
            <b aria-hidden="true">&amp;</b>
            <div><small lang="km">កូនស្រីនាម</small><strong lang="km">{weddingConfig.page2.brideKhmerName}</strong><span>{weddingConfig.page2.brideEnglishName}</span></div>
          </div>
          <p className="invitation-date" lang="km">{weddingConfig.page2.lunarDateKhmer}</p>
          <p className="invitation-date" lang="km">
            {weddingConfig.page2.ceremonyDateKhmer} · {weddingConfig.page2.ceremonyTimeKhmer}
          </p>
        </motion.div>
      </section>

      <section id="couple" className="paper-section couple-section">
        <div className="profile-grid">
          {[
            { person: weddingConfig.groom, khmerName: weddingConfig.page2.groomKhmerName, englishName: weddingConfig.page2.groomEnglishName, englishRole: 'GROOM' },
            { person: weddingConfig.bride, khmerName: weddingConfig.page2.brideKhmerName, englishName: weddingConfig.page2.brideEnglishName, englishRole: 'BRIDE' },
          ].map(({ person, khmerName, englishName, englishRole }, index) => (
            <motion.article className="profile-card" key={englishRole} {...reveal} transition={{ duration: 0.7, delay: index * 0.12 }}>
              <div className="portrait-frame">
                <img src={person.photo} alt={`${englishRole} ${person.englishName}`} />
              </div>
              <p className="profile-role" lang="km">{person.khmerRole}</p>
              <h3 lang="km">{khmerName}</h3>
              <p className="profile-english">{englishName}</p>
            </motion.article>
          ))}
        </div>
      </section>

      <div className="paper-section embedded-section"><Gallery /></div>
      <div className="paper-section embedded-section"><Countdown /></div>
      <div className="paper-section embedded-section"><WeddingProgram /></div>

      <section id="location" className="paper-section location-section">
        <SectionTitle khmer="ទីតាំងប្រារព្ធពិធី" english="WEDDING VENUE" />
        <motion.div className="venue-card" {...reveal}>
          <iframe
            className="venue-map-hero"
            title="Wedding venue on Google Maps"
            src={mapEmbedUrl}
            loading="lazy"
            referrerPolicy="no-referrer-when-downgrade"
            allowFullScreen
          />
          <div className="venue-copy">
            <MapPin aria-hidden="true" />
            <h3 lang="km">{weddingConfig.page2.venueNameKhmer}</h3>
            <p>{weddingConfig.page2.venueNameEnglish}</p>
            <p lang="km">{weddingConfig.page2.venueAddressKhmer}</p>
            <p className="venue-date"><CalendarDays aria-hidden="true" /> {weddingConfig.page2.ceremonyDateKhmer} · {weddingConfig.page2.ceremonyTimeKhmer}</p>
            <a
              className="venue-map-link"
              href={weddingConfig.page2.venueGoogleMapsUrl}
              target="_blank"
              rel="noreferrer"
            >
              <MapPin aria-hidden="true" />
              <span lang="km">បើកទីតាំងក្នុង Google Maps</span>
            </a>
          </div>
        </motion.div>
      </section>

      <div className="paper-section embedded-section"><Gift /></div>

      <footer id="gratitude" className="paper-section gratitude-section">
        <FlowerCorners />
        <SectionTitle khmer="សេចក្ដីថ្លែងអំណរគុណ" english="WITH HEARTFELT GRATITUDE" />
        <motion.div className="gratitude-copy" {...reveal}>
          <p lang="km">
            យើងខ្ញុំទាំងពីរ សូមថ្លែងអំណរគុណយ៉ាងជ្រាលជ្រៅចំពោះ ឯកឧត្តម លោកជំទាវ លោក លោកស្រី
            និងបងប្អូនញាតិមិត្តទាំងអស់ ដែលបានចំណាយពេលវេលាដ៏មានតម្លៃ អញ្ជើញចូលរួមអបអរសាទរ
            និងប្រសិទ្ធពរជ័យ ក្នុងពិធីមង្គលអាពាហ៍ពិពាហ៍របស់យើងខ្ញុំ។
          </p>
          <p lang="km">សូមគោរពជូនពរឱ្យលោកអ្នកទាំងអស់ ជួបប្រទះតែសេចក្ដីសុខ សុភមង្គល និងជោគជ័យគ្រប់ភារកិច្ច។</p>
          <p lang="km">ដោយក្ដីគោរព និងអំណរគុណពីយើងខ្ញុំទាំងពីរ។</p>
          <p className="gratitude-names" lang="km">{weddingConfig.page2.groomKhmerName} &amp; {weddingConfig.page2.brideKhmerName}</p>
        </motion.div>
        <motion.nav
          className="gratitude-contact-links"
          aria-label="Contact the groom"
          initial={{ opacity: 0, y: 24, scale: .9 }}
          whileInView={{ opacity: 1, y: 0, scale: 1 }}
          viewport={{ once: true, margin: '-35px' }}
          transition={{ duration: .75, ease: [0.22, 1, 0.36, 1] }}
        >
          <a
            className="contact-telegram"
            href={weddingConfig.page2.contacts.telegramUrl}
            target="_blank"
            rel="noreferrer"
            aria-label="Contact via Telegram"
            title="Telegram"
          >
            <Send aria-hidden="true" />
          </a>
          <a
            className="contact-phone"
            href={weddingConfig.page2.contacts.phoneHref}
            aria-label={`Call ${weddingConfig.page2.contacts.phoneDisplay}`}
            title={weddingConfig.page2.contacts.phoneDisplay}
          >
            <Phone aria-hidden="true" />
          </a>
          <a
            className="contact-messenger"
            href={weddingConfig.page2.contacts.messengerUrl}
            target="_blank"
            rel="noreferrer"
            aria-label="Contact via Messenger"
            title="Messenger"
          >
            <MessageCircle aria-hidden="true" />
          </a>
        </motion.nav>
      </footer>
      </div>
      </div>
    </div>
  );
};
