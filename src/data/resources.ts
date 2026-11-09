import { ImageSourcePropType } from 'react-native';
export type Resource = {
  id: string;
  title: string;
  publisher: string;
  format: 'article' | 'video';
  description: string;
  url: string;
  image: ImageSourcePropType;
  eventIds: string[];
};
export const resources: Resource[] = [
  {
    id: 'tiny-desk',
    title: 'Tiny Desk Concerts',
    publisher: 'NPR Music',
    format: 'video',
    description:
      'Discover intimate live performances and find inspiration for your next music evening.',
    url: 'https://www.npr.org/series/tiny-desk-concerts/',
    image: require('../iomhanna/acoustic-solas-iar.png'),
    eventIds: ['AcousticAfterglow', 'VelvetVoices', 'MidnightJazz'],
  },
  {
    id: 'jazz',
    title: 'Explore the world of jazz',
    publisher: 'Herbie Hancock Institute of Jazz',
    format: 'article',
    description:
      'Explore a library of jazz resources before your next live music evening.',
    url: 'https://www.jazzinamerica.org/jazzresources',
    image: require('../iomhanna/snagcheol-mean-oiche.png'),
    eventIds: [
      'MidnightJazz',
      'AcousticAfterglow',
      'VelvetVoices',
      'RhythmSessions',
      'NeonMelodies',
    ],
  },
  {
    id: 'painting',
    title: 'Explore the Basics of Painting',
    publisher: 'National Gallery of Art',
    format: 'article',
    description:
      'Discover painting techniques to inspire your next creative session.',
    url: 'https://www.nga.gov/educational-resources/explore-basics-painting',
    image: require('../iomhanna/peinteail-na-hoiche.png'),
    eventIds: ['PaintTheNight', 'CreativeSocial'],
  },
  {
    id: 'painting-process',
    title: 'Process and Product: Painting',
    publisher: 'National Gallery of Art',
    format: 'video',
    description:
      'Watch an artist at work, then explore painting techniques and creative exercises before your workshop.',
    url: 'https://www.nga.gov/educational-resources/process-and-product/process-and-product-painting',
    image: require('../iomhanna/peinteail-na-hoiche.png'),
    eventIds: ['PaintTheNight', 'CreativeSocial'],
  },
  {
    id: 'storytelling',
    title: 'Storytelling Tips & Tricks',
    publisher: 'The Moth',
    format: 'article',
    description:
      'Get ideas for shaping a personal story and sharing it with an audience.',
    url: 'https://www.themoth.org/tell-your-story/storytelling-tips-tricks',
    image: require('../iomhanna/scealta-tar-eis-dorcha.png'),
    eventIds: ['StoriesAfterDark', 'ComedySpotlight', 'CinemaUncovered'],
  },
];
