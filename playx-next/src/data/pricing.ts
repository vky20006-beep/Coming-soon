import { PricingCard } from '@/types';

export const PRICING_CARDS: PricingCard[] = [
  {
    id: 0,
    title: 'Cricket Nets',
    defaultRate: { val: '₹30', unit: '/ hour', duration: 'hour' },
    tiers: { hour: '₹30', day: '₹300', month: '₹3,000' },
    features: [
      'Indoor turf pitch with high-grade nets',
      'Professional bowling machine access',
      'Floodlight illumination included'
    ]
  },
  {
    id: 1,
    title: 'Football Turf (5v5)',
    defaultRate: { val: '₹300', unit: '/ day', duration: 'day' },
    tiers: { hour: '₹30', day: '₹300', month: '₹3,000' },
    features: [
      'FIFA-grade artificial grass turf',
      'Shock-padded sub-layer surface',
      'Match balls & training bibs provided'
    ]
  },
  {
    id: 2,
    title: 'Pickleball Court',
    defaultRate: { val: '₹3,000', unit: '/ month', duration: 'month' },
    tiers: { hour: '₹30', day: '₹300', month: '₹3,000' },
    features: [
      'Dedicated acrylic cushioned court',
      'Tournament net & boundary lines',
      'Paddles & balls available at desk'
    ]
  },
  {
    id: 3,
    title: 'Table Tennis Table',
    defaultRate: { val: '₹30', unit: '/ hour', duration: 'hour' },
    tiers: { hour: '₹30', day: '₹300', month: '₹3,000' },
    features: [
      'ITTF-approved 25mm competition table',
      'Anti-glare LED lighting setup',
      'Stiga paddles & 3-star balls included'
    ]
  },
  {
    id: 4,
    title: 'Badminton Court',
    defaultRate: { val: '₹300', unit: '/ day', duration: 'day' },
    tiers: { hour: '₹30', day: '₹300', month: '₹3,000' },
    features: [
      'BWF-certified synthetic court mat',
      'Climate-controlled indoor arena',
      'Yonex rackets available on request'
    ]
  }
];
