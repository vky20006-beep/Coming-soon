import { SportOption, TimeSlotOption } from '@/types';

export const SPORT_OPTIONS: SportOption[] = [
  { value: 'cricket', label: 'Cricket (Indoor Nets)' },
  { value: 'football', label: 'Football (5v5 Turf)' },
  { value: 'pickleball', label: 'Pickleball Court' },
  { value: 'tabletennis', label: 'Table Tennis Table' },
  { value: 'badminton', label: 'Badminton Court' }
];

export const TIME_SLOT_OPTIONS: TimeSlotOption[] = [
  { value: '6am', label: '06:00 AM — 07:30 AM' },
  { value: '8am', label: '08:00 AM — 09:30 AM' },
  { value: '10am', label: '10:00 AM — 11:30 AM' },
  { value: '4pm', label: '04:00 PM — 05:30 PM' },
  { value: '6pm', label: '06:00 PM — 07:30 PM' },
  { value: '8pm', label: '08:00 PM — 09:30 PM' }
];
