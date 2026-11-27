import { createContext, useCallback, useContext, useMemo, type ReactNode } from 'react'
import { resetLesson, usePersistentState } from '../lib/persist'
import type { IndexSource, LessonState, MissId } from '../types'

const INITIAL: LessonState = {
  onboarded: false,
  indexText: '',
  indexValue: null,
  indexSource: null,
  misses: [],
  savedVideos: [],
  savedBooks: [],
  savedCoaches: [],
}

type Ctx = {
  state: LessonState
  completeOnboarding: (next: {
    indexText: string
    indexValue: number | null
    indexSource: IndexSource
    misses: MissId[]
  }) => void
  updateIndex: (indexText: string, indexValue: number | null, indexSource: IndexSource) => void
  updateMisses: (misses: MissId[]) => void
  toggleVideo: (id: string) => void
  toggleBook: (id: string) => void
  toggleCoach: (id: string) => void
  reset: () => void
}

const AppStateContext = createContext<Ctx | null>(null)

export function AppStateProvider({ children }: { children: ReactNode }) {
  const [state, setState] = usePersistentState<LessonState>('state', () => INITIAL)

  const completeOnboarding: Ctx['completeOnboarding'] = useCallback((next) => {
    setState((s) => ({
      ...s,
      onboarded: true,
      indexText: next.indexText,
      indexValue: next.indexValue,
      indexSource: next.indexSource,
      misses: next.misses,
    }))
  }, [setState])

  const updateIndex: Ctx['updateIndex'] = useCallback((indexText, indexValue, indexSource) => {
    setState((s) => ({ ...s, indexText, indexValue, indexSource }))
  }, [setState])

  const updateMisses: Ctx['updateMisses'] = useCallback((misses) => {
    setState((s) => ({ ...s, misses }))
  }, [setState])

  const toggleVideo = useCallback((id: string) => {
    setState((s) => ({
      ...s,
      savedVideos: s.savedVideos.includes(id)
        ? s.savedVideos.filter((x) => x !== id)
        : [...s.savedVideos, id],
    }))
  }, [setState])

  const toggleBook = useCallback((id: string) => {
    setState((s) => ({
      ...s,
      savedBooks: s.savedBooks.includes(id)
        ? s.savedBooks.filter((x) => x !== id)
        : [...s.savedBooks, id],
    }))
  }, [setState])

  const toggleCoach = useCallback((id: string) => {
    setState((s) => ({
      ...s,
      savedCoaches: s.savedCoaches.includes(id)
        ? s.savedCoaches.filter((x) => x !== id)
        : [...s.savedCoaches, id],
    }))
  }, [setState])

  const reset = useCallback(() => resetLesson(), [])

  const value = useMemo(
    () => ({
      state,
      completeOnboarding,
      updateIndex,
      updateMisses,
      toggleVideo,
      toggleBook,
      toggleCoach,
      reset,
    }),
    [state, completeOnboarding, updateIndex, updateMisses, toggleVideo, toggleBook, toggleCoach, reset],
  )

  return <AppStateContext.Provider value={value}>{children}</AppStateContext.Provider>
}

export function useAppState() {
  const ctx = useContext(AppStateContext)
  if (!ctx) throw new Error('useAppState must be used within AppStateProvider')
  return ctx
}
