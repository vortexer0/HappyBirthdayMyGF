/**
 * កែឈ្មោះ ថ្ងៃខែ សារខ្លីៗ ឬរូបភាពនៅទីនេះ។
 * Keep image and audio paths relative (./images/..., ./music.mp3) for GitHub Pages and Vercel compatibility.
 */

export type PhotoOrientation = 'portrait' | 'landscape';

export interface BirthdayPhoto {
  id: number;
  src: string;
  alt: string;
  width: number;
  height: number;
  orientation: PhotoOrientation;
}

export interface BirthdayConfig {
  recipientName: string;
  birthdayDateISO: string;
  dateBadge: string;
  shortLetterLines: string[];
  traits: string[];
  photos: BirthdayPhoto[];
  highlightPhotoIndex: number;
  optionalAudioPath: string;
}

export const birthdayConfig: BirthdayConfig = {
  recipientName: 'Noch SreyPhatt',
  birthdayDateISO: '2027-01-06T00:00:00+07:00',
  dateBadge: '០៦ . ០១ . ២០២៧',

  shortLetterLines: [
    'រីករាយថ្ងៃកំណើត អូនសម្លាញ់របស់បង 🎂❤️',
    'អរគុណដែលតែងតែជាស្នាមញញឹមដ៏ស្អាតបំផុតសម្រាប់បង 💖',
    'សូមឱ្យអូនមានសុខភាពល្អ និងសប្បាយចិត្តរៀងរាល់ថ្ងៃ 🌸',
    'បងស្រឡាញ់អូនខ្លាំងណាស់អូនសម្លាញ់ ✨💕',
  ],

  traits: [
    'គួរឱ្យស្រឡាញ់',
    'ស្អាត',
    'ចិត្តល្អ',
    'ពិសេស',
    'ញញឹមស្អាត',
    'sweet',
    'cute',
    'mine',
  ],

  // All 12 optimized WebP photos (EXIF auto-oriented, max 1600px on longest edge)
  photos: [
    {
      id: 1,
      src: './images/photo-01.webp',
      alt: 'Noch SreyPhatt 1',
      width: 1202,
      height: 1600,
      orientation: 'portrait',
    },
    {
      id: 2,
      src: './images/photo-02.webp',
      alt: 'Noch SreyPhatt 2',
      width: 1202,
      height: 1600,
      orientation: 'portrait',
    },
    {
      id: 3,
      src: './images/photo-03.webp',
      alt: 'Noch SreyPhatt 3',
      width: 1202,
      height: 1600,
      orientation: 'portrait',
    },
    {
      id: 4,
      src: './images/photo-04.webp',
      alt: 'Noch SreyPhatt 4',
      width: 576,
      height: 1024,
      orientation: 'portrait',
    },
    {
      id: 5,
      src: './images/photo-05.webp',
      alt: 'Noch SreyPhatt 5',
      width: 576,
      height: 1024,
      orientation: 'portrait',
    },
    {
      id: 6,
      src: './images/photo-06.webp',
      alt: 'Noch SreyPhatt 6',
      width: 1600,
      height: 1200,
      orientation: 'landscape',
    },
    {
      id: 7,
      src: './images/photo-07.webp',
      alt: 'Noch SreyPhatt 7',
      width: 1086,
      height: 1448,
      orientation: 'portrait',
    },
    {
      id: 8,
      src: './images/photo-08.webp',
      alt: 'Noch SreyPhatt 8',
      width: 1448,
      height: 1086,
      orientation: 'landscape',
    },
    {
      id: 9,
      src: './images/photo-09.webp',
      alt: 'Noch SreyPhatt 9',
      width: 1562,
      height: 1600,
      orientation: 'portrait',
    },
    {
      id: 10,
      src: './images/photo-10.webp',
      alt: 'Noch SreyPhatt 10',
      width: 962,
      height: 1280,
      orientation: 'portrait',
    },
    {
      id: 11,
      src: './images/photo-11.webp',
      alt: 'Noch SreyPhatt 11',
      width: 1200,
      height: 1600,
      orientation: 'portrait',
    },
    {
      id: 12,
      src: './images/photo-12.webp',
      alt: 'Noch SreyPhatt 12',
      width: 720,
      height: 1600,
      orientation: 'portrait',
    },
  ],

  highlightPhotoIndex: 0,

  // ដាក់ឯកសារភ្លេងនៅ public/music.mp3 បើចង់ចាក់ភ្លេងផ្ទាល់ខ្លួន។
  optionalAudioPath: './music.mp3',
};
