import { ImageSourcePropType } from 'react-native';
export type Resource = {
  id: string;
  title: string;
  publisher: string;
  description: string;
  url: string;
  image: ImageSourcePropType;
  eventIds: string[];
};
export const resources: Resource[] = [
  {
    id: 'jazz',
    title: 'Explore the world of jazz',
    publisher: 'Herbie Hancock Institute of Jazz',
    description:
      'Explore a library of jazz resources before your next live music evening.',
    url: 'https://www.jazzinamerica.org/jazzresources',
    image: require('../assets/midnight-jazz.png'),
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
    description:
      'Discover painting techniques to inspire your next creative session.',
    url: 'https://www.nga.gov/educational-resources/explore-basics-painting',
    image: require('../assets/paint-the-night.png'),
    eventIds: ['PaintTheNight', 'CreativeSocial'],
  },
  {
    id: 'storytelling',
    title: 'Storytelling Tips & Tricks',
    publisher: 'The Moth',
    description:
      'Get ideas for shaping a personal story and sharing it with an audience.',
    url: 'https://www.themoth.org/tell-your-story/storytelling-tips-tricks',
    image: require('../assets/stories-after-dark.png'),
    eventIds: ['StoriesAfterDark', 'ComedySpotlight', 'CinemaUncovered'],
  },
];
