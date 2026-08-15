import { SportCard, IntroCaptionData } from '@/types';

export const SPORTS: SportCard[] = [
  {
    id: 'cricket',
    name: 'Cricket',
    number: '01',
    description: 'Indoor nets, bowling machines, and coaching that covers everything from T20 power hitting to classical technique.',
    facts: ['⬩ 4 Nets', '⬩ Pro coaching'],
    image: '/zip_club/ezgif-frame-010.jpg'
  },
  {
    id: 'football',
    name: 'Football',
    number: '02',
    description: '5-a-side turf pitch, tactical drills, and match-day intensity every session. Futsal meets grassroots.',
    facts: ['⬩ 5v5 Turf', '⬩ League nights'],
    image: '/zip_club/ezgif-frame-070.jpg'
  },
  {
    id: 'pickleball',
    name: 'Pickleball',
    number: '03',
    description: 'The fastest-growing racquet sport. Quick rallies, tight angles, and all skill levels welcome on our dedicated courts.',
    facts: ['⬩ 3 Courts', '⬩ All levels'],
    image: '/zip_club/ezgif-frame-110.jpg'
  },
  {
    id: 'tabletennis',
    name: 'Table Tennis',
    number: '04',
    description: 'Tournament-grade tables, robot feeders, and coaching for players who think in milliseconds.',
    facts: ['⬩ 6 Tables', '⬩ Robot training'],
    image: '/zip_club/ezgif-frame-190.jpg'
  },
  {
    id: 'badminton',
    name: 'Badminton',
    number: '05',
    description: 'BWF-standard courts, shuttle speed training, and doubles strategy sessions for competitive players.',
    facts: ['⬩ 4 Courts', '⬩ BWF standard'],
    image: '/zip_club/ezgif-frame-230.jpg'
  }
];

export const INTRO_CAPTIONS: IntroCaptionData[] = [
  { id: 'cricket', sportName: 'Cricket', tagline: 'One ball. One swing.\nOne moment.' },
  { id: 'football', sportName: 'Football', tagline: 'First touch.\nFull sprint.' },
  { id: 'pickleball', sportName: 'Pickleball', tagline: 'Quick hands.\nQuicker points.' },
  { id: 'tabletennis', sportName: 'Table Tennis', tagline: 'Split-second\nreflexes.' },
  { id: 'badminton', sportName: 'Badminton', tagline: 'Smash. Recover.\nRepeat.' }
];
