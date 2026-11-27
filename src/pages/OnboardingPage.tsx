import { useMemo, useState } from 'react'
import { Navigate, useNavigate } from 'react-router-dom'
import { Check as CheckIcon } from 'lucide-react'
import { Wordmark } from '../components/Wordmark'
import { MISSES } from '../data/catalog'
import { useAppState } from '../context/AppState'
import { parseIndex } from '../lib/persist'
import type { IndexSource, MissId } from '../types'

const ESTIMATES: { label: string; value: number; hint: string }[] = [
  { label: 'New to golf', value: 28, hint: 'Still learning the basics' },
  { label: 'About 25', value: 25, hint: 'Breaking 100 is the goal' },
  { label: 'About 18', value: 18, hint: 'A typical mid-handicap' },
  { label: 'About 10', value: 10, hint: 'A single-digit is in sight' },
  { label: 'Under 8', value: 7, hint: 'Sharpening a low index' },
]

export function OnboardingPage() {
  const { state, completeOnboarding } = useAppState()
  const navigate = useNavigate()
  const [step, setStep] = useState<1 | 2>(1)
  const [hasGhin, setHasGhin] = useState(true)
  const [indexText, setIndexText] = useState(state.indexText)
  const [estimate, setEstimate] = useState<number | null>(null)
  const [misses, setMisses] = useState<MissId[]>(state.misses)
  const [error, setError] = useState('')

  const parsed = useMemo(() => parseIndex(indexText), [indexText])

  if (state.onboarded) return <Navigate to="/plan" replace />

  const onNextFromIndex = () => {
    if (hasGhin) {
      if (parsed === null) {
        setError('Type your GHIN index, like 18.4. If you don’t have one, choose “I don’t have a GHIN.”')
        return
      }
    } else if (estimate === null) {
      setError('Choose the estimate that feels closest.')
      return
    }
    setError('')
    setStep(2)
  }

  const onBuild = () => {
    if (misses.length === 0) {
      setError('Pick at least one miss, so the plan has something to work on.')
      return
    }
    const indexValue = hasGhin ? parsed : estimate
    const indexSource: IndexSource = hasGhin ? 'ghin' : 'estimate'
    completeOnboarding({
      indexText: hasGhin ? indexText.trim() : estimate !== null ? String(estimate) : '',
      indexValue,
      indexSource,
      misses,
    })
    navigate('/plan')
  }

  const toggleMiss = (id: MissId) => {
    setMisses((current) =>
      current.includes(id) ? current.filter((m) => m !== id) : [...current, id],
    )
  }

  return (
    <div className="screen">
      <div className="flex items-center justify-between">
        <Wordmark className="h-5 text-ink" />
        <p className="kicker">Step {step} of 2</p>
      </div>
      <div className="mt-6 grid grid-cols-2 gap-2" aria-hidden>
        <span className="h-1 rounded-full bg-green" />
        <span className={`h-1 rounded-full ${step === 2 ? 'bg-green' : 'bg-line'}`} />
      </div>

      {step === 1 ? (
        <div className="mt-12">
          <h1 className="t-title">What’s your handicap?</h1>
          <p className="t-body mt-4">
            Type the index from your GHIN app. We don’t connect to GHIN yet — you enter it by hand. You can change it later.
          </p>

          <div className="mt-8 grid grid-cols-2 gap-2 rounded-full bg-subtle p-1" role="group" aria-label="Do you have a GHIN index?">
            <button
              type="button"
              onClick={() => {
                setHasGhin(true)
                setEstimate(null)
                setError('')
              }}
              className={`min-h-12 rounded-full text-body font-medium transition-colors ${
                hasGhin ? 'bg-white text-ink border border-line' : 'bg-transparent text-ink-2 border border-transparent'
              }`}
            >
              I have a GHIN
            </button>
            <button
              type="button"
              onClick={() => {
                setHasGhin(false)
                setError('')
              }}
              className={`min-h-12 rounded-full text-body font-medium transition-colors ${
                !hasGhin ? 'bg-white text-ink border border-line' : 'bg-transparent text-ink-2 border border-transparent'
              }`}
            >
              I don’t have a GHIN
            </button>
          </div>

          {hasGhin ? (
            <label className="block mt-8">
              <span className="text-small font-medium text-ink">GHIN index</span>
              <input
                inputMode="decimal"
                value={indexText}
                onChange={(e) => {
                  setIndexText(e.target.value)
                  setError('')
                }}
                placeholder="18.4"
                className="field"
                autoComplete="off"
              />
            </label>
          ) : (
            <div className="mt-8">
              <p className="text-small font-medium text-ink">About how do you play?</p>
              <div className="mt-2 grid gap-2">
                {ESTIMATES.map((item) => (
                  <button
                    key={item.value}
                    type="button"
                    onClick={() => {
                      setEstimate(item.value)
                      setError('')
                    }}
                    aria-pressed={estimate === item.value}
                    className="option"
                  >
                    <span>
                      <span className="block text-body font-medium text-ink">{item.label}</span>
                      <span className="block t-small">{item.hint}</span>
                    </span>
                    <Check estimate={estimate === item.value} />
                  </button>
                ))}
              </div>
            </div>
          )}

          {error ? <p role="alert" className="mt-4 text-body text-ink">{error}</p> : null}

          <button
            type="button"
            onClick={onNextFromIndex}
            className="btn-primary btn-lg mt-8"
          >
            Next
          </button>
        </div>
      ) : (
        <div className="mt-12">
          <h1 className="t-title">What usually goes wrong?</h1>
          <p className="t-body mt-4">
            Pick every miss that sounds familiar. The plan will start with the one that costs you the most strokes.
          </p>
          <div className="mt-8 grid gap-2">
            {MISSES.map((miss) => {
              const on = misses.includes(miss.id)
              return (
                <button
                  key={miss.id}
                  type="button"
                  aria-pressed={on}
                  onClick={() => {
                    toggleMiss(miss.id)
                    setError('')
                  }}
                  className="option"
                >
                  <span>
                    <span className="block text-body font-medium text-ink">{miss.label}</span>
                    <span className="block t-small mt-1">{miss.hint}</span>
                  </span>
                  <Check estimate={on} square />
                </button>
              )
            })}
          </div>
          {error ? <p role="alert" className="mt-4 text-body text-ink">{error}</p> : null}
          <button
            type="button"
            onClick={onBuild}
            className="btn-primary btn-lg mt-8"
          >
            Build my plan
          </button>
          <button
            type="button"
            onClick={() => {
              setError('')
              setStep(1)
            }}
            className="btn mt-2 w-full text-ink"
          >
            Back
          </button>
        </div>
      )}
    </div>
  )
}

/** Selection indicator: a circle (single choice) or rounded square (multi-select). */
function Check({ estimate: on, square = false }: { estimate: boolean; square?: boolean }) {
  return (
    <span
      aria-hidden
      className={`flex size-6 shrink-0 items-center justify-center border ${square ? 'rounded-md' : 'rounded-full'} ${
        on ? 'border-green bg-green text-white' : 'border-line bg-white'
      }`}
    >
      {on ? <CheckIcon size={16} strokeWidth={2} /> : null}
    </span>
  )
}
