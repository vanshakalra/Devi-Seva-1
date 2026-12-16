import devi1 from '../../assets/hero/devi-1.jpg';
import devi2 from '../../assets/hero/devi-2.jpg';
import devi3 from '../../assets/hero/devi-3.jpg';

export type HeroSlide =
  | { type: 'image'; src: string; position?: string }
  | { type: 'video'; src: string; srcMobile?: string; poster?: string };

/*
  Background clips. Placeholders for now (stills from the Figma file).
  When the campaigns team delivers the clips, swap in video slides, e.g.
  { type: 'video', src: '/media/devi-seva-1.mp4', srcMobile: '/media/devi-seva-1-m.mp4', poster: devi1 }
*/
export const heroSlides: HeroSlide[] = [
  { type: 'image', src: devi1, position: '50% 30%' },
  { type: 'image', src: devi2, position: '50% 40%' },
  { type: 'image', src: devi3, position: '50% 45%' },
];
