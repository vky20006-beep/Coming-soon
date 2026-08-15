import { ContactInfoItem, SocialLink } from '@/types';

export const CONTACT_INFO: ContactInfoItem[] = [
  {
    icon: '📍',
    text: 'AIIMS Hospital, Plot No : T 78, near Mahadev Jharkhandi, Mahadev Jharkhandi, Awas Vikas Colony, Rapti Nagar Phase-4, Gorakhpur, Uttar Pradesh 273008'
  },
  {
    icon: '📞',
    text: '09651109988'
  },
  {
    icon: '✉',
    text: 'hello@playx.in'
  },
  {
    icon: '🕐',
    text: 'Mon — Sat: 5:30 AM — 10:00 PM  |  Sun: 7:00 AM — 8:00 PM'
  }
];

export const SOCIAL_LINKS: SocialLink[] = [
  { label: 'Instagram', abbr: 'IG', href: '#' },
  { label: 'Twitter / X', abbr: 'X', href: '#' },
  { label: 'YouTube', abbr: 'YT', href: '#' },
  { label: 'Facebook', abbr: 'FB', href: '#' }
];

export const MAP_EMBED_URL = "https://www.openstreetmap.org/export/embed.html?bbox=83.38%2C26.72%2C83.46%2C26.78&layer=mapnik";
