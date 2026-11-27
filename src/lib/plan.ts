import { BOOKS, MISSES, VIDEOS, missById } from '../data/catalog'
import type { Book, Level, MissId, Video } from '../types'

export type BuiltPlan = {
  level: Level
  focusMiss: MissId | null
  headline: string
  reason: string
  videos: Video[]
  books: Book[]
}

const MISS_PRIORITY: MissId[] = [
  'three_putts',
  'chunked_chips',
  'fat_irons',
  'slice',
  'thin_irons',
  'short_tee',
  'hook',
  'decisions',
]

const HEADLINES: Record<MissId, string> = {
  slice: 'Straighten the slice',
  hook: 'Tame the hook',
  short_tee: 'A more reliable tee shot',
  fat_irons: 'Cleaner iron contact',
  thin_irons: 'Stop thinning irons',
  chunked_chips: 'Crisper chips',
  three_putts: 'Cut down three-putts',
  decisions: 'Play the hole you’re on',
}

const FOCUS_REASONS: Record<MissId, string> = {
  slice: 'You said the slice is getting in the way.',
  hook: 'You said the hook is getting in the way.',
  short_tee: 'You said distance off the tee is getting in the way.',
  fat_irons: 'You said heavy iron contact is getting in the way.',
  thin_irons: 'You said thin irons are getting in the way.',
  chunked_chips: 'You said chunked chips are getting in the way.',
  three_putts: 'You said three-putts are getting in the way.',
  decisions: 'You said course decisions are getting in the way.',
}

export function levelFromIndex(indexValue: number | null): Level {
  if (indexValue === null || indexValue >= 20) return 'beginner'
  if (indexValue >= 10) return 'mid'
  return 'low'
}

export function levelLabel(level: Level, indexValue: number | null): string {
  if (indexValue === null) return 'Getting started'
  if (level === 'beginner') return `Index ${trimIndex(indexValue)} · building a foundation`
  if (level === 'mid') return `Index ${trimIndex(indexValue)} · mid-handicap plan`
  return `Index ${trimIndex(indexValue)} · sharpening the game`
}

export function trimIndex(n: number): string {
  return Number.isInteger(n) ? String(n) : n.toFixed(1)
}

function ranks(misses: MissId[]): MissId[] {
  return [...misses].sort((a, b) => MISS_PRIORITY.indexOf(a) - MISS_PRIORITY.indexOf(b))
}

function levelFits(itemLevel: Level, userLevel: Level) {
  return itemLevel === 'any' || itemLevel === userLevel
}

function scoreForMiss(video: Video, miss: MissId, level: Level, used: Set<string>) {
  if (used.has(video.id) || !video.misses.includes(miss)) return -1
  const category = missById(miss)?.category
  let score = 0
  if (category && video.category === category) score += 8
  if (levelFits(video.level, level)) score += 4
  else if (video.level === 'any') score += 3
  // Prefer a focused clip over a catch-all channel link.
  score += Math.max(0, 4 - video.misses.length)
  return score
}

function scoreVideo(video: Video, misses: MissId[], level: Level, used: Set<string>) {
  if (used.has(video.id)) return -1
  const missHit = video.misses.filter((m) => misses.includes(m)).length
  if (missHit === 0 && video.category !== 'mental') return -1
  const levelHit = levelFits(video.level, level) ? 3 : video.level === 'any' ? 2 : 0
  return missHit * 2 + levelHit
}

export function buildPlan(indexValue: number | null, misses: MissId[]): BuiltPlan {
  const level = levelFromIndex(indexValue)
  const selected = ranks(misses)
  const focusMiss = selected[0] ?? 'decisions'
  const workingMisses = selected.length ? selected : (['decisions'] as MissId[])

  const used = new Set<string>()
  const videos: Video[] = []

  const takeBest = (pool: Video[], scorer: (video: Video) => number) => {
    let best: Video | null = null
    let bestScore = -1
    for (const video of pool) {
      const s = scorer(video)
      if (s > bestScore) {
        best = video
        bestScore = s
      }
    }
    if (best && bestScore >= 0) {
      used.add(best.id)
      videos.push(best)
    }
  }

  // Primary miss first, then a second miss if they picked one, then thinking-the-game.
  takeBest(VIDEOS, (v) => scoreForMiss(v, focusMiss, level, used))

  const second = workingMisses[1]
  if (second) takeBest(VIDEOS, (v) => scoreForMiss(v, second, level, used))

  takeBest(VIDEOS.filter((v) => v.category === 'mental'), (v) => scoreVideo(v, workingMisses, level, used))

  const fillScore = (v: Video) => scoreVideo(v, workingMisses, level, used)
  if (videos.length < 3) takeBest(VIDEOS.filter((v) => v.coachId === 'gankas'), fillScore)
  if (videos.length < 3) takeBest(VIDEOS, fillScore)

  const books: Book[] = []
  const foundations = BOOKS.find((b) => b.id === 'four-foundations')
  const winning = BOOKS.find((b) => b.id === 'winning-golf')
  const practice = BOOKS.find((b) => b.id === 'practice-manual')

  if (level === 'low') {
    if (winning) books.push(winning)
    if (foundations) books.push(foundations)
  } else {
    if (foundations) books.push(foundations)
    if (practice) books.push(practice)
    if (level === 'mid' && winning && books.length < 2) books.push(winning)
  }

  const other = selected
    .slice(1)
    .map((id) => missById(id)?.label.toLowerCase())
  const reasonParts = [
    FOCUS_REASONS[focusMiss] ?? 'Start with how you think your way around the course.',
  ]
  if (indexValue === null) {
    reasonParts.push('No index yet, so this plan stays foundational — you can type a GHIN number anytime.')
  } else if (level === 'beginner') {
    reasonParts.push(`At ${trimIndex(indexValue)}, a simple plan beats collecting more tips.`)
  } else if (level === 'mid') {
    reasonParts.push(`At ${trimIndex(indexValue)}, one miss at a time will move the number more than a new swing thought.`)
  } else {
    reasonParts.push(`At ${trimIndex(indexValue)}, the work is sharper: fewer holes given away, and a sturdier competitive mind.`)
  }
  if (other.filter(Boolean).length) {
    reasonParts.push(`We’ll also keep ${other.filter(Boolean).join(' and ')} in the mix.`)
  }

  return {
    level,
    focusMiss,
    headline: HEADLINES[focusMiss],
    reason: reasonParts.join(' '),
    videos,
    books: books.slice(0, 2),
  }
}

export function missLabelList(misses: MissId[]): string {
  return misses
    .map((id) => MISSES.find((m) => m.id === id)?.label)
    .filter(Boolean)
    .join(', ')
}
