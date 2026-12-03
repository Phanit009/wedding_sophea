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
  titleKhmer: string;
  titleEnglish: string;
  locationKhmer: string;
  locationEnglish: string;
  dateKhmer: string;
  emoji: string;
}

export interface GalleryPhoto {
  id: number;
  url: string;
  title: string;
  caption: string;
}

const weddingDateISO = "2027-01-16T07:00:00+07:00";
const weddingDate = new Date(weddingDateISO);
const weddingTimeZone = "Asia/Phnom_Penh";
const khmerDate = new Intl.DateTimeFormat("km-KH-u-nu-khmr", {
  timeZone: weddingTimeZone,
  weekday: "long",
  day: "numeric",
  month: "long",
  year: "numeric",
});
const dateParts = Object.fromEntries(khmerDate.formatToParts(weddingDate).map(({ type, value }) => [type, value]));
const formattedDateKhmer = `ថ្ងៃ${dateParts.weekday} ទី${dateParts.day} ខែ${dateParts.month} ឆ្នាំ${dateParts.year}`;

export const weddingConfig = {
  groom: {
    khmerRole: "កូនប្រុស",
    khmerName: "សុភា",
    englishName: "SOPHEA",
    fatherKhmer: "លោក វ៉ាន់ ចាន់ដេត",
    motherKhmer: "លោកស្រី សុខ​ ពិសី",
    fatherEnglish: "Mr. Sieng Vutha",
    motherEnglish: "Mrs. Sok Pisey",
    photo: "/assets/sophea-portrait.png",
  },
  bride: {
    khmerRole: "កូនស្រី",
    khmerName: "ស្រីនាត",
    englishName: "SREYNEATH",
    fatherKhmer: "លោក ហួត​ ផានិត",
    motherKhmer: "លោកស្រី អាង សុជាតា",
    fatherEnglish: "Mr. Hout Phanit",
    motherEnglish: "Mrs. Ang Socheata",
    photo: "/assets/sreyneath-portrait.png",
  },
  weddingDateISO,
  formattedDateKhmer,
  formattedDateEnglish: new Intl.DateTimeFormat("en-GB", { timeZone: weddingTimeZone, dateStyle: "full" }).format(weddingDate),
  shortDateKhmer: `${dateParts.day} ${dateParts.month} ${dateParts.year}`,
  shortDateEnglish: new Intl.DateTimeFormat("en-GB", { timeZone: weddingTimeZone, dateStyle: "long" }).format(weddingDate),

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
    photo: "/assets/venue.jpg",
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
    }
  ] as ProgramItem[],

  gallery: [
    { id: 1, url: "/assets/couple-album-angkor-sunrise.jpg", title: "Angkor Sunrise", caption: "Sophea and Sreyneath with Angkor Wat in the morning light." },
    { id: 2, url: "/assets/couple-album-lotus-garden.jpg", title: "Lotus Garden", caption: "The couple in a leafy courtyard with a lotus bouquet." },
    { id: 3, url: "/assets/couple-album-ceremonial-studio.jpg", title: "Ceremonial Portrait", caption: "A seated portrait framed by burgundy silk and gold Khmer ornaments." },
    { id: 4, url: "/assets/couple-album-stone-gallery.jpg", title: "Temple Gallery", caption: "The couple walking together through a sunlit sandstone gallery." },
    { id: 5, url: "/assets/couple-album-golden-terrace.jpg", title: "Golden Terrace", caption: "A close portrait of the couple in the late-afternoon light." },
    { id: 6, url: "/assets/couple-album-evening-reception.jpg", title: "Evening Reception", caption: "The couple in traditional Khmer attire under warm reception lights." },
  ] as GalleryPhoto[],

  bankGift: {
    bankName: "KHQR / ABA Bank",
    accountName: "PHANIT HUOT",
    accountNumber: "001 888 999 (USD / KHR)",
    qrCodeUrl: "/assets/aba-qr.png",
    noteKhmer: "វត្តមាន និងពរជ័យរបស់លោកអ្នកគឺជាកិត្តិយសដ៏ថ្លៃថ្លាបំផុតសម្រាប់យើងខ្ញុំ។",
    noteEnglish: "Your presence and blessings are the greatest gift to us."
  },

  musicUrl: "https://assets.mixkit.co/music/preview/mixkit-beautiful-dream-493.mp3",
  introVideoUrl: "/assets/sophea-sreyneath-intro.mp4"
};
