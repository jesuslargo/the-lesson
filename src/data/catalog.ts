import type { Book, CategoryId, Coach, MissId, Video } from '../types'

export const CATEGORIES: { id: CategoryId; label: string; blurb: string }[] = [
  { id: 'driving', label: 'Driving', blurb: 'Tee shots, the slice, the hook, and adding reliable distance.' },
  { id: 'irons', label: 'Irons', blurb: 'Clean contact — less fat, less thin, more greens.' },
  { id: 'chipping', label: 'Chipping', blurb: 'Simple shots around the green that stop the big numbers.' },
  { id: 'putting', label: 'Putting', blurb: 'Start line, speed, and fewer three-putts.' },
  { id: 'mental', label: 'Thinking the game', blurb: 'Strategy, expectations, and how to practice so it shows up on the course.' },
]

export const MISSES: { id: MissId; label: string; hint: string; category: CategoryId }[] = [
  { id: 'slice', label: 'A slice', hint: 'The ball curves hard to the right (for a right-handed player).', category: 'driving' },
  { id: 'hook', label: 'A hook', hint: 'The ball curves hard to the left (for a right-handed player).', category: 'driving' },
  { id: 'short_tee', label: 'Short off the tee', hint: 'The drive does not go far enough, or you have to leave the driver in the bag.', category: 'driving' },
  { id: 'fat_irons', label: 'Heavy irons', hint: 'You hit the ground before the ball.', category: 'irons' },
  { id: 'thin_irons', label: 'Thin irons', hint: 'You catch the ball on the equator and it flies low.', category: 'irons' },
  { id: 'chunked_chips', label: 'Chunked chips', hint: 'The club digs, and the ball goes nowhere.', category: 'chipping' },
  { id: 'three_putts', label: 'Three-putts', hint: 'Too many holes take three (or more) putts.', category: 'putting' },
  { id: 'decisions', label: 'Poor decisions', hint: 'You aim at trouble, pick the wrong club, or get ahead of yourself.', category: 'mental' },
]

export const COACHES: Coach[] = [
  {
    id: 'gankas',
    name: 'George Gankas',
    summary:
      'A well-known online swing teacher, featured here as a partner-style example. His lessons focus on a taller setup, a free-flowing turn, and speed that still stays in control.',
    bestFor: 'Swing structure, speed, and understanding a hook or a slice.',
    categories: ['driving', 'irons'],
    featured: true,
    links: [
      { label: 'YouTube', href: 'https://www.youtube.com/@GeorgeGankasGolf', platform: 'youtube' },
      { label: 'Instagram', href: 'https://www.instagram.com/georgegankasgolf/', platform: 'instagram' },
      { label: 'TikTok', href: 'https://www.tiktok.com/@georgegankasgolf', platform: 'tiktok' },
      { label: 'georgegankas.golf', href: 'https://www.georgegankas.golf', platform: 'web' },
    ],
  },
  {
    id: 'maude',
    name: 'Danny Maude',
    summary: 'Calm, clear swing-fix lessons aimed at club golfers who want one thing to work on, not a pile of tips.',
    bestFor: 'Straightforward swing fixes for mid-handicappers.',
    categories: ['driving', 'irons'],
    links: [{ label: 'YouTube', href: 'https://www.youtube.com/@DannyMaude', platform: 'youtube' }],
  },
  {
    id: 'meandmygolf',
    name: 'Me and My Golf',
    summary: 'Andy Proudman and Piers Ward, two PGA professionals known for structured practice plans rather than one-off tips.',
    bestFor: 'Step-by-step programs you can take to the range.',
    categories: ['driving', 'irons', 'chipping', 'putting'],
    links: [{ label: 'YouTube', href: 'https://www.youtube.com/@MeandMyGolf', platform: 'youtube' }],
  },
  {
    id: 'chrisryan',
    name: 'Chris Ryan Golf',
    summary: 'Lessons filmed with real students — useful if you want to see a common miss get sorted in real time.',
    bestFor: 'Iron strike, driving, and fixing common faults.',
    categories: ['driving', 'irons', 'chipping', 'putting'],
    links: [{ label: 'YouTube', href: 'https://www.youtube.com/@ChrisRyanGolf', platform: 'youtube' }],
  },
  {
    id: 'shortgame',
    name: 'Mr. Short Game',
    summary: 'Short-game instruction around the green: chips, pitches, and bunker play, explained simply.',
    bestFor: 'Chipping and the shots that save a hole.',
    categories: ['chipping'],
    links: [
      { label: 'YouTube', href: 'https://www.youtube.com/@MrShortGame', platform: 'youtube' },
      { label: 'Instagram', href: 'https://www.instagram.com/mrshortgame/', platform: 'instagram' },
      { label: 'mrshortgame.com', href: 'https://www.mrshortgame.com/', platform: 'web' },
    ],
  },
  {
    id: 'sidekick',
    name: 'Golf Sidekick',
    summary: 'Course management and how to think your way to a lower score, including beginner-friendly “break 100” style series.',
    bestFor: 'Strategy, targets, and thinking the game.',
    categories: ['mental'],
    links: [{ label: 'YouTube', href: 'https://www.youtube.com/@GolfSidekick', platform: 'youtube' }],
  },
  {
    id: 'cogorno',
    name: 'Eric Cogorno',
    summary: 'Clear lessons on what to work on, why it matters, and how to practice it — swing, short game, and strategy.',
    bestFor: 'Understanding your swing and practicing with a purpose.',
    categories: ['driving', 'irons', 'chipping', 'putting', 'mental'],
    links: [{ label: 'YouTube', href: 'https://www.youtube.com/@cogornogolf', platform: 'youtube' }],
  },
]

export const VIDEOS: Video[] = [
  {
    id: 'gankas-slice',
    title: 'Understanding the slice',
    coachId: 'gankas',
    category: 'driving',
    misses: ['slice'],
    level: 'any',
    href: 'https://www.youtube.com/watch?v=916JRk7mqaE',
    platform: 'youtube',
    why: 'A clear look at why the ball curves, before you pile on swing thoughts.',
  },
  {
    id: 'gankas-hook',
    title: 'Why you hook the golf ball',
    coachId: 'gankas',
    category: 'driving',
    misses: ['hook'],
    level: 'any',
    href: 'https://www.youtube.com/watch?v=9iwVP4_SjU4',
    platform: 'youtube',
    why: 'Clubface, path, and rotation — the same pieces as a slice, the other way around.',
  },
  {
    id: 'gankas-setup',
    title: 'Find your setup',
    coachId: 'gankas',
    category: 'driving',
    misses: ['short_tee', 'slice', 'hook'],
    level: 'any',
    href: 'https://www.youtube.com/watch?v=P5IKMaesU94',
    platform: 'youtube',
    why: 'A repeatable setup is the start of speed and control.',
  },
  {
    id: 'gankas-structure',
    title: 'Improve the structure of your swing',
    coachId: 'gankas',
    category: 'irons',
    misses: ['short_tee', 'fat_irons', 'thin_irons'],
    level: 'mid',
    href: 'https://www.youtube.com/watch?v=eeX9we9HGOo',
    platform: 'youtube',
    why: 'For players who already play, and want a more reliable pattern.',
  },
  {
    id: 'maude-channel',
    title: 'Swing-fix lessons with Danny Maude',
    coachId: 'maude',
    category: 'driving',
    misses: ['slice', 'hook', 'fat_irons', 'thin_irons'],
    level: 'mid',
    href: 'https://www.youtube.com/@DannyMaude',
    platform: 'youtube',
    why: 'One clear fix at a time — a good next stop after you know your miss.',
  },
  {
    id: 'chrisryan-channel',
    title: 'Lessons with real students',
    coachId: 'chrisryan',
    category: 'irons',
    misses: ['fat_irons', 'thin_irons', 'slice'],
    level: 'any',
    href: 'https://www.youtube.com/@ChrisRyanGolf',
    platform: 'youtube',
    why: 'Watch someone with a familiar miss get a simple drill.',
  },
  {
    id: 'mmg-channel',
    title: 'Structured practice with Me and My Golf',
    coachId: 'meandmygolf',
    category: 'irons',
    misses: ['fat_irons', 'thin_irons', 'chunked_chips', 'three_putts', 'slice'],
    level: 'beginner',
    href: 'https://www.youtube.com/@MeandMyGolf',
    platform: 'youtube',
    why: 'Programs you can follow, not a new tip every time you open the app.',
  },
  {
    id: 'shortgame-channel',
    title: 'Short-game lessons with Mr. Short Game',
    coachId: 'shortgame',
    category: 'chipping',
    misses: ['chunked_chips'],
    level: 'any',
    href: 'https://www.youtube.com/@MrShortGame',
    platform: 'youtube',
    why: 'The shots around the green that stop a hole from getting away from you.',
  },
  {
    id: 'sidekick-mgmt',
    title: 'How to learn course management',
    coachId: 'sidekick',
    category: 'mental',
    misses: ['decisions', 'slice', 'short_tee'],
    level: 'beginner',
    href: 'https://www.youtube.com/watch?v=Lc_glHGT09A',
    platform: 'youtube',
    why: 'A lower score often starts with where you aim, not a new swing.',
  },
  {
    id: 'sidekick-grail',
    title: 'The holy grail of course management',
    coachId: 'sidekick',
    category: 'mental',
    misses: ['decisions'],
    level: 'mid',
    href: 'https://www.youtube.com/watch?v=dbFu871N2jE',
    platform: 'youtube',
    why: 'A deeper look at playing the hole you have, not the hole you wish you had.',
  },
  {
    id: 'cogorno-channel',
    title: 'Practice with a purpose',
    coachId: 'cogorno',
    category: 'mental',
    misses: ['three_putts', 'fat_irons', 'decisions'],
    level: 'any',
    href: 'https://www.youtube.com/@cogornogolf',
    platform: 'youtube',
    why: 'What to work on, why it matters, and how to practice it.',
  },
  {
    id: 'cogorno-putting',
    title: 'Putting and short-game lessons',
    coachId: 'cogorno',
    category: 'putting',
    misses: ['three_putts'],
    level: 'any',
    href: 'https://www.youtube.com/@cogornogolf',
    platform: 'youtube',
    why: 'Speed and start line — the two things that cut down three-putts.',
  },
]

export const BOOKS: Book[] = [
  {
    id: 'four-foundations',
    title: 'The Four Foundations of Golf',
    subtitle: 'How to Build a Game That Lasts a Lifetime',
    author: 'Jon Sherman',
    href: 'https://www.amazon.com/Four-Foundations-Golf-Build-Lifetime/dp/B0B3RYB7ZF',
    storeLabel: 'Amazon',
    blurb:
      'Expectation management, strategy, practice, and the mental game — a blueprint for getting better without chasing a new swing tip every week. Also on Audible, read by the author.',
    levels: ['beginner', 'mid', 'low'],
  },
  {
    id: 'winning-golf',
    title: 'The Foundations of Winning Golf',
    subtitle: 'A Guide to Competition for Players of All Levels',
    author: 'Jon Sherman',
    href: 'https://www.amazon.com/Foundations-Winning-Golf-Competition-Players/dp/B0CY24TF46',
    storeLabel: 'Amazon',
    blurb:
      'The follow-up: how to compete in matches and club events, stay calm under pressure, and enjoy the hard parts. Best once the first book’s foundations are in place.',
    levels: ['mid', 'low'],
  },
  {
    id: 'practice-manual',
    title: 'The Practice Manual',
    subtitle: 'The Ultimate Guide for Golfers',
    author: 'Adam Young',
    href: 'https://www.adamyounggolf.com/book/',
    storeLabel: 'Adam Young Golf',
    blurb:
      'How to practice so it transfers to the course — less mindless range balls, more skill. A natural companion to a weekly plan.',
    levels: ['beginner', 'mid', 'low'],
  },
]

export function coachById(id: string) {
  return COACHES.find((c) => c.id === id)
}

export function videoById(id: string) {
  return VIDEOS.find((v) => v.id === id)
}

export function bookById(id: string) {
  return BOOKS.find((b) => b.id === id)
}

export function categoryById(id: CategoryId) {
  return CATEGORIES.find((c) => c.id === id)
}

export function missById(id: MissId) {
  return MISSES.find((m) => m.id === id)
}
