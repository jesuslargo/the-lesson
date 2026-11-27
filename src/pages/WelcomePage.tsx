import { Link, Navigate } from 'react-router-dom'
import { Wordmark } from '../components/Wordmark'
import { useAppState } from '../context/AppState'
import { asset } from '../lib/assets'

export function WelcomePage() {
  const { state } = useAppState()
  if (state.onboarded) return <Navigate to="/plan" replace />

  return (
    <div className="relative min-h-dvh bg-night text-white">
      <picture>
        <source
          type="image/webp"
          srcSet={`${asset("images/hero-780.webp")} 780w, ${asset("images/hero-1170.webp")} 1170w, ${asset("images/hero-1600.webp")} 1600w`}
          sizes="430px"
        />
        <img
          src={asset("images/hero.jpg")}
          alt="Looking back up the fairway at Sonoma Golf Club, hole 6, in golden hour light."
          className="absolute inset-0 h-full w-full object-cover object-[50%_40%]"
        />
      </picture>
      {/* Legibility scrim only (not decorative): keeps the photo clean up top, darkens behind the text */}
      <div
        className="absolute inset-x-0 bottom-0 h-[62%]"
        style={{ background: 'linear-gradient(to bottom, rgba(11,11,12,0) 0%, rgba(11,11,12,0.72) 45%, rgba(11,11,12,0.92) 100%)' }}
      />
      <div className="relative z-10 flex min-h-dvh flex-col px-6 pb-8 safe-top">
        <div className="pt-16">
          <Wordmark className="h-8 text-white" />
        </div>
        <div className="mt-auto">
          <h1 className="t-display text-white">A plan for getting better. Not another feed of tips.</h1>
          <p className="mt-4 text-body text-white/80">
            Tell us your handicap and your typical misses. We’ll point you to the right coaches and the right books.
          </p>
          <Link to="/onboarding" className="btn-primary btn-lg mt-8">
            Get started
          </Link>
          <p className="mt-4 text-small text-white/80">Photo: Jesse Long, Sonoma Golf Club, hole 6.</p>
        </div>
      </div>
    </div>
  )
}
