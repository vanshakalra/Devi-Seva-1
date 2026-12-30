import { noWidow } from '../../utils/noWidow';
import { EligibilityIcon, JourneyIcon, WomenIcon, MenIcon } from './icons';

/**
 * Copy and icon geometry come from Figma (node 3894:19219).
 * `box` is the icon area at the card's *active* size (396 x 436 card), taken from the Figma
 * layout for that card (Figma sizes it per card: 196x175, 233x196, ~178x178, ~200x200).
 */
export const cards = [
  {
    title: 'Eligibility',
    text: noWidow('Completion of Inner Engineering, including Shambhavi Mahamudra Kriya'),
    Icon: EligibilityIcon,
    box: [196, 175],
    mobW: 128,
  },
  {
    title: '18-Day Karma Sadhana',
    text: noWidow('3 days of silence followed by 15 days of Karma Sadhana'),
    Icon: JourneyIcon,
    box: [168.84, 142.03],
    mobW: 150,
  },
  {
    title: 'Women’s Devi Seva',
    text: noWidow('Runs monthly from Purnima (Full Moon) to Amavasya (New Moon)'),
    Icon: WomenIcon,
    box: [177.9, 177.9],
    mobW: 96,
  },
  {
    title: 'Men’s Devi Seva',
    text: noWidow('Runs monthly from Amavasya (New Moon) to Purnima (Full Moon)'),
    Icon: MenIcon,
    box: [199.7, 199.7],
    mobW: 100,
  },
] as const;
