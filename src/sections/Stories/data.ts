import s1 from '../../assets/stories/s1.jpg';
import s2 from '../../assets/stories/s2.jpg';
import s3 from '../../assets/stories/s3.jpg';
import s4 from '../../assets/stories/s4.jpg';
import s5 from '../../assets/stories/s5.jpg';
import s6 from '../../assets/stories/s6.jpg';

export type Crop = { l: number; t: number; w: number; h: number };
export type Story = { name: string; role: string; img: string; crop?: Crop };

// Placeholder stories copied from Figma (names, roles and crops). Copy is lorem ipsum in the design.
export const stories: Story[] = [
  { name: 'Mouni Roy', role: 'Actress, Mumbai', img: s1, crop: { l: -133.8, t: 0, w: 243.62, h: 100 } },
  { name: 'Kangana Ranaut', role: 'Actress, Mumbai', img: s2, crop: { l: -18.88, t: -32.74, w: 348.59, h: 129.35 } },
  { name: 'Tamannah Bhatia', role: 'Actress, Mumbai', img: s3, crop: { l: 0, t: -12.96, w: 100, h: 109.52 } },
  { name: 'Rashmika Gogoi', role: 'Lawyer', img: s4 },
  { name: 'Priya', role: 'Data analyst', img: s5 },
  { name: 'Ram', role: 'Chartered accountant', img: s6 },
];

export const LOREM =
  'Lorem ipsum dolor sit amet consectetur. Natoque tristique magna faucibus morbi dictum volutpat. Ornare erat vehicula cursus nunc tortor aenean.';

// Two "pages" of three cards. Page 0 sits in the centre on load (Rashmika, Priya, Ram).
export const PAGES = [
  [3, 4, 5],
  [0, 1, 2],
];
