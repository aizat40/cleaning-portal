import { company, services } from './content.js';

const describe = icon => services.find(service => service.icon === icon).description;

export const heroSlides = [
  {
    title: 'Supporting the spaces Malaysia depends on.',
    description: company.overview,
    cta: 'Explore our services',
    image: 'images/workspace.jpg',
    width: 1200,
    height: 800,
    position: '61% center',
    caption: 'Illustrative office photography',
  },
  {
    title: 'Professional facility management.',
    description: describe('building'),
    cta: 'Discover our services',
    image: 'images/cleaning1.jpg',
    width: 800,
    height: 534,
    position: '73% center',
    caption: 'Illustrative cleaning photography',
  },
  {
    title: 'ICT services for institutional clients.',
    description: describe('monitor'),
    cta: 'Explore ICT services',
    image: 'images/meeting.jpg',
    width: 1200,
    height: 800,
    position: '62% center',
    caption: 'Illustrative office photography',
  },
  {
    title: 'Creating cleaner environments.',
    description: 'Building and area cleaning, care of grounds and landscape areas, and scheduled collection of refuse and solid waste for public and institutional sites.',
    cta: 'View our services',
    image: 'images/cleaning5.jpg',
    width: 736,
    height: 736,
    position: '64% 42%',
    caption: 'Illustrative cleaning photography',
  },
];
