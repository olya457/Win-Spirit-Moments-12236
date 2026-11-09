import { events, eventTemplates } from './events';
import { startsAt } from '../utils/date';
export const questions = [
  {
    title: 'What kind of evening are you in the mood for?',
    options: [
      'Calm and relaxing',
      'Fun and full of laughter',
      'Atmospheric and inspiring',
      'Creative and hands-on',
    ],
  },
  {
    title: 'What would you most like to experience?',
    options: [
      'Live music and expressive performances',
      'Games, challenges, and friendly competition',
      'Films, stories, and new perspectives',
      'Making something with my own hands',
    ],
  },
  {
    title: 'How involved would you like to be?',
    options: [
      'Just sit back and enjoy',
      'Join a conversation and share my thoughts',
      'Play, guess, and take on challenges',
      'Create, experiment, and learn a technique',
    ],
  },
  {
    title: 'Which atmosphere appeals to you most?',
    options: [
      'Warm lighting and gentle acoustic sounds',
      'A lively room with shared laughs and conversation',
      'A moody stage with jazz or electronic sounds',
      'A welcoming workshop with materials ready to use',
    ],
  },
  {
    title: 'What pace would suit you tonight?',
    options: [
      'Slow and unhurried',
      'A comfortable mix of activity and breaks',
      'Upbeat and energetic',
      'Focused, with time to explore an idea',
    ],
  },
  {
    title: 'What would make the evening memorable?',
    options: [
      'A performance that gives me goosebumps',
      'A funny moment or a shared challenge',
      'A story or idea that stays with me',
      'Something I created and can take home',
    ],
  },
];
const scores: Record<number, number>[][] = [
  [
    { 0: 3, 5: 2, 2: 2 },
    { 10: 3, 1: 2, 6: 2 },
    { 2: 3, 11: 2, 4: 2, 8: 2 },
    { 3: 3, 7: 3 },
  ],
  [
    { 0: 3, 2: 3, 5: 3, 9: 3, 11: 3 },
    { 1: 3, 6: 3 },
    { 4: 3, 8: 3 },
    { 3: 3, 7: 3 },
  ],
  [
    { 0: 3, 2: 3, 5: 3, 10: 3, 11: 3, 9: 2 },
    { 4: 3, 8: 3, 3: 1 },
    { 1: 3, 6: 3, 9: 1 },
    { 3: 3, 7: 3 },
  ],
  [
    { 0: 3, 5: 2, 8: 1 },
    { 10: 3, 1: 2, 6: 2, 9: 1 },
    { 2: 3, 11: 3, 5: 1, 9: 1 },
    { 3: 3, 7: 3 },
  ],
  [
    { 0: 3, 2: 2, 5: 2, 8: 2 },
    { 6: 3, 1: 2, 10: 2, 3: 2, 4: 2 },
    { 9: 3, 11: 3, 10: 2, 1: 1 },
    { 7: 3, 3: 2, 4: 2, 8: 2 },
  ],
  [
    { 5: 3, 0: 2, 2: 2, 9: 2, 11: 2 },
    { 10: 3, 1: 3, 6: 3 },
    { 4: 3, 8: 3 },
    { 7: 3, 3: 3 },
  ],
];
export const explanations = [
  'A relaxed acoustic evening to help you slow down and unwind.',
  'A lively quiz night for your curious and competitive side.',
  'An atmospheric jazz session for an evening immersed in music.',
  'A relaxed creative session with room to experiment and connect.',
  'Fresh cinematic perspectives followed by thoughtful conversation.',
  'Expressive live vocals for a night of memorable performances.',
  'Friendly games and shared challenges in an easygoing setting.',
  'A guided painting experience with something personal to take home.',
  'An intimate storytelling evening filled with memorable perspectives.',
  'Live percussion and energetic rhythms to lift your evening.',
  'A lively comedy night filled with shared laughs.',
  'Atmospheric synth sounds and electronic rhythms in an intimate setting.',
];
export function recommend(answers: number[], now = Date.now()) {
  if (answers.length !== 6 || answers.some(a => a < 0 || a > 3)) return [];
  const ranked = eventTemplates
    .map((template, index) => ({
      event: events.find(
        event =>
          (event.seriesId ?? event.id) === template.id && startsAt(event) > now,
      ),
      index,
    }))
    .filter(
      (item): item is { event: (typeof events)[number]; index: number } =>
        !!item.event,
    )
    .map(({ event, index }) => ({
      event,
      index,
      score: answers.reduce(
        (sum, answer, q) => sum + (scores[q][answer][index] ?? 0),
        0,
      ),
    }))
    .filter(item => startsAt(item.event) > now)
    .sort(
      (a, b) =>
        b.score - a.score ||
        (scores[1][answers[1]][b.index] ?? 0) -
          (scores[1][answers[1]][a.index] ?? 0) ||
        (scores[5][answers[5]][b.index] ?? 0) -
          (scores[5][answers[5]][a.index] ?? 0) ||
        startsAt(a.event) - startsAt(b.event),
    );
  return ranked.filter(
    (item, index) =>
      index === 0 || (index === 1 && ranked[0].score - item.score <= 2),
  );
}
