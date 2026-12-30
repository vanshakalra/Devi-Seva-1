/** Content from the "Devi Seva" sheet (Epub draft). Real batches come from the registration system. */
export const locations = [
  'Isha Yoga Center Coimbatore',
  'Salem',
  'Gobichettipalayam',
  'Delhi',
  'Sadhguru Sannidhi Bengaluru',
] as const;

/** Labels on the selector pills (the centre pill omits the city, as in the sheet). */
export const locationPills = [
  'Isha Yoga Center',
  'Salem',
  'Gobichettipalayam',
  'Delhi',
  'Sadhguru Sannidhi Bengaluru',
] as const;

/** Same as `locations`; "My selections" and the summary show the full name. */
export const locationsDisplay = locations;

export const genders = ['Woman', 'Man'] as const;

export type Batch = { dates: string; tag?: 'fast' | 'full' };
export const batches: Batch[] = [
  { dates: '30 Jul 2026 - 12 Aug 2026' },
  { dates: '23 Aug 2026 - 10 Sep 2026', tag: 'fast' },
  { dates: '21 Oct 2026 - 9 Nov 2026' },
  { dates: '26 Dec 2026 - 8 Jan 2027' },
  { dates: '16 Jan 2027 - 7 Feb 2027', tag: 'full' },
];
