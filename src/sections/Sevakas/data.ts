import c1 from '../../assets/sevakas/c1.jpg';
import c2 from '../../assets/sevakas/c2.jpg';
import c3 from '../../assets/sevakas/c3.jpg';
import c4 from '../../assets/sevakas/c4.jpg';

type Crop = { w: number; h: number; l: number; t: number } | null;

/** Copy and image crops from Figma 3882:12599 (desktop) and 3896:20313 (mobile). Crops are % of the 582x434 / 296x496 image box. */
export const cards: { title: string; lines: string[]; img: string; crop: Crop; mCrop: Crop; mPos: string }[] = [
  { title: 'Visitor Guidance', lines: ['Help manage visitors and guide devotees', 'within the temple.'], img: c1, crop: { w: 126.63, h: 169.82, l: -6.44, t: -48.16 }, mCrop: { w: 229.39, h: 136.9, l: -57.43, t: -43.11 }, mPos: '50% 50%' },
  { title: 'Sacred Space Care', lines: ['Maintain temple cleanliness and sanctity', 'through regular cleaning.'], img: c2, crop: null, mCrop: null, mPos: '50% 50%' },
  { title: 'Seva & Preparations', lines: ['Assist with mala making, material arrangements, and shifting supplies.'], img: c3, crop: { w: 138.32, h: 185.48, l: -19.16, t: -68.43 }, mCrop: { w: 270.3, h: 161.3, l: -71.6, t: -61.3 }, mPos: '30% 30%' },
  { title: 'Ritual Support', lines: ['Support Bhairagini Maas with rituals and', 'temple ceremonies.'], img: c4, crop: { w: 108.76, h: 145.85, l: -4.38, t: -5.76 }, mCrop: null, mPos: '92% 30%' },
];
