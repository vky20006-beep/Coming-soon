import type { GalleryItem } from '@/types';

export const GALLERY_ITEMS: GalleryItem[] = [
  { sport: 'cricket', src: '/assets/gallery/cricket1.jpg', alt: 'Cricket at ZIP CLUB' },
  { sport: 'cricket', src: '/assets/gallery/cricket2.jpg', alt: 'Cricket batting' },
  { sport: 'football', src: '/assets/gallery/football1.jpg', alt: 'Football match' },
  { sport: 'football', src: '/assets/gallery/football2.jpg', alt: 'Football kick' },
  { sport: 'pickleball', src: '/assets/gallery/pickleball1.jpg', alt: 'Pickleball rally' },
  { sport: 'pickleball', src: '/assets/gallery/pickleball2.jpg', alt: 'Pickleball court action' },
  { sport: 'tabletennis', src: '/assets/gallery/tabletennis1.jpg', alt: 'Table tennis serve' },
  { sport: 'tabletennis', src: '/assets/gallery/tabletennis2.jpg', alt: 'Table tennis rally' },
  { sport: 'badminton', src: '/assets/gallery/badminton1.jpg', alt: 'Badminton smash' },
  { sport: 'badminton', src: '/assets/gallery/badminton2.jpg', alt: 'Badminton shuttlecock' },
];

export const GALLERY_FILTERS = [
  { id: 'all', label: 'All' },
  { id: 'cricket', label: 'Cricket' },
  { id: 'football', label: 'Football' },
  { id: 'pickleball', label: 'Pickleball' },
  { id: 'tabletennis', label: 'Table Tennis' },
  { id: 'badminton', label: 'Badminton' },
] as const;
