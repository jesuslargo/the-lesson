import { Link } from 'react-router-dom'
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
    <div className="bg-paper min-h-dvh">
      <header className="relative h-44 overflow-hidden bg-olive-deep">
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
        <div
          className="absolute inset-0"
          style={{
            background:
              'linear-gradient(to bottom, rgba(28,30,20,0.25) 0%, rgba(28,30,20,0.55) 100%)',
          }}
        />
        <div className="relative z-10 px-5 pt-8 safe-top">
          <Wordmark light size="sm" />
          <p className="mt-3 text-[15px] text-cream/85">{levelLabel(plan.level, state.indexValue)}</p>
        </div>
      </header>

      <div className="px-5 pt-6 pb-4">
        <p className="text-[12px] uppercase tracking-[0.14em] text-ink-soft">This week</p>
        <h1 className="font-serif text-[36px] leading-tight text-ink mt-1">{plan.headline}</h1>
        <p className="mt-3 text-[17px] leading-relaxed text-ink-soft">{plan.reason}</p>

        {state.misses.length > 0 ? (
          <p className="mt-4 text-[15px] text-ink-soft">
            Working on:{' '}
            {state.misses
              .map((id) => missById(id)?.label)
              .filter(Boolean)
              .join(', ')}
            . <Link to="/you" className="underline decoration-gold decoration-2 underline-offset-4 text-ink">Change this</Link>
          </p>
        ) : null}

        <section className="mt-8">
          <h2 className="font-serif text-[26px] text-ink">Watch</h2>
          <p className="mt-1 text-[15px] text-ink-soft">Each video opens on the coach’s own channel. We never re-host it.</p>
          <div className="mt-4 grid gap-4">
            {plan.videos.map((video) => (
              <VideoCard key={video.id} video={video} />
            ))}
          </div>
        </section>

        <section className="mt-10">
          <h2 className="font-serif text-[26px] text-ink">Read or listen</h2>
          <div className="mt-4 grid gap-4">
            {plan.books.map((book) => (
              <BookCard key={book.id} book={book} />
            ))}
          </div>
          <Link to="/books" className="mt-4 inline-flex min-h-12 items-center text-[16px] font-medium text-ink underline decoration-gold decoration-2 underline-offset-4">
            See the full shelf
          </Link>
        </section>

        <section className="mt-10 mb-2 rounded-2xl border border-paper-3 bg-olive-deep text-cream p-5">
          <p className="text-[12px] uppercase tracking-[0.14em] text-gold">Coming soon</p>
          <h2 className="font-serif text-[28px] leading-tight mt-1">Ask a Pro</h2>
          <p className="mt-2 text-[16px] leading-relaxed text-cream/85">
            Send a swing. A real coach sends a video back — like a private lesson, in a reply.
          </p>
          <Link
            to="/ask"
            className="mt-4 inline-flex items-center justify-center min-h-12 px-5 rounded-full bg-cream text-ink text-[16px] font-semibold"
          >
            See how it will work
          </Link>
        </section>
      </div>
    </div>
  )
}
