import { Link } from 'react-router-dom'
import { ChevronRight } from 'lucide-react'
import type { Coach } from '../types'

export function CoachCard({ coach }: { coach: Coach }) {
  return (
    <Link to={`/coaches/${coach.id}`} className="card-link flex items-center gap-4">
      <div className="min-w-0 flex-1">
        <p className="kicker">{coach.featured ? 'Featured coach (demo)' : 'Coach'}</p>
        <h3 className="t-heading mt-2">{coach.name}</h3>
        <p className="t-body mt-2">{coach.bestFor}</p>
      </div>
      <ChevronRight aria-hidden size={20} strokeWidth={1.5} className="shrink-0 text-ink-2" />
    </Link>
  )
}
