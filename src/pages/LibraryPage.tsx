import { Link } from 'react-router-dom'
import { CoachCard } from '../components/CoachCard'
import { CATEGORIES, COACHES } from '../data/catalog'

export function LibraryPage() {
  const featured = COACHES.find((c) => c.featured)

  return (
    <div className="bg-paper min-h-dvh px-5 pt-8 pb-6 safe-top">
      <h1 className="font-serif text-[36px] leading-tight text-ink">Library</h1>
      <p className="mt-2 text-[17px] leading-relaxed text-ink-soft">
        Browse by part of the game. Every video opens on the coach’s channel.
      </p>

      <div className="mt-6 grid gap-3">
        {CATEGORIES.map((cat) => (
          <Link
            key={cat.id}
            to={`/library/${cat.id}`}
            className="block rounded-2xl border border-paper-3 bg-cream px-4 py-4 min-h-16"
          >
            <h2 className="font-serif text-[26px] leading-tight text-ink">{cat.label}</h2>
            <p className="mt-1 text-[16px] leading-relaxed text-ink-soft">{cat.blurb}</p>
          </Link>
        ))}
      </div>

      {featured ? (
        <section className="mt-10">
          <h2 className="font-serif text-[26px] text-ink">Featured</h2>
          <p className="mt-1 text-[15px] text-ink-soft">A partner-style example, to show how a known coach appears in the app.</p>
          <div className="mt-4">
            <CoachCard coach={featured} />
          </div>
        </section>
      ) : null}
    </div>
  )
}
