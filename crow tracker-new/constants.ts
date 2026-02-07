import { Course, Feature, Testimonial } from './types';

// Re-purposing "Course" type for "Analysis Tools/Meta Reports"
export const COURSES: Course[] = [
  {
    id: '1',
    title: 'Ranked Meta v9',
    description: 'Deep dive into the current Sniper & Assassin dominance in Mythic+ lobbies.',
    duration: 'Live Data',
    level: 'Advanced',
    tags: ['Meta', 'Draft'],
    image: 'https://picsum.photos/600/400?grayscale&blur=2&random=101',
  },
  {
    id: '2',
    title: 'Map Prediction AI',
    description: 'Our algorithm predicts optimal brawler paths for the upcoming map rotation.',
    duration: 'Beta',
    level: 'Intermediate',
    tags: ['AI', 'Maps'],
    image: 'https://picsum.photos/601/400?grayscale&blur=2&random=102',
  },
  {
    id: '3',
    title: 'Screenshot Analysis',
    description: 'Upload your end-game screen. We extract stats that the API misses.',
    duration: 'Instant',
    level: 'Beginner',
    tags: ['Vision', 'Stats'],
    image: 'https://picsum.photos/602/400?grayscale&blur=2&random=103',
  },
  {
    id: '4',
    title: 'Draft Simulator',
    description: 'Practice your counter-picks against our Master-tier trained bot.',
    duration: 'Tool',
    level: 'Advanced',
    tags: ['Draft', 'Sim'],
    image: 'https://picsum.photos/603/400?grayscale&blur=2&random=104',
  }
];

export const FEATURES: Feature[] = [
  {
    id: 'f1',
    title: 'Vision AI',
    description: 'Proprietary OCR technology to scan match results from screenshots.',
    icon: 'Brain', // Kept generic icon mapping
  },
  {
    id: 'f2',
    title: 'Live API Feed',
    description: 'Direct connection to Supercell servers for real-time trophy tracking.',
    icon: 'Globe',
  },
  {
    id: 'f3',
    title: 'Predictive Meta',
    description: 'Forecasting win-rate spikes before the balance changes go live.',
    icon: 'Zap',
  }
];

export const TESTIMONIALS: Testimonial[] = [
  {
    id: 't1',
    name: 'ProPlayer_Z',
    role: 'Esports Champion',
    quote: "Crow Tracker's draft tool is the only reason we won the qualifiers.",
    image: 'https://picsum.photos/100/100?random=1',
  },
  {
    id: 't2',
    name: 'DataBrawl',
    role: 'Analyst',
    quote: "The image recognition for gear usage is unmatched in the industry.",
    image: 'https://picsum.photos/100/100?random=2',
  }
];