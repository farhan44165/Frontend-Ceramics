import ceoPosterUrl from '../assets/CEO.jpeg';
import ceoVideoUrl from '../assets/video.mp4';
import classicRedMugUrl from '../../backend/uploads/models/classic_red_coffee_mug-mx7q3amm-18al.glb?url';
import coffeeCupUrl from '../../backend/uploads/models/coffee_cup-mx7q3anb-jgqe.glb?url';
import cupUrl from '../../backend/uploads/models/cup-1-mx8x43ar-mdqe.glb?url';
import sovietMugUrl from '../../backend/uploads/models/soviet_mug-mx7q3ano-gmko.glb?url';
import christmasMugUrl from '../../backend/uploads/models/spode_-_christmas_mug-mx7q3ao0-18qr.glb?url';
import { DEFAULT_SITE_SETTINGS } from './seedData';

export const FRONTEND_SITE_SETTINGS = {
  ...DEFAULT_SITE_SETTINGS,
  companyName: 'Mehmood Ceramics',
  tagline: 'Earth, Fire & Quiet Form',
  heroHeadline: 'Sculptural Stoneware Fired by Morning Light',
  heroSubheadline:
    'Small-batch architectural vases, heirloom tableware, and bespoke ceramic installations handcrafted in our Lahore kiln studio.',
  storyIntro:
    'Founded in 2014 in Lahore, Sunrise Ceramics began with two kick wheels, locally sourced Salt Range and Multan clay, and a belief that everyday vessels should hold warmth and permanence.',
  storyExtended:
    'Every collection moves through seven pairs of hands—from raw clay wedging and wheel throwing to mineral glaze formulation and a 36-hour high-fire kiln cycle.',
  ceoName: 'Ch. Mehmood',
  ceoTitle: 'Founder & Master Ceramicist',
  ceoQuote:
    'Clay remembers every touch. When you hold a handcrafted vessel, you feel the patience of the wheel and the stillness of fire.',
  ceoVideoUrl,
  ceoPosterUrl,
  heroSlides: [
    {
      id: 'hero-classic-red-coffee-mug',
      type: 'glb',
      title: 'classic_red_coffee_mug',
      model3dUrl: classicRedMugUrl,
      image: '',
    },
    {
      id: 'hero-coffee-cup',
      type: 'glb',
      title: 'coffee_cup',
      model3dUrl: coffeeCupUrl,
      image: '',
    },
    {
      id: 'hero-cup',
      type: 'glb',
      title: 'cup',
      model3dUrl: cupUrl,
      image: '',
    },
    {
      id: 'hero-soviet-mug',
      type: 'glb',
      title: 'soviet_mug',
      model3dUrl: sovietMugUrl,
      image: '',
    },
    {
      id: 'hero-christmas-mug',
      type: 'glb',
      title: 'spode_-_christmas_mug',
      model3dUrl: christmasMugUrl,
      image: '',
    },
  ],
  heroSlideIntervalSec: 8,
};
