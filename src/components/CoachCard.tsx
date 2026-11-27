import { Link } from 'react-router-dom'
import type { Coach } from '../types'

export function CoachCard({ coach }: { coach: Coach }) {
  return (
    <Link
      to={`/coaches/${coach.id}`}
      className="block rounded-2xl border border-paper-3 bg-cream p-4 min-h-16"
    >
      {coach.featured ? (
        <p className="text-[12px] uppercase tracking-[0.14em] text-gold-deep">Featured coach (demo)</p>
      ) : (
        <p className="text-[12px] uppercase tracking-[0.14em] text-ink-soft">Coach</p>
      )}
      <h3 className="font-serif text-[24px] leading-tight mt-1 text-ink">{coach.name}</h3>
      <p className="mt-2 text-[16px] leading-relaxed text-ink-soft">{coach.bestFor}</p>
      <p className="mt-3 text-[15px] font-medium text-ink">View profile</p>
    </Link>
  )
}
