import { Link } from 'react-router-dom'
import { ChevronRight } from 'lucide-react'
import { CoachCard } from '../components/CoachCard'
import { CATEGORIES, COACHES } from '../data/catalog'

export function LibraryPage() {
  const featured = COACHES.find((c) => c.featured)

  return (
    <div className="screen">
      <h1 className="t-title">Library</h1>
      <p className="t-body mt-2">Browse by part of the game. Every video opens on the coach’s channel.</p>

      <div className="mt-8 rounded-card bg-raised hairline-list">
        {CATEGORIES.map((cat) => (
          <Link
            key={cat.id}
            to={`/library/${cat.id}`}
            className="flex min-h-16 items-center gap-4 px-6 py-4 first:rounded-t-card last:rounded-b-card active:bg-subtle"
          >
            <div className="min-w-0 flex-1">
              <h2 className="text-body font-medium text-ink">{cat.label}</h2>
              <p className="t-small mt-1">{cat.blurb}</p>
            </div>
            <ChevronRight aria-hidden size={20} strokeWidth={1.5} className="shrink-0 text-ink-2" />
          </Link>
        ))}
      </div>

      {featured ? (
        <section className="mt-12">
          <h2 className="t-heading">Featured</h2>
          <p className="t-small mt-1">A partner-style example, to show how a known coach appears in the app.</p>
          <div className="mt-4">
            <CoachCard coach={featured} />
          </div>
        </section>
      ) : null}
    </div>
  )
}
