import { noWidow } from '../../utils/noWidow';
import intro from '../../assets/experience/intro.jpg';
import presence from '../../assets/experience/presence.jpg';
import offering from '../../assets/experience/offering.jpg';
import rituals from '../../assets/experience/rituals.jpg';
import ritualsM from '../../assets/experience/rituals-m.jpg';
import bhakti from '../../assets/experience/bhakti.jpg';

export type ExpSlide = {
  id: string;
  img: string;
  /** mobile uses a different crop of the same photo for one slide */
  imgMobile?: string;
  /** object-position for desktop and mobile crops (from the Figma crops) */
  posD: string;
  posM: string;
  title: string;
  titleM?: string[];
  body: string;
  bodyM?: string[];
};

export const intro_slide = { img: intro, posD: '50% 50%', posM: '38% 50%' };

export const expSlides: ExpSlide[] = [
  {
    id: 'presence', img: presence, posD: '50% 50%', posM: '61% 50%',
    title: 'Be in Devi’s Presence', titleM: ['Be in Devi’s', 'Presence'],
    body: noWidow('Spend dedicated time in the consecrated space of Linga Bhairavi and immerse yourself in Devi’s presence.', 3),
  },
  {
    id: 'offering', img: offering, posD: '50% 50%', posM: '66% 50%',
    title: 'Make Yourself an Offering',
    body: noWidow('Karma Sadhana (volunteering) means an offering of oneself in abandon, without expectation.'),
  },
  {
    id: 'rituals', img: rituals, imgMobile: ritualsM, posD: '50% 82%', posM: '19% 87%',
    title: 'Support Sacred Rituals',
    body: noWidow('As a sevaka (volunteer), contribute several hours each day in setting up for various rituals at Linga Bhairavi’s abode.'),
  },
  {
    id: 'bhakti', img: bhakti, posD: '50% 50%', posM: '42% 10%',
    title: 'Deepen Your Bhakti', titleM: ['Deepen Your', 'Bhakti'],
    body: noWidow('A powerful Bhakti Sadhana is part of the Devi Seva, to help you become more open and receptive to experience Devi’s all-encompassing grace and exuberance.'),
  },
];
