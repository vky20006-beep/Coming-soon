export type SportId = 'cricket' | 'football' | 'pickleball' | 'tabletennis' | 'badminton';

import type { SVGProps } from 'react';

export interface SportCard {
  id: SportId;
  name: string;
  number: string;
  description: string;
  facts: string[];
  image: string;
}

export type GalleryFilter = 'all' | SportId;

export interface GalleryItem {
  sport: SportId;
  src: string;
  alt: string;
}

export interface SportSegment {
  id: SportId;
  start: number;
  end: number;
  captionId: string;
}

export interface IntroCaptionData {
  id: SportId;
  sportName: string;
  tagline: string;
}

export interface FacilityCard {
  title: string;
  description: string;
  theme: string;
  iconSvg: {
    viewBox: string;
    width: number;
    height: number;
    fill: string;
    stroke: string;
    strokeWidth: number | string;
    strokeLinecap?: 'round' | 'square' | 'butt';
    strokeLinejoin?: 'round' | 'bevel' | 'miter';
    paths: Array<{
      tag: 'polygon' | 'path' | 'rect' | 'line';
      props: SVGProps<SVGElement>;
    }>;
  };
}

export type PricingDuration = 'all' | 'hour' | 'day' | 'month';

export interface PricingTier {
  hour: string;
  day: string;
  month: string;
}

export interface PricingDefaultRate {
  val: string;
  unit: string;
  duration: Exclude<PricingDuration, 'all'>;
}

export interface PricingCard {
  id: number;
  title: string;
  defaultRate: PricingDefaultRate;
  tiers: PricingTier;
  features: string[];
}

export interface BookingFormData {
  name: string;
  phone: string;
  sport: string;
  date: string;
  time: string;
}

export interface SportOption {
  value: string;
  label: string;
}

export interface TimeSlotOption {
  value: string;
  label: string;
}

export interface ContactFormData {
  name: string;
  email: string;
  message: string;
}

export interface ContactInfoItem {
  icon: string;
  text: string;
}

export interface SocialLink {
  label: string;
  abbr: string;
  href: string;
}

export interface NavigationItem {
  href: string;
  label: string;
  id: string;
}

export interface FooterColumn {
  title: string;
  links: Array<{
    label: string;
    href: string;
  }>;
}
