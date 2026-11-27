import { Link } from 'react-router-dom'
import { ArrowRight } from 'lucide-react'
import { BookCard } from '../components/BookCard'
import { VideoCard } from '../components/VideoCard'
import { Wordmark } from '../components/Wordmark'
import { useAppState } from '../context/AppState'
import { missById } from '../data/catalog'
import { buildPlan, levelLabel } from '../lib/plan'
import { asset } from '../lib/assets'

export function PlanPage() {
  const { state } = useAppState()
  const plan = buildPlan(state.indexValue, state.misses)

  return (
    <div className="bg-white min-h-dvh">
      <header className="relative h-48 overflow-hidden bg-night">
        <picture>
          <source
            type="image/webp"
            srcSet={`${asset("images/plan-header-780.webp")} 780w, ${asset("images/plan-header-1600.webp")} 1600w`}
            sizes="430px"
          />
          <img
            src={asset("images/plan-header.jpg")}
            alt=""
            className="absolute inset-0 h-full w-full object-cover object-center"
          />
        </picture>
        {/* Flat tint for legibility, no gradient */}
        <div className="absolute inset-0 bg-night/35" />
        <div className="relative z-10 flex h-full flex-col justify-between px-6 pb-6 safe-top">
          <div className="pt-8">
            <Wordmark className="h-6 text-white" />
          </div>
          <p className="text-small font-medium text-white">{levelLabel(plan.level, state.indexValue)}</p>
        </div>
      </header>

      <div className="px-6 pt-8 pb-8">
        <p className="kicker">This week</p>
        <h1 className="t-title mt-2">{plan.headline}</h1>
        <p className="t-body mt-4">{plan.reason}</p>

        {state.misses.length > 0 ? (
          <p className="t-body mt-4">
            Working on{' '}
            <span className="text-ink">
              {state.misses
                .map((id) => missById(id)?.label)
                .filter(Boolean)
                .join(', ')}
            </span>
            .{' '}
            <Link to="/you" className="font-medium text-ink underline decoration-line underline-offset-4">
              Change
            </Link>
          </p>
        ) : null}

        <section className="mt-12">
          <h2 className="t-heading">Watch</h2>
          <p className="t-small mt-1">Each video opens on the coach’s own channel. We never re-host it.</p>
          <div className="mt-4 grid gap-4">
            {plan.videos.map((video, i) => (
              <VideoCard key={video.id} video={video} primary={i === 0} />
            ))}
          </div>
        </section>

        <section className="mt-12">
          <h2 className="t-heading">Read or listen</h2>
          <div className="mt-4 grid gap-4">
            {plan.books.map((book) => (
              <BookCard key={book.id} book={book} />
            ))}
          </div>
          <Link to="/books" className="btn-text mt-2">
            See the full shelf
            <ArrowRight aria-hidden size={18} strokeWidth={1.5} />
          </Link>
        </section>

        <section className="mt-12 rounded-card bg-night p-6 text-white">
          <p className="text-small font-medium text-white/80">Coming soon</p>
          <h2 className="text-heading font-medium mt-2">Ask a Pro</h2>
          <p className="mt-2 text-body text-white/80">
            Send a swing. A real coach sends a video back, like a private lesson in a reply.
          </p>
          <Link to="/ask" className="btn-secondary-dark mt-6">
            See how it will work
          </Link>
        </section>
      </div>
    </div>
  )
}
