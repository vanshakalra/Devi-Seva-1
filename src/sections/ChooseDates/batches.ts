/** Placeholder data from the Figma frames. Real batches come from the registration system. */
export const locations = [
  'Isha Yoga Centre Coimbatore',
  'Salem',
  'Gobichettipalayam',
  'Delhi',
  'Sadhguru Sannidhi Bengaluru',
] as const;

/** "My selections" shows the location the way Figma writes it (centre name in caps, place in normal case). */
export const locationsDisplay = [
  'ISHA YOGA CENTRE Coimbatore',
  'Salem',
  'Gobichettipalayam',
  'Delhi',
  'SADHGURU SANNIDHI Bengaluru',
] as const;

export const genders = ['Women', 'Men'] as const;

export type Batch = { dates: string; tag?: 'fast' | 'full' };
export const batches: Batch[] = [
  { dates: 'Jul 30 - Aug 12, 2026' },
  { dates: 'Aug 23 - Sep 10, 2026', tag: 'fast' },
  { dates: 'Oct 21 - Nov 09, 2026' },
  { dates: 'Dec 19, 2026 - Jan 07, 2027' },
  { dates: 'Jan 16 - Feb 07, 2027', tag: 'full' },
];
