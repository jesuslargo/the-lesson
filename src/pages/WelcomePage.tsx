import { Link, Navigate } from 'react-router-dom'
import { Wordmark } from '../components/Wordmark'
import { useAppState } from '../context/AppState'
import { asset } from '../lib/assets'

export function WelcomePage() {
  const { state } = useAppState()
  if (state.onboarded) return <Navigate to="/plan" replace />

  return (
    <div className="relative min-h-dvh bg-olive-deep text-cream">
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
      <div
        className="absolute inset-0"
        style={{
          background:
            'linear-gradient(to bottom, rgba(28,30,20,0.42) 0%, rgba(28,30,20,0.12) 28%, rgba(28,30,20,0.28) 48%, rgba(28,30,20,0.82) 74%, rgba(28,30,20,0.95) 100%)',
        }}
      />
      <div className="relative z-10 flex min-h-dvh flex-col px-6 pb-8 safe-top">
        <div className="pt-14">
          <Wordmark light size="lg" />
        </div>
        <div className="mt-auto">
          <h1 className="font-serif text-[40px] leading-[1.1] text-cream">
            A plan for getting better. Not another feed of tips.
          </h1>
          <p className="mt-4 text-[18px] leading-relaxed text-cream/90">
            Tell us your handicap and your typical misses. We’ll point you to the right coaches and the right books.
          </p>
          <Link
            to="/onboarding"
            className="mt-8 flex items-center justify-center min-h-14 rounded-full bg-cream text-ink text-[18px] font-semibold"
          >
            Get started
          </Link>
          <p className="mt-5 text-[13px] leading-relaxed text-cream/70">
            Photo: Jesse Long, Sonoma Golf Club, hole 6.
          </p>
        </div>
      </div>
    </div>
  )
}
