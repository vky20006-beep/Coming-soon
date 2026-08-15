import { NavigationItem } from '@/types';

export const NAV_LINKS: NavigationItem[] = [
  { href: '#sports', label: 'Sports', id: 'sports' },
  { href: '#facilities', label: 'Facilities', id: 'facilities' },
  { href: '#pricing', label: 'Pricing', id: 'pricing' },
  { href: '#booking', label: 'Booking', id: 'booking' },
  { href: '#gallery', label: 'Gallery', id: 'gallery' },
  { href: '#contact', label: 'Contact', id: 'contact' },
];

export const FOOTER_SPORTS_LINKS = [
  { label: 'Cricket', href: '#sports' },
  { label: 'Football', href: '#sports' },
  { label: 'Pickleball', href: '#sports' },
  { label: 'Table Tennis', href: '#sports' },
  { label: 'Badminton', href: '#sports' },
];

export const FOOTER_QUICK_LINKS = [
  { label: 'Facilities', href: '#facilities' },
  { label: 'Pricing', href: '#pricing' },
  { label: 'Book a Session', href: '#booking' },
];

export const FOOTER_LEGAL_LINKS = [
  { label: 'Privacy Policy', href: '/privacy-policy' },
  { label: 'Terms & Conditions', href: '/terms-conditions' },
  { label: 'Refund & Cancellation Policy', href: '/refund-cancellation-policy' },
  { label: 'Service Delivery Policy', href: '/service-delivery-policy' },
];
