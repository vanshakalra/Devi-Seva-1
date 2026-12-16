import { EligibilityIcon, JourneyIcon, WomenIcon, MenIcon } from './icons';

/**
 * Copy and icon geometry come from Figma (node 3894:19219).
 * `box` is the icon area at the card's *active* size (396 x 436 card), taken from the Figma
 * layout for that card (Figma sizes it per card: 196x175, 233x196, ~178x178, ~200x200).
 */
export const cards = [
  {
    title: 'Eligibility',
    text: 'Complete Inner Engineering with Shambhavi Mahamudra Kriya.',
    Icon: EligibilityIcon,
    box: [196, 175],
    mobW: 128,
  },
  {
    title: '18-Day Journey',
    text: '3 days of silent sadhana and 15 days of seva.',
    Icon: JourneyIcon,
    box: [168.84, 142.03],
    mobW: 150,
  },
  {
    title: 'Women’s Seva Cycle',
    text: 'Monthly, from Purnima (Full Moon) to Amavasya (New Moon).',
    Icon: WomenIcon,
    box: [177.9, 177.9],
    mobW: 96,
  },
  {
    title: 'Men’s Seva Cycle',
    text: 'For men, Devi Seva runs monthly from New Moon to Full Moon.',
    Icon: MenIcon,
    box: [199.7, 199.7],
    mobW: 100,
  },
] as const;
