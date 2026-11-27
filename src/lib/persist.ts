import { useEffect, useState } from 'react'

const PREFIX = 'the-lesson:v1:'

export function usePersistentState<T>(key: string, init: () => T) {
  const [state, setState] = useState<T>(() => {
    try {
      const raw = localStorage.getItem(PREFIX + key)
      if (raw) return JSON.parse(raw) as T
    } catch {
      /* ignore corrupt state */
    }
    return init()
  })
  useEffect(() => {
    try {
      localStorage.setItem(PREFIX + key, JSON.stringify(state))
    } catch {
      /* quota — keep in memory */
    }
  }, [key, state])
  return [state, setState] as const
}

export function resetLesson() {
  const keys: string[] = []
  for (let i = 0; i < localStorage.length; i++) {
    const k = localStorage.key(i)
    if (k && k.startsWith('the-lesson')) keys.push(k)
  }
  keys.forEach((k) => localStorage.removeItem(k))
  window.location.assign(import.meta.env.BASE_URL)
}

export function parseIndex(text: string): number | null {
  const cleaned = text.trim().replace(/,/g, '.')
  if (!cleaned) return null
  const n = Number.parseFloat(cleaned)
  if (!Number.isFinite(n) || n < 0 || n > 54) return null
  return Math.round(n * 10) / 10
}
