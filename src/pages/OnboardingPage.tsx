import { useMemo, useState } from 'react'
import { Navigate, useNavigate } from 'react-router-dom'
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
    <div className="min-h-dvh bg-paper px-5 pb-10 safe-top">
      <div className="pt-8">
        <Wordmark size="sm" />
        <p className="mt-4 text-[13px] uppercase tracking-[0.14em] text-ink-soft">
          Step {step} of 2
        </p>
      </div>

      {step === 1 ? (
        <div className="mt-4">
          <h1 className="font-serif text-[34px] leading-tight text-ink">What’s your handicap?</h1>
          <p className="mt-3 text-[17px] leading-relaxed text-ink-soft">
            Type the index from your GHIN app. We don’t connect to GHIN yet — you enter it by hand. You can change it later.
          </p>

          <div className="mt-6 flex gap-2">
            <button
              type="button"
              onClick={() => {
                setHasGhin(true)
                setEstimate(null)
                setError('')
              }}
              className={`flex-1 min-h-12 rounded-full text-[16px] font-medium border ${
                hasGhin ? 'bg-ink text-cream border-ink' : 'bg-transparent text-ink border-ink/20'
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
              className={`flex-1 min-h-12 rounded-full text-[16px] font-medium border ${
                !hasGhin ? 'bg-ink text-cream border-ink' : 'bg-transparent text-ink border-ink/20'
              }`}
            >
              I don’t have a GHIN
            </button>
          </div>

          {hasGhin ? (
            <label className="block mt-6">
              <span className="text-[16px] font-medium text-ink">GHIN index</span>
              <input
                inputMode="decimal"
                value={indexText}
                onChange={(e) => {
                  setIndexText(e.target.value)
                  setError('')
                }}
                placeholder="18.4"
                className="mt-2 block w-full min-h-14 rounded-2xl bg-paper-2 px-4 text-[22px] text-ink outline-none border border-transparent focus:border-olive"
                autoComplete="off"
              />
            </label>
          ) : (
            <div className="mt-6">
              <p className="text-[16px] font-medium text-ink">About how do you play?</p>
              <div className="mt-3 grid gap-2">
                {ESTIMATES.map((item) => (
                  <button
                    key={item.value}
                    type="button"
                    onClick={() => {
                      setEstimate(item.value)
                      setError('')
                    }}
                    className={`min-h-14 rounded-2xl px-4 text-left border ${
                      estimate === item.value
                        ? 'bg-ink text-cream border-ink'
                        : 'bg-cream text-ink border-paper-3'
                    }`}
                  >
                    <span className="block text-[17px] font-medium">{item.label}</span>
                    <span className={`block text-[14px] ${estimate === item.value ? 'text-cream/80' : 'text-ink-soft'}`}>
                      {item.hint}
                    </span>
                  </button>
                ))}
              </div>
            </div>
          )}

          {error ? <p className="mt-4 text-[16px] text-ink">{error}</p> : null}

          <button
            type="button"
            onClick={onNextFromIndex}
            className="mt-8 flex w-full items-center justify-center min-h-14 rounded-full bg-ink text-cream text-[18px] font-semibold"
          >
            Next
          </button>
        </div>
      ) : (
        <div className="mt-4">
          <h1 className="font-serif text-[34px] leading-tight text-ink">What usually goes wrong?</h1>
          <p className="mt-3 text-[17px] leading-relaxed text-ink-soft">
            Pick every miss that sounds familiar. The plan will start with the one that costs you the most strokes.
          </p>
          <div className="mt-5 grid gap-2">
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
                  className={`min-h-16 rounded-2xl px-4 py-3 text-left border ${
                    on ? 'bg-ink text-cream border-ink' : 'bg-cream text-ink border-paper-3'
                  }`}
                >
                  <span className="block text-[18px] font-medium">{miss.label}</span>
                  <span className={`block text-[15px] mt-0.5 ${on ? 'text-cream/80' : 'text-ink-soft'}`}>
                    {miss.hint}
                  </span>
                </button>
              )
            })}
          </div>
          {error ? <p className="mt-4 text-[16px] text-ink">{error}</p> : null}
          <button
            type="button"
            onClick={onBuild}
            className="mt-8 flex w-full items-center justify-center min-h-14 rounded-full bg-ink text-cream text-[18px] font-semibold"
          >
            Build my plan
          </button>
          <button
            type="button"
            onClick={() => {
              setError('')
              setStep(1)
            }}
            className="mt-3 flex w-full items-center justify-center min-h-12 text-[16px] text-ink-soft"
          >
            Back
          </button>
        </div>
      )}
    </div>
  )
}
