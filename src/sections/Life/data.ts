import { noWidow } from '../../utils/noWidow';
import l1 from '../../assets/life/l1.jpg';
import l2 from '../../assets/life/l2.jpg';
import l3 from '../../assets/life/l3.jpg';
import icStays from '../../assets/life/ic-stays.svg';
import icFood from '../../assets/life/ic-food.svg';
import icSafety from '../../assets/life/ic-safety.svg';
import icEnv from '../../assets/life/ic-env.svg';
import icSupport from '../../assets/life/ic-support.svg';

// Figma places each photo at a fixed size, centred inside a 300x334 card (overflow clipped).
export const photos = { a: { src: l1, w: 512, h: 342 }, b: { src: l2, w: 546, h: 364 }, c: { src: l3, w: 594, h: 396 } };
const { a, b, c } = photos;

// Icon offsets are from Figma 3898:20530 (box 58x70, shown at 20% opacity on mobile).
export const tabs = [
  { key: 'stays', label: 'Stay', desc: noWidow('Well-maintained & clean dormitory accommodation free of charge.', 3), icon: icStays, iconStyle: { inset: '8.19% 12.07% 8.18% -12.07%' }, imgs: [a, b, c] },
  { key: 'food', label: 'Food', desc: noWidow('Two wholesome, sattvic meals free of charge.'), icon: icFood, iconStyle: { inset: '8.46% 12.07% 9.48% -27.28%' }, imgs: [b, c, a, b] },
  // No dedicated Figma icon for this tab yet: it reuses the Support icon until one is supplied.
  { key: 'daily', label: 'Daily Activities', desc: noWidow('Assigned based on requirements at Linga Bhairavi’s abode.'), icon: icSupport, iconStyle: { left: -11, top: 10.6, width: 73, height: 50 }, imgs: [c, b, a] },
  { key: 'safety', label: 'Safety', desc: noWidow('Trained security personnel and campus-wide CCTV'), icon: icSafety, iconStyle: { inset: '7.14% 18.33% 8.91% -10.34%' }, imgs: [c, a, b] },
  { key: 'env', label: 'Ambience', desc: noWidow('Amidst nature and powerfully consecrated spaces.'), icon: icEnv, iconStyle: { left: 0, top: '50%', width: 53, height: 57.6, marginTop: -28.8 }, imgs: [a, c, b, a] },
  { key: 'support', label: 'Support', desc: noWidow('Guided by assigned Devi Seva coordinator.'), icon: icSupport, iconStyle: { left: -11, top: 10.6, width: 73, height: 50 }, imgs: [b, a, c] },
];
