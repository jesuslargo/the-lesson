import { useMemo, useState } from 'react'
import { Link } from 'react-router-dom'
import { MISSES } from '../data/catalog'
import { useAppState } from '../context/AppState'
import { parseIndex } from '../lib/persist'
import { trimIndex } from '../lib/plan'
import type { MissId } from '../types'

export function YouPage() {
  const { state, updateIndex, updateMisses, reset } = useAppState()
  const [indexText, setIndexText] = useState(
    state.indexSource === 'ghin' ? state.indexText : state.indexValue !== null ? String(state.indexValue) : '',
  )
  const [savedNote, setSavedNote] = useState('')
  const parsed = useMemo(() => parseIndex(indexText), [indexText])

  const saveIndex = () => {
    if (parsed === null) {
      setSavedNote('Type a number between 0 and 54, like 18.4.')
      return
    }
    updateIndex(indexText.trim(), parsed, 'ghin')
    setSavedNote(`Saved. Your plan now uses ${trimIndex(parsed)}.`)
  }

  const toggleMiss = (id: MissId) => {
    const next = state.misses.includes(id)
      ? state.misses.filter((m) => m !== id)
      : [...state.misses, id]
    if (next.length === 0) return
    updateMisses(next)
  }

  return (
    <div className="bg-paper min-h-dvh px-5 pt-8 pb-6 safe-top">
      <h1 className="font-serif text-[36px] leading-tight text-ink">You</h1>
      <p className="mt-2 text-[17px] leading-relaxed text-ink-soft">
        Your index and misses shape the plan. Change them anytime.
      </p>

      <section className="mt-8">
        <h2 className="font-serif text-[24px] text-ink">GHIN index</h2>
        <p className="mt-1 text-[15px] text-ink-soft">
          Typed in by hand. Official GHIN sync is not in this prototype.
          {state.indexSource === 'estimate' && state.indexValue !== null
            ? ` You’re currently on an estimate of ${trimIndex(state.indexValue)}.`
            : null}
        </p>
        <label className="block mt-4">
          <span className="text-[16px] font-medium text-ink">Index</span>
          <input
            inputMode="decimal"
            value={indexText}
            onChange={(e) => {
              setIndexText(e.target.value)
              setSavedNote('')
            }}
            placeholder="18.4"
            className="mt-2 block w-full min-h-14 rounded-2xl bg-paper-2 px-4 text-[22px] text-ink outline-none border border-transparent focus:border-olive"
            autoComplete="off"
          />
        </label>
        <button
          type="button"
          onClick={saveIndex}
          className="mt-4 flex w-full items-center justify-center min-h-14 rounded-full bg-ink text-cream text-[17px] font-semibold"
        >
          Update my plan
        </button>
        {savedNote ? <p className="mt-3 text-[16px] text-ink">{savedNote}</p> : null}
      </section>

      <section className="mt-10">
        <h2 className="font-serif text-[24px] text-ink">Your misses</h2>
        <div className="mt-3 grid gap-2">
          {MISSES.map((miss) => {
            const on = state.misses.includes(miss.id)
            return (
              <button
                key={miss.id}
                type="button"
                aria-pressed={on}
                onClick={() => toggleMiss(miss.id)}
                className={`min-h-14 rounded-2xl px-4 py-3 text-left border ${
                  on ? 'bg-ink text-cream border-ink' : 'bg-cream text-ink border-paper-3'
                }`}
              >
                <span className="block text-[17px] font-medium">{miss.label}</span>
              </button>
            )
          })}
        </div>
      </section>

      <section className="mt-10">
        <h2 className="font-serif text-[24px] text-ink">Ask a Pro</h2>
        <Link
          to="/ask"
          className="mt-3 flex min-h-14 items-center justify-between rounded-2xl border border-paper-3 bg-cream px-4 text-[17px] font-medium"
        >
          <span>Coming soon</span>
          <span className="text-[15px] font-normal text-ink-soft">See how it will work</span>
        </Link>
      </section>

      <section className="mt-10 mb-4">
        <h2 className="font-serif text-[24px] text-ink">Demo</h2>
        <p className="mt-1 text-[15px] text-ink-soft">
          Clears your plan, saves, and index from this phone, and starts over at the welcome screen.
        </p>
        <button
          type="button"
          onClick={reset}
          className="mt-4 flex w-full items-center justify-center min-h-14 rounded-full border border-ink/20 text-ink text-[17px] font-medium"
        >
          Reset demo
        </button>
      </section>
    </div>
  )
}
