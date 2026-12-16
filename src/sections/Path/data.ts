import p1 from '../../assets/path/p1.jpg';
import p2 from '../../assets/path/p2.jpg';
import p3 from '../../assets/path/p3.jpg';
import m1 from '../../assets/path/m1.jpg';
import m2 from '../../assets/path/m2.jpg';

type Crop = { l: number; t: number; w: number; h: number } | null;
export type Program = {
  dImg: string; dCrop: Crop; mImg: string; mCrop: Crop;
  tag: [string, string]; name: string; desc: [string, string]; dur: [string, string]; loc: string; elig: [string, string]; tag2: [string, string];
};
const crop = (l: number, t: number, w: number, h: number): Crop => ({ l, t, w, h });
const m1c = crop(-40.44, -9.73, 180.21, 240.28), m2c = crop(-65.73, -13.75, 224.97, 150);

// First three come from the desktop frame, the last two from the mobile frame. Copy is placeholder.
export const programs: Program[] = [
  { dImg: p1, dCrop: crop(0, -3.06, 100, 124.88), mImg: m1, mCrop: m1c, tag: ['temple seva', 'Consecrated Spaces'], name: 'Linga Seva', desc: ['A potent 21-step Yogic practice for health, wellness, and complete inner wellbeing.', 'Karma Sadhana at the abode of Linga Bhairavi to experience her unbounded grace.'], dur: ['Fixed Duration - 18 Days', 'Fixed Duration - 18 Days'], loc: 'Isha Yoga Centre Coimbatore,|Sadhguru Sannidhi Bengaluru', elig: ['Inner Engineering completion', 'Inner Engineering Completion'], tag2: ['Lorem', '3-Day Silence'] },
  { dImg: p2, dCrop: null, mImg: m2, mCrop: m2c, tag: ['temple seva', 'Consecrated Spaces'], name: 'Adiyogi Arpanam', desc: ['An opportunity for gents to become available to Adiyogi’s grace through volunteering.', 'Karma Sadhana in the powerful presence of Dhyanalinga, where you can offer yourself totally and become receptive to its grace.'], dur: ['Fixed Duration - 18 Days', 'Fixed Duration - 11 Days'], loc: 'Isha Yoga Centre Coimbatore', elig: ['Inner Engineering completion', 'Inner Engineering Completion'], tag2: ['Lorem', '1-Day Silence'] },
  { dImg: p3, dCrop: crop(-92.19, 0, 240.13, 166.49), mImg: m2, mCrop: m2c, tag: ['ashram seva', 'Consecrated Spaces'], name: 'Prana Danam', desc: ['Volunteer at Linga Bhairavi to experience the unbounded grace of the Devi.', 'An opportunity for men to become available to Adiyogi’s grace through Karma Sadhana.'], dur: ['Fixed Duration - 18 Days', 'Fixed Duration - 18 Days'], loc: 'Isha Yoga Centre Coimbatore,|Sadhguru Sannidhi Bengaluru', elig: ['Inner Engineering completion', 'Samyama completion'], tag2: ['Lorem', '1-Day Silence'] },
  { dImg: p2, dCrop: null, mImg: m1, mCrop: m1c, tag: ['temple seva', 'Consecrated Spaces'], name: 'Dhyanalinga Seva', desc: ['Karma Sadhana in the powerful presence of Dhyanalinga, where you can offer yourself totally and become receptive to its grace.', 'Karma Sadhana in the powerful presence of Dhyanalinga, where you can offer yourself totally and become receptive to its grace.'], dur: ['Fixed Duration - 11 Days', 'Fixed Duration - 11 Days'], loc: 'Isha Yoga Centre Coimbatore', elig: ['Inner Engineering completion', 'Inner Engineering Completion'], tag2: ['Lorem', '1-Day Silence'] },
  { dImg: p1, dCrop: crop(0, -3.06, 100, 124.88), mImg: m2, mCrop: m2c, tag: ['temple seva', 'Consecrated Spaces'], name: 'Adiyogi Arpanam (Gents)', desc: ['An opportunity for men to become available to Adiyogi’s grace through Karma Sadhana.', 'An opportunity for men to become available to Adiyogi’s grace through Karma Sadhana.'], dur: ['Fixed Duration - 18 Days', 'Fixed Duration - 18 Days'], loc: 'Isha Yoga Centre Coimbatore,|Sadhguru Sannidhi Bengaluru', elig: ['Samyama completion', 'Samyama completion'], tag2: ['Lorem', '1-Day Silence'] },
];
