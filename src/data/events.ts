import { ImageSourcePropType } from 'react-native';
export type Event = {
  id: string;
  seriesId?: string;
  name: string;
  date: string;
  time: string;
  price: string;
  schedule: { time: string; title: string }[];
  description: string[];
  image: ImageSourcePropType;
};
export const eventTemplates: Event[] = [
  {
    id: 'AcousticAfterglow',
    name: 'Acoustic Afterglow',
    date: '2026-11-03',
    time: '19:00',
    price: '$15–$30',
    schedule: [
      { time: '18:30', title: 'Doors Open' },
      { time: '19:00', title: 'Welcome & Artist Introduction' },
      { time: '19:15', title: 'First Acoustic Set' },
      { time: '20:00', title: 'Buffet Break' },
      { time: '20:30', title: 'Second Acoustic Set' },
      { time: '21:15', title: 'Closing Session' },
    ],
    description: [
      'Settle into an evening of acoustic music in the intimate atmosphere of Eventful Moments. Local performers bring together warm vocals, gentle guitar melodies, and familiar songs with a fresh interpretation. The seated format gives you space to relax and enjoy every performance.',
      'The evening includes two live sets separated by a break for snacks and drinks. Come with someone special, gather a few friends, or enjoy a quiet night on your own. Expect an easygoing experience built around good music and a welcoming atmosphere.',
    ],
    image: require('../iomhanna/acoustic-solas-iar.png'),
  },
  {
    id: 'QuizAndConnect',
    name: 'Quiz & Connect',
    date: '2026-11-04',
    time: '19:30',
    price: '$10–$20',
    schedule: [
      { time: '19:00', title: 'Doors Open & Team Registration' },
      { time: '19:30', title: 'Welcome & Rules' },
      { time: '19:45', title: 'General Knowledge Round' },
      { time: '20:20', title: 'Music & Picture Rounds' },
      { time: '20:55', title: 'Final Challenge' },
      { time: '21:25', title: 'Results & Closing' },
    ],
    description: [
      'Bring your curiosity to a social quiz night filled with unexpected questions and friendly competition. Teams work through rounds covering general knowledge, music, films, and visual puzzles. The host keeps the pace lively while making the rules easy to follow.',
      'Arrive with a team or join other individual guests before the first round begins. There is time between rounds to compare answers, order refreshments, and get to know your teammates. You do not need expert knowledge to enjoy the challenge and contribute a surprising answer.',
    ],
    image: require('../iomhanna/trath-na-gceist-agus-nasc.png'),
  },
  {
    id: 'MidnightJazz',
    name: 'Midnight Jazz',
    date: '2026-11-06',
    time: '20:00',
    price: '$20–$40',
    schedule: [
      { time: '19:30', title: 'Doors Open' },
      { time: '20:00', title: 'Welcome & Band Introduction' },
      { time: '20:15', title: 'Opening Jazz Set' },
      { time: '21:00', title: 'Intermission' },
      { time: '21:30', title: 'Improvisation Set' },
      { time: '22:15', title: 'Final Number & Closing' },
    ],
    description: [
      'Experience the rich sound of live jazz in a softly lit evening setting. A small ensemble moves between familiar standards, mellow arrangements, and expressive improvisation. Purple and blue lighting creates an intimate backdrop while the musicians take center stage.',
      'Two live sets give the evening a relaxed rhythm with an intermission for refreshments. The seated setting suits a date, a small gathering, or a solo visit focused on music. Let the changing melodies carry you through an atmospheric night at Eventful Moments.',
    ],
    image: require('../iomhanna/snagcheol-mean-oiche.png'),
  },
  {
    id: 'CreativeSocial',
    name: 'Creative Social',
    date: '2026-11-07',
    time: '18:30',
    price: '$12–$25',
    schedule: [
      { time: '18:00', title: 'Doors Open' },
      { time: '18:30', title: 'Welcome & Materials Introduction' },
      { time: '18:45', title: 'Guided Creative Warm-Up' },
      { time: '19:15', title: 'Personal Project Session' },
      { time: '20:00', title: 'Refreshment Break' },
      { time: '20:20', title: 'Finishing Touches & Sharing' },
    ],
    description: [
      'Take a break from your usual routine with an evening of simple creative activities. A host introduces an approachable mixed-media project using paper, color, and collage materials. No previous experience is needed, and all essential materials are provided.',
      'Follow the suggested theme or develop your own idea at a comfortable pace. There is time to chat, enjoy refreshments, and exchange inspiration with other guests. Leave with a small finished artwork and a memory of making something yourself.',
    ],
    image: require('../iomhanna/sosialta-cruthaitheach.png'),
  },
  {
    id: 'CinemaUncovered',
    name: 'Cinema Uncovered',
    date: '2026-11-10',
    time: '19:00',
    price: '$12–$22',
    schedule: [
      { time: '18:30', title: 'Doors Open' },
      { time: '19:00', title: 'Welcome & Film Introduction' },
      { time: '19:15', title: 'Short Film Screening' },
      { time: '20:00', title: 'Refreshment Break' },
      { time: '20:20', title: 'Hosted Film Discussion' },
      { time: '21:00', title: 'Audience Questions & Closing' },
    ],
    description: [
      'Discover a curated selection of independent short films in a comfortable seated setting. The program brings together different visual styles, characters, and perspectives around a shared theme. A brief introduction provides context while leaving the stories open to your interpretation.',
      'After the screening, join a guided conversation about the scenes and ideas that stayed with you. You are welcome to share your thoughts or simply listen to other perspectives. The evening offers an accessible way to explore cinema beyond your usual watchlist.',
    ],
    image: require('../iomhanna/pictiurlann-nochta.png'),
  },
  {
    id: 'VelvetVoices',
    name: 'Velvet Voices',
    date: '2026-11-12',
    time: '19:30',
    price: '$18–$32',
    schedule: [
      { time: '19:00', title: 'Doors Open' },
      { time: '19:30', title: 'Welcome & Performer Introductions' },
      { time: '19:45', title: 'Opening Vocal Set' },
      { time: '20:25', title: 'Buffet Break' },
      { time: '20:50', title: 'Duets & Soul Favorites' },
      { time: '21:35', title: 'Final Performance & Closing' },
    ],
    description: [
      'Enjoy an intimate live session dedicated to expressive voices and soulful arrangements. Featured singers perform a selection of soul, contemporary ballads, and stripped-back favorites. Subtle instrumental accompaniment keeps the focus on the character of each voice.',
      'The program moves from individual performances to collaborative duets during the second set. A scheduled break gives you time to order something from the buffet and enjoy the atmosphere. Choose this evening when you want emotionally engaging music in a relaxed setting.',
    ],
    image: require('../iomhanna/guthanna-veilbhit.png'),
  },
  {
    id: 'BoardGameSocial',
    name: 'Board Game Social',
    date: '2026-11-14',
    time: '18:00',
    price: '$10–$18',
    schedule: [
      { time: '17:30', title: 'Doors Open' },
      { time: '18:00', title: 'Welcome & Game Selection' },
      { time: '18:15', title: 'Rules Demonstration' },
      { time: '18:35', title: 'First Game Session' },
      { time: '19:30', title: 'Break & Group Rotation' },
      { time: '19:50', title: 'Second Game Session & Closing' },
    ],
    description: [
      'Spend an evening around the table with approachable board games and friendly company. The selection includes quick party games, cooperative challenges, and light strategy options. A host explains the rules and helps guests find a group that suits their interests.',
      'Come with friends or join a table as an individual player. Between sessions, you can switch games, meet new people, and order snacks or drinks. The focus stays on shared fun and conversation, with no previous gaming experience required.',
    ],
    image: require('../iomhanna/cluiche-boird-sosialta.png'),
  },
  {
    id: 'PaintTheNight',
    name: 'Paint the Night',
    date: '2026-11-17',
    time: '18:30',
    price: '$25–$40',
    schedule: [
      { time: '18:00', title: 'Doors Open' },
      { time: '18:30', title: 'Welcome & Materials Setup' },
      { time: '18:45', title: 'Color Mixing Demonstration' },
      { time: '19:05', title: 'Guided Painting Session' },
      { time: '20:00', title: 'Break & Individual Finishing' },
      { time: '20:40', title: 'Artwork Display & Closing' },
    ],
    description: [
      'Create your own evening-inspired painting during a guided session at Eventful Moments. An instructor demonstrates simple brush techniques, color mixing, and ways to build depth on a small canvas. Paints, brushes, and a canvas are included, so you can arrive ready to experiment.',
      'Follow the example composition or adapt its colors and shapes to your own taste. The session includes individual painting time and a break for refreshments. Take your finished canvas home as a personal reminder of the evening.',
    ],
    image: require('../iomhanna/peinteail-na-hoiche.png'),
  },
  {
    id: 'StoriesAfterDark',
    name: 'Stories After Dark',
    date: '2026-11-19',
    time: '19:00',
    price: '$12–$24',
    schedule: [
      { time: '18:30', title: 'Doors Open' },
      { time: '19:00', title: 'Welcome & Theme Introduction' },
      { time: '19:15', title: 'First Storytelling Session' },
      { time: '19:55', title: 'Refreshment Break' },
      { time: '20:20', title: 'Second Storytelling Session' },
      { time: '21:00', title: 'Audience Conversation & Closing' },
    ],
    description: [
      'Listen to an evening of live storytelling built around memorable encounters and unexpected turning points. Featured speakers share original personal stories with humor, warmth, and moments of suspense. A simple stage setting keeps attention on the storyteller and the spoken word.',
      'The program is divided into two sessions with a relaxed break between them. A short audience conversation at the end offers space for reflections and questions. This event suits anyone who enjoys human stories and an evening centered on listening.',
    ],
    image: require('../iomhanna/scealta-tar-eis-dorcha.png'),
  },
  {
    id: 'RhythmSessions',
    name: 'Rhythm Sessions',
    date: '2026-11-21',
    time: '19:30',
    price: '$18–$35',
    schedule: [
      { time: '19:00', title: 'Doors Open' },
      { time: '19:30', title: 'Welcome & Musician Introductions' },
      { time: '19:45', title: 'Opening Percussion Set' },
      { time: '20:20', title: 'Rhythm Demonstration' },
      { time: '20:45', title: 'Refreshment Break' },
      { time: '21:05', title: 'Ensemble Finale & Closing' },
    ],
    description: [
      'Explore the energy of live percussion through a performance built around rhythm and texture. Musicians combine hand drums, compact percussion instruments, and melodic accompaniment in a series of lively arrangements. Each piece introduces a different groove while keeping the evening accessible to new listeners.',
      'A short demonstration reveals how individual rhythmic patterns come together as an ensemble. Guests can join a simple seated clapping exercise or enjoy the session as listeners. The final set brings the musicians together for an energetic close.',
    ],
    image: require('../iomhanna/seisiuin-rithim.png'),
  },
  {
    id: 'ComedySpotlight',
    name: 'Comedy Spotlight',
    date: '2026-11-24',
    time: '20:00',
    price: '$15–$28',
    schedule: [
      { time: '19:30', title: 'Doors Open' },
      { time: '20:00', title: 'Host Welcome' },
      { time: '20:10', title: 'Opening Comedy Acts' },
      { time: '20:50', title: 'Buffet Break' },
      { time: '21:10', title: 'Featured Comedian' },
      { time: '21:50', title: 'Closing Remarks' },
    ],
    description: [
      'Make room for laughter with a hosted evening of live stand-up comedy. Several performers bring their own perspectives to everyday situations, relationships, and the small surprises of modern life. A welcoming host introduces each act and keeps the program moving.',
      'The lineup includes opening sets followed by a longer featured performance after the break. Reserve seats with friends or come along for a change from your regular evening plans. Expect original material, different comedic styles, and an audience ready to share a laugh.',
    ],
    image: require('../iomhanna/greann-sa-solas.png'),
  },
  {
    id: 'NeonMelodies',
    name: 'Neon Melodies',
    date: '2026-11-27',
    time: '19:30',
    price: '$18–$34',
    schedule: [
      { time: '19:00', title: 'Doors Open' },
      { time: '19:30', title: 'Welcome & Artist Introduction' },
      { time: '19:45', title: 'Opening Electronic Set' },
      { time: '20:25', title: 'Refreshment Break' },
      { time: '20:50', title: 'Live Synth Session' },
      { time: '21:40', title: 'Closing Track & Farewell' },
    ],
    description: [
      'Step into an atmospheric evening of live electronic music and melodic synth arrangements. A featured artist combines keyboards, compact electronic instruments, and layered beats in a carefully paced performance. Restrained purple, pink, and blue lighting complements the sound without overwhelming the room.',
      'The first set introduces softer textures before the second session builds toward brighter rhythms. The event uses a seated concert format, making it easy to settle in and focus on the music. Enjoy a distinctive night that balances electronic energy with the intimate atmosphere of Eventful Moments.',
    ],
    image: require('../iomhanna/fonn-neon.png'),
  },
];

export const scheduleEnd = '2027-05-09';
export const repeatDays = 28;
export const events: Event[] = eventTemplates
  .flatMap(template => {
    const occurrences: Event[] = [];
    const date = new Date(`${template.date}T12:00:00`);
    while (true) {
      const key = `${date.getFullYear()}-${String(date.getMonth() + 1).padStart(
        2,
        '0',
      )}-${String(date.getDate()).padStart(2, '0')}`;
      if (key > scheduleEnd) break;
      occurrences.push({
        ...template,
        seriesId: template.id,
        date: key,
        id: key === template.date ? template.id : `${template.id}:${key}`,
      });
      date.setDate(date.getDate() + repeatDays);
    }
    return occurrences;
  })
  .sort((a, b) => `${a.date}T${a.time}`.localeCompare(`${b.date}T${b.time}`));
