import { weddingAssets } from './weddingAssets';

export interface LoveStoryItem {
  id: string;
  year: string;
  titleKhmer: string;
  titleEnglish: string;
  descriptionKhmer: string;
  descriptionEnglish: string;
  image: string;
}

export interface ProgramItem {
  timeKhmer: string;
  timeEnglish: string;
  timeEnglishSub?: string;
  titleKhmer: string;
  titleEnglish: string;
  locationKhmer: string;
  locationEnglish: string;
  dateKhmer: string;
  emoji: string;
  descriptionKhmer?: string;
}

export interface GalleryPhoto {
  id: number;
  url: string;
  title: string;
  caption: string;
  thumbnailPosition?: string;
}

const weddingDateISO = "2027-01-16T07:00:00+07:00";
const weddingDate = new Date(weddingDateISO);
const weddingTimeZone = "Asia/Phnom_Penh";
const toKhmerDigits = (value: number) => String(value).replace(/\d/g, (digit) => '០១២៣៤៥៦៧៨៩'[Number(digit)]);
const khmerWeekdays = ['អាទិត្យ', 'ចន្ទ', 'អង្គារ', 'ពុធ', 'ព្រហស្បតិ៍', 'សុក្រ', 'សៅរ៍'];
const khmerMonths = ['មករា', 'កុម្ភៈ', 'មីនា', 'មេសា', 'ឧសភា', 'មិថុនា', 'កក្កដា', 'សីហា', 'កញ្ញា', 'តុលា', 'វិច្ឆិកា', 'ធ្នូ'];
const khmerWeekday = khmerWeekdays[weddingDate.getUTCDay()];
const khmerDay = toKhmerDigits(weddingDate.getUTCDate());
const khmerMonth = khmerMonths[weddingDate.getUTCMonth()];
const khmerYear = toKhmerDigits(weddingDate.getUTCFullYear());
const formattedDateKhmer = `ថ្ងៃ${khmerWeekday} ទី${khmerDay} ខែ${khmerMonth} ឆ្នាំ${khmerYear}`;
const page2VenueAddressKhmer = "ភូមិភូមិពោធិ៍ ឃុំស្វាយពោធិ៍ ស្រុកស្រីសន្ធរ ខេត្តកំពង់ចាម";

export const weddingConfig = {
  groom: {
    khmerRole: "កូនប្រុស",
    khmerName: "សុភា",
    englishName: "SOPHEA",
    photo: weddingAssets.profiles.groom,
  },
  bride: {
    khmerRole: "កូនស្រី",
    khmerName: "ស្រីនាត",
    englishName: "SREYNEATH",
    photo: weddingAssets.profiles.bride,
  },
  weddingDateISO,
  formattedDateKhmer,
  formattedDateEnglish: new Intl.DateTimeFormat("en-GB", { timeZone: weddingTimeZone, dateStyle: "full" }).format(weddingDate),
  shortDateKhmer: `${khmerDay} ${khmerMonth} ${khmerYear}`,
  shortDateEnglish: new Intl.DateTimeFormat("en-GB", { timeZone: weddingTimeZone, dateStyle: "long" }).format(weddingDate),

  page2: {
    groomKhmerName: "ឌុំ សុភា",
    groomEnglishName: "DUM SOPHEA",
    brideKhmerName: "ធី នាថ",
    brideEnglishName: "THY NATH",
    invitationMessageKhmer: "យើងខ្ញុំមានកិត្តិយស និងសេចក្តីរំភើបរីករាយឥតឧបមា សូមគោរពអញ្ជើញ ឯកឧត្តម លោកជំទាវ លោក លោកស្រី និងបងប្អូនញាតិមិត្តទាំងអស់ចូលរួមជាអធិបតី និងជាសាក្សីដ៏ខ្ពង់ខ្ពស់ ក្នុងពិធីសិរីមង្គលអាពាហ៍ពិពាហ៍របស់យើងខ្ញុំ",
    ceremonyDateISO: "2027-01-17T17:30:00+07:00",
    ceremonyDateKhmer: "ថ្ងៃអាទិត្យ ទី១៧ ខែមករា ឆ្នាំ២០២៧",
    shortDateKhmer: "១៧ មករា ២០២៧",
    shortDateEnglish: "17 January 2027",
    lunarDateKhmer: "ថ្ងៃ១០កើត ខែបុស្ស ឆ្នាំមមី អដ្ឋស័ក ព.ស.២៥៧០",
    ceremonyTimeKhmer: "វេលាម៉ោង ៥:៣០ ល្ងាច",
    venueNameKhmer: "គេហដ្ឋានខាងស្រី",
    venueNameEnglish: "Bride's Family Residence",
    venueAddressKhmer: page2VenueAddressKhmer,
    venueMapQuery: "11.795691,105.082329",
    venueGoogleMapsUrl: "https://www.google.com/maps/search/?api=1&query=11.795691%2C105.082329",
    contacts: {
      telegramUrl: "https://t.me/SOPHEADUM",
      messengerUrl: "https://m.me/DumSopheaCambodia",
      phoneDisplay: "+855 12 357 460",
      phoneHref: "tel:+85512357460",
    },
    program: [
      {
        timeKhmer: "រសៀល",
        timeEnglish: "Afternoon",
        titleKhmer: "ពិធីសូត្រមន្ត",
        titleEnglish: "Buddhist Blessing Ceremony",
        locationKhmer: "គេហដ្ឋានខាងស្រី",
        locationEnglish: "Bride's Family Residence",
        dateKhmer: "ថ្ងៃសៅរ៍ ទី១៦ ខែមករា ឆ្នាំ២០២៧",
        emoji: "🙏",
        descriptionKhmer: "សូត្រមន្តនៅរសៀលថ្ងៃសៅរ៍ ទី១៦ ខែមករា ឆ្នាំ២០២៧។",
      },
      {
        timeKhmer: "៧:៣០ នាទីព្រឹក",
        timeEnglish: "07:30 AM",
        titleKhmer: "ជួបជុំបងប្អូនហែជំនូន",
        titleEnglish: "Family Gathering & Gift Procession",
        locationKhmer: "គេហដ្ឋានខាងស្រី",
        locationEnglish: "Bride's Family Residence",
        dateKhmer: "ថ្ងៃអាទិត្យ ទី១៧ ខែមករា ឆ្នាំ២០២៧",
        emoji: "🎁",
      },
      {
        timeKhmer: "៨:០០ នាទីព្រឹក",
        timeEnglish: "08:00 AM",
        titleKhmer: "ពិសាអាហារពេលព្រឹក",
        titleEnglish: "Breakfast",
        locationKhmer: "គេហដ្ឋានខាងស្រី",
        locationEnglish: "Bride's Family Residence",
        dateKhmer: "ថ្ងៃអាទិត្យ ទី១៧ ខែមករា ឆ្នាំ២០២៧",
        emoji: "🍽️",
      },
      {
        timeKhmer: "៩:០០ នាទីព្រឹក",
        timeEnglish: "09:00 AM",
        titleKhmer: "ពិធីពាក់ជញ្ជៀន",
        titleEnglish: "Ring Ceremony",
        locationKhmer: "គេហដ្ឋានខាងស្រី",
        locationEnglish: "Bride's Family Residence",
        dateKhmer: "ថ្ងៃអាទិត្យ ទី១៧ ខែមករា ឆ្នាំ២០២៧",
        emoji: "💍",
      },
      {
        timeKhmer: "១០:០០ នាទីព្រឹក",
        timeEnglish: "10:00 AM",
        titleKhmer: "ពិធីសែនព្រេន និងពិធីកាត់សក់",
        titleEnglish: "Blessing & Hair-Cutting Ceremony",
        locationKhmer: "គេហដ្ឋានខាងស្រី",
        locationEnglish: "Bride's Family Residence",
        dateKhmer: "ថ្ងៃអាទិត្យ ទី១៧ ខែមករា ឆ្នាំ២០២៧",
        emoji: "🙏",
      },
      {
        timeKhmer: "១០:៣០ នាទីព្រឹក",
        timeEnglish: "10:30 AM",
        titleKhmer: "ពិធីសំពះផ្ទឹមចងដៃ",
        titleEnglish: "Wrist-Tying Ceremony",
        locationKhmer: "គេហដ្ឋានខាងស្រី",
        locationEnglish: "Bride's Family Residence",
        dateKhmer: "ថ្ងៃអាទិត្យ ទី១៧ ខែមករា ឆ្នាំ២០២៧",
        emoji: "🤲",
      },
      {
        timeKhmer: "៥:៣០ ល្ងាច",
        timeEnglish: "05:30 PM",
        titleKhmer: "ពិសាភោជនាហារ និងរាំលេងកម្សាន្ត",
        titleEnglish: "Dinner & Dance Celebration",
        locationKhmer: "គេហដ្ឋានខាងស្រី",
        locationEnglish: "Bride's Family Residence",
        dateKhmer: "ថ្ងៃអាទិត្យ ទី១៧ ខែមករា ឆ្នាំ២០២៧",
        emoji: "🎉",
        descriptionKhmer: "ថ្ងៃ១០កើត ខែបុស្ស ឆ្នាំមមី អដ្ឋស័ក ព.ស.២៥៧០។",
      },
    ] as ProgramItem[],
  },

  heroSubHeadingKhmer: "សិរីសួស្ដីអាពាហ៍ពិពាហ៍",
  heroSubHeadingEnglish: "THE WEDDING CELEBRATION",

  invitationMessageKhmer: "យើងខ្ញុំមានកិត្តិយស និងសេចក្តីរំភើបរីករាយឥតឧបមា សូមគោរពអញ្ជើញ",
  invitationMessageEnglish: "We cordially invite you to share in our joy and celebrate the beginning of our new journey together.",

  venue: {
    nameKhmer: "សណ្ឋាគារ សុខា ភ្នំពេញ",
    nameEnglish: "Sokha Phnom Penh Hotel",
    hallKhmer: "សាលពិធីអាពាហ៍ពិពាហ៍ Grand Ballroom (ជាន់ទី ២)",
    hallEnglish: "Grand Ballroom, 2nd Floor",
    addressKhmer: "ផ្លូវលេខ ១៩២ សង្កាត់ជ្រោយចង្វារ រាជធានីភ្នំពេញ កម្ពុជា",
    addressEnglish: "Street Keo Chenda, Sangkat Chroy Changvar, Phnom Penh, Cambodia",
    googleMapsUrl: "https://maps.google.com/?q=Sokha+Phnom+Penh+Hotel",
    directDirectionsUrl: "https://www.google.com/maps/dir//Sokha+Phnom+Penh+Hotel",
    photo: weddingAssets.page2.venuePhoto,
  },

  program: [
    {
      timeKhmer: "០៧:០០ ព្រឹក",
      timeEnglish: "07:00 AM",
      titleKhmer: "ពិធីជួបជុំភ្ញៀវកិត្តិយស & ហែជំនូន",
      titleEnglish: "Guest Welcome & Traditional Procession",
      locationKhmer: "សាលពិធី Grand Ballroom",
      locationEnglish: "Grand Ballroom Hall A",
      dateKhmer: formattedDateKhmer,
      emoji: "🎁"
      ,descriptionKhmer: "ជួបជុំភ្ញៀវកិត្តិយស និងចាប់ផ្តើមក្បួនហែជំនូនតាមប្រពៃណីខ្មែរ។"
    },
    {
      timeKhmer: "០៨:០០ ព្រឹក",
      timeEnglish: "08:00 AM",
      titleKhmer: "ពិធីសែនព្រេន & ពិធីកាត់សក់",
      titleEnglish: "Hair Cutting & Blessing Ceremony",
      locationKhmer: "សាលពិធី Grand Ballroom",
      locationEnglish: "Grand Ballroom Hall A",
      dateKhmer: formattedDateKhmer,
      emoji: "🙏"
      ,descriptionKhmer: "ពិធីសែនព្រេនសុំសេចក្តីសុខ និងពិធីកាត់សក់បង្កក់សិរី។"
    },
    {
      timeKhmer: "១០:០០ ព្រឹក",
      timeEnglish: "10:00 AM",
      titleKhmer: "ពិធីបង្វិលពពិល & ផ្ទឹមចងដៃ",
      timeEnglishSub: "Water Blessing & Wrist Tying",
      locationKhmer: "សាលពិធី Grand Ballroom",
      locationEnglish: "Grand Ballroom Hall A",
      dateKhmer: formattedDateKhmer,
      emoji: "💍"
      ,descriptionKhmer: "ពិធីបង្វិលពពិល ផ្ទឹម និងចងដៃជូនពរដល់គូស្វាមីភរិយា។"
    },
    {
      timeKhmer: "១១:៣០ ព្រឹក",
      timeEnglish: "11:30 AM",
      titleKhmer: "ពិធីពិសាអាហារថ្ងៃត្រង់",
      titleEnglish: "Lunch Reception",
      locationKhmer: "សណ្ឋាគារ សុខា ភ្នំពេញ",
      locationEnglish: "Sokha Phnom Penh Hotel",
      dateKhmer: formattedDateKhmer,
      emoji: "🍽️"
      ,descriptionKhmer: "សូមអញ្ជើញភ្ញៀវកិត្តិយសពិសាអាហារថ្ងៃត្រង់ជុំគ្នា។"
    },
    {
      timeKhmer: "០៥:៣០ ល្ងាច",
      timeEnglish: "05:30 PM",
      titleKhmer: "ពិធីលៀងសាយភោជន៍ ពេលល្ងាច",
      titleEnglish: "Grand Evening Banquet",
      locationKhmer: "សាលពិធី Grand Ballroom",
      locationEnglish: "Grand Ballroom Hall",
      dateKhmer: formattedDateKhmer,
      emoji: "💖"
      ,descriptionKhmer: "ទទួលបដិសណ្ឋារកិច្ចភ្ញៀវកិត្តិយសក្នុងពិធីលៀងសាយភោជន៍។"
    },
    {
      timeKhmer: "០៨:០០ យប់",
      timeEnglish: "08:00 PM",
      titleKhmer: "ពិធីរាំកម្សាន្ត & កាត់នំអាពាហ៍ពិពាហ៍",
      titleEnglish: "Cake Cutting & Evening Celebration",
      locationKhmer: "សាលពិធី Grand Ballroom",
      locationEnglish: "Grand Ballroom Hall",
      dateKhmer: formattedDateKhmer,
      emoji: "🎵"
      ,descriptionKhmer: "កាត់នំអាពាហ៍ពិពាហ៍ និងរាំកម្សាន្តអបអរថ្ងៃមង្គល។"
    }
  ] as ProgramItem[],

  gallery: [
    { id: 1, url: weddingAssets.gallery.portrait02, title: "Traditional Ceremony Portrait", caption: "Sophea and Sreyneath in traditional Khmer wedding attire.", thumbnailPosition: "62% 50%" },
    { id: 2, url: weddingAssets.gallery.portrait03, title: "Seated Ceremony Portrait", caption: "A formal portrait surrounded by Khmer ceremonial details.", thumbnailPosition: "58% 48%" },
    { id: 3, url: weddingAssets.gallery.portrait04, title: "Golden Celebration", caption: "The couple together in their golden wedding attire.", thumbnailPosition: "60% 48%" },
    { id: 4, url: weddingAssets.gallery.portrait05, title: "Classic Studio Portrait", caption: "A timeless studio portrait of the bride and groom.", thumbnailPosition: "50% 45%" },
    { id: 5, url: weddingAssets.gallery.portrait06, title: "Together", caption: "A warm moment from their traditional Khmer wedding portrait session.", thumbnailPosition: "60% 48%" },
    { id: 6, url: weddingAssets.gallery.portrait07, title: "Golden Couple Portrait", caption: "Sophea and Sreyneath in coordinated gold ceremonial dress.", thumbnailPosition: "50% 45%" },
    { id: 7, url: weddingAssets.gallery.portrait08, title: "Traditional Full-Length Portrait", caption: "A full-length portrait in an elegant Khmer ceremonial setting.", thumbnailPosition: "61% 50%" },
    { id: 8, url: weddingAssets.gallery.portrait09, title: "Tender Moment", caption: "A quiet moment shared by the bride and groom.", thumbnailPosition: "58% 48%" },
    { id: 9, url: weddingAssets.gallery.portrait10, title: "Golden Close-Up", caption: "A close portrait highlighting the couple's golden wedding details.", thumbnailPosition: "50% 45%" },
    { id: 10, url: weddingAssets.gallery.portrait11, title: "Khmer Wedding Portrait", caption: "The couple in traditional gold attire and Khmer ceremonial surroundings.", thumbnailPosition: "60% 48%" },
  ] as GalleryPhoto[],

  bankGift: {
    bankName: "KHQR / ABA Bank",
    accountName: "DUM SOPHEA",
    accountNumber: "001 888 999 (USD / KHR)",
    qrCodeUrl: "/assets/wedding/approved-photos/aba-qr-approved.jpg",
    noteKhmer: "វត្តមាន និងពរជ័យរបស់លោកអ្នកគឺជាកិត្តិយសដ៏ថ្លៃថ្លាបំផុតសម្រាប់យើងខ្ញុំ។",
    noteEnglish: "Your presence and blessings are the greatest gift to us."
  },

  musicUrl: "https://assets.mixkit.co/music/preview/mixkit-beautiful-dream-493.mp3",
  introVideoUrl: "/assets/sophea-sreyneath-intro.mp4"
};
