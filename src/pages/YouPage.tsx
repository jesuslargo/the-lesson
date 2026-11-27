import { useMemo, useState } from 'react'
import { Link } from 'react-router-dom'
import { Check, ChevronRight } from 'lucide-react'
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
    <div className="screen">
      <h1 className="t-title">You</h1>
      <p className="t-body mt-2">
        Your index and misses shape the plan. Change them anytime.
      </p>

      <section className="mt-12">
        <h2 className="t-heading">GHIN index</h2>
        <p className="t-small mt-1">
          Typed in by hand. Official GHIN sync is not in this prototype.
          {state.indexSource === 'estimate' && state.indexValue !== null
            ? ` You’re currently on an estimate of ${trimIndex(state.indexValue)}.`
            : null}
        </p>
        <label className="block mt-4">
          <span className="text-small font-medium text-ink">Index</span>
          <input
            inputMode="decimal"
            value={indexText}
            onChange={(e) => {
              setIndexText(e.target.value)
              setSavedNote('')
            }}
            placeholder="18.4"
            className="field"
            autoComplete="off"
          />
        </label>
        <button
          type="button"
          onClick={saveIndex}
          className="btn-primary btn-lg mt-4"
        >
          Update my plan
        </button>
        {savedNote ? <p role="status" className="mt-4 text-body text-ink">{savedNote}</p> : null}
      </section>

      <section className="mt-12">
        <h2 className="t-heading">Your misses</h2>
        <div className="mt-4 grid gap-2">
          {MISSES.map((miss) => {
            const on = state.misses.includes(miss.id)
            return (
              <button
                key={miss.id}
                type="button"
                aria-pressed={on}
                onClick={() => toggleMiss(miss.id)}
                className="option !min-h-14"
              >
                <span className="text-body font-medium text-ink">{miss.label}</span>
                <span
                  aria-hidden
                  className={`flex size-6 shrink-0 items-center justify-center rounded-md border ${
                    on ? 'border-green bg-green text-white' : 'border-line bg-white'
                  }`}
                >
                  {on ? <Check size={16} strokeWidth={2} /> : null}
                </span>
              </button>
            )
          })}
        </div>
      </section>

      <section className="mt-12">
        <h2 className="t-heading">Ask a Pro</h2>
        <Link
          to="/ask"
          className="card-link mt-4 flex min-h-14 items-center justify-between gap-4 !py-4"
        >
          <span>
            <span className="block kicker">Coming soon</span>
            <span className="block text-body font-medium text-ink mt-1">See how it will work</span>
          </span>
          <ChevronRight aria-hidden size={20} strokeWidth={1.5} className="text-ink-2" />
        </Link>
      </section>

      <section className="mt-12">
        <h2 className="t-heading">Demo</h2>
        <p className="t-small mt-1">
          Clears your plan, saves, and index from this phone, and starts over at the welcome screen.
        </p>
        <button
          type="button"
          onClick={reset}
          className="btn-secondary btn-lg mt-4"
        >
          Reset demo
        </button>
      </section>
    </div>
  )
}
