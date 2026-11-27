import { Link, useParams } from 'react-router-dom'
import { ArrowUpRight } from 'lucide-react'
import { BackLink } from '../components/BackLink'
import { ExternalLink, platformLabel } from '../components/ExternalLink'
import { SaveButton } from '../components/SaveButton'
import { VideoCard } from '../components/VideoCard'
import { useAppState } from '../context/AppState'
import { COACHES, VIDEOS, categoryById } from '../data/catalog'

export function CoachPage() {
  const { coachId } = useParams()
  const coach = COACHES.find((c) => c.id === coachId)
  const { state, toggleCoach } = useAppState()

  if (!coach) {
    return (
      <div className="screen">
        <p className="t-body">We couldn’t find that coach.</p>
        <Link to="/library" className="btn-text mt-4">Back to the library</Link>
      </div>
    )
  }

  const videos = VIDEOS.filter((v) => v.coachId === coach.id)
  const saved = state.savedCoaches.includes(coach.id)
  const topics = coach.categories
    .map((id) => categoryById(id)?.label)
    .filter(Boolean)
    .join(' · ')

  return (
    <div className="screen !pt-[calc(1rem+env(safe-area-inset-top,0px))]">
      <BackLink to="/library" label="Library" />
      <p className="kicker mt-4">{coach.featured ? 'Featured coach (demo)' : 'Coach'} · {topics}</p>
      <h1 className="t-title mt-2">{coach.name}</h1>
      <p className="t-body mt-4">{coach.summary}</p>
      <p className="t-body mt-4">
        <span className="font-medium text-ink">Best for</span> {coach.bestFor}
      </p>

      <div className="mt-6">
        <SaveButton saved={saved} onToggle={() => toggleCoach(coach.id)} label="Save this coach" />
      </div>

      <section className="mt-12">
        <h2 className="t-heading">Watch on their channel</h2>
        <p className="t-small mt-1">These links leave The Lesson and open the coach’s own pages.</p>
        <div className="mt-4 rounded-card bg-raised hairline-list">
          {coach.links.map((link) => (
            <ExternalLink
              key={link.href}
              href={link.href}
              className="flex min-h-14 items-center justify-between gap-4 px-6 first:rounded-t-card last:rounded-b-card active:bg-subtle"
            >
              <span className="text-body font-medium text-ink">{link.label}</span>
              <span className="inline-flex items-center gap-1 t-small">
                {link.label === platformLabel(link.platform) ? 'Opens' : platformLabel(link.platform)}
                <ArrowUpRight aria-hidden size={18} strokeWidth={1.5} />
              </span>
            </ExternalLink>
          ))}
        </div>
      </section>

      {videos.length > 0 ? (
        <section className="mt-12">
          <h2 className="t-heading">In this catalog</h2>
          <div className="mt-4 grid gap-4">
            {videos.map((video) => (
              <VideoCard key={video.id} video={video} />
            ))}
          </div>
        </section>
      ) : null}
    </div>
  )
}
