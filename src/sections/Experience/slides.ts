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
    body: 'Spend dedicated time in the consecrated space of Linga Bhairavi, immersing yourself in Devi’s presence through the offering of seva.',
  },
  {
    id: 'offering', img: offering, posD: '50% 50%', posM: '66% 50%',
    title: 'An Offering of Yourself',
    body: 'Seva is an offering of oneself without expectation. It is an opportunity to consciously offer your time, energy and involvement in the service of Devi.',
    bodyM: ['Seva is a selfless offering of yourself without expectations. An opportunity to offer your energy & involvement in service of Devi.'],
  },
  {
    id: 'rituals', img: rituals, imgMobile: ritualsM, posD: '50% 82%', posM: '19% 87%',
    title: 'Support Sacred Rituals',
    body: 'As a sevaka, contribute several hours each day towards setting up and supporting the various rituals and activities at Linga Bhairavi’s Abode.',
  },
  {
    id: 'bhakti', img: bhakti, posD: '50% 50%', posM: '42% 10%',
    title: 'Deepen Your Bhakti', titleM: ['Deepen Your', 'Bhakti'],
    body: 'As part of Devi Seva, sevakas are offered Bhakti Sadhana-a powerful practice intended to help cultivate greater openness and receptivity to Devi’s grace and exuberance.',
    bodyM: ['Devi Sevakas are offered Bhakti Sadhana, a powerful practice.', 'It helps cultivate openness and receptivity to Devi’s grace.'],
  },
];
