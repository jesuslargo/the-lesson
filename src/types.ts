export type CategoryId = 'driving' | 'irons' | 'chipping' | 'putting' | 'mental'

export type MissId =
  | 'slice'
  | 'hook'
  | 'short_tee'
  | 'fat_irons'
  | 'thin_irons'
  | 'chunked_chips'
  | 'three_putts'
  | 'decisions'

export type Level = 'beginner' | 'mid' | 'low' | 'any'

export type Platform = 'youtube' | 'instagram' | 'tiktok' | 'web' | 'amazon'

export type CoachLink = {
  label: string
  href: string
  platform: Platform
}

export type Coach = {
  id: string
  name: string
  summary: string
  bestFor: string
  categories: CategoryId[]
  links: CoachLink[]
  featured?: boolean
}

export type Video = {
  id: string
  title: string
  coachId: string
  category: CategoryId
  misses: MissId[]
  level: Level
  href: string
  platform: Platform
  why: string
}

export type Book = {
  id: string
  title: string
  subtitle: string
  author: string
  href: string
  storeLabel: string
  blurb: string
  levels: Level[]
}

export type IndexSource = 'ghin' | 'estimate' | null

export type LessonState = {
  onboarded: boolean
  indexText: string
  indexValue: number | null
  indexSource: IndexSource
  misses: MissId[]
  savedVideos: string[]
  savedBooks: string[]
  savedCoaches: string[]
}
