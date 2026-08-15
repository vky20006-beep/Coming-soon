import { FacilityCard } from '@/types';

export const FACILITIES: FacilityCard[] = [
  {
    title: 'Floodlit Courts',
    theme: 'yellow',
    description: 'High-quality floodlights for day & night play.',
    iconSvg: {
      viewBox: '0 0 24 24',
      width: 28,
      height: 28,
      fill: '#FFE600',
      stroke: '#FFE600',
      strokeWidth: 1,
      paths: [
        { tag: 'polygon', props: { points: '13 2 3 14 12 14 11 22 21 10 12 10 13 2' } }
      ]
    }
  },
  {
    title: 'Climate Controlled',
    theme: 'cyan',
    description: 'Comfortable environment all year round.',
    iconSvg: {
      viewBox: '0 0 24 24',
      width: 28,
      height: 28,
      fill: 'none',
      stroke: '#00E5FF',
      strokeWidth: 2.2,
      strokeLinecap: 'round',
      strokeLinejoin: 'round',
      paths: [
        { tag: 'path', props: { d: 'M14 14.76V3.5a2.5 2.5 0 0 0-5 0v11.26a4.5 4.5 0 1 0 5 0z' } }
      ]
    }
  },
  {
    title: 'Showers & Lockers',
    theme: 'teal',
    description: 'Clean showers and secure lockers for all players.',
    iconSvg: {
      viewBox: '0 0 24 24',
      width: 28,
      height: 28,
      fill: 'none',
      stroke: '#00B4D8',
      strokeWidth: 2,
      strokeLinecap: 'round',
      strokeLinejoin: 'round',
      paths: [
        { tag: 'path', props: { d: 'M4 4h7a4 4 0 0 1 4 4v2' } },
        { tag: 'path', props: { d: 'M12 10.5a2.5 2.5 0 1 1 5 0 2.5 2.5 0 0 1-5 0z' } },
        { tag: 'path', props: { d: 'M13.5 16v.01' } },
        { tag: 'path', props: { d: 'M16 17v.01' } },
        { tag: 'path', props: { d: 'M18.5 16v.01' } },
        { tag: 'path', props: { d: 'M12 19v.01' } },
        { tag: 'path', props: { d: 'M14.5 20v.01' } },
        { tag: 'path', props: { d: 'M17 19v.01' } }
      ]
    }
  },
  {
    title: 'Free Parking',
    theme: 'blue',
    description: 'Spacious and secure parking for your convenience.',
    iconSvg: {
      viewBox: '0 0 24 24',
      width: 28,
      height: 28,
      fill: 'none',
      stroke: '#3A86FF',
      strokeWidth: 2.5,
      strokeLinecap: 'round',
      strokeLinejoin: 'round',
      paths: [
        { tag: 'rect', props: { x: 3, y: 3, width: 18, height: 18, rx: 4 } },
        { tag: 'path', props: { d: 'M9 17V7h4a3 3 0 0 1 0 6H9' } }
      ]
    }
  },
  {
    title: 'Free Wi-Fi',
    theme: 'mint',
    description: 'Stay connected with high-speed Wi-Fi.',
    iconSvg: {
      viewBox: '0 0 24 24',
      width: 28,
      height: 28,
      fill: 'none',
      stroke: '#00F5D4',
      strokeWidth: 2.5,
      strokeLinecap: 'round',
      strokeLinejoin: 'round',
      paths: [
        { tag: 'path', props: { d: 'M5 12.55a11 11 0 0 1 14 0' } },
        { tag: 'path', props: { d: 'M1.42 9a16 16 0 0 1 21.16 0' } },
        { tag: 'path', props: { d: 'M8.53 16.11a6 6 0 0 1 6.95 0' } },
        { tag: 'line', props: { x1: 12, y1: 20, x2: 12.01, y2: 20 } }
      ]
    }
  },
  {
    title: 'Gym Area',
    theme: 'lime',
    description: 'Modern equipment to warm up and stay fit.',
    iconSvg: {
      viewBox: '0 0 24 24',
      width: 28,
      height: 28,
      fill: 'none',
      stroke: '#70E000',
      strokeWidth: 2.5,
      strokeLinecap: 'round',
      strokeLinejoin: 'round',
      paths: [
        { tag: 'path', props: { d: 'M2 12h20M6 7v10M18 7v10M3 9v6M21 9v6' } }
      ]
    }
  },
  {
    title: 'Video Analysis Room',
    theme: 'purple',
    description: 'Review your game and improve your performance.',
    iconSvg: {
      viewBox: '0 0 24 24',
      width: 28,
      height: 28,
      fill: '#A855F7',
      stroke: '#A855F7',
      strokeWidth: 1,
      strokeLinecap: 'round',
      strokeLinejoin: 'round',
      paths: [
        { tag: 'path', props: { d: 'm22 8-6 4 6 4V8z' } },
        { tag: 'rect', props: { x: 2, y: 6, width: 14, height: 12, rx: 3 } }
      ]
    }
  },
  {
    title: 'Café & Snack Bar',
    theme: 'orange',
    description: 'Refreshments and snacks to recharge you.',
    iconSvg: {
      viewBox: '0 0 24 24',
      width: 28,
      height: 28,
      fill: 'none',
      stroke: '#FF6B00',
      strokeWidth: 2.2,
      strokeLinecap: 'round',
      strokeLinejoin: 'round',
      paths: [
        { tag: 'path', props: { d: 'M18 8h1a4 4 0 0 1 0 8h-1' } },
        { tag: 'path', props: { d: 'M2 8h16v9a4 4 0 0 1-4 4H6a4 4 0 0 1-4-4V8z' } },
        { tag: 'line', props: { x1: 6, y1: 1, x2: 6, y2: 4 } },
        { tag: 'line', props: { x1: 10, y1: 1, x2: 10, y2: 4 } },
        { tag: 'line', props: { x1: 14, y1: 1, x2: 14, y2: 4 } }
      ]
    }
  }
];
