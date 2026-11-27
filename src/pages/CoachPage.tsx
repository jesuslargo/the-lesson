import { Link, useParams } from 'react-router-dom'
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
      <div className="px-5 pt-10">
        <p className="text-[17px]">We couldn’t find that coach.</p>
        <Link to="/library" className="mt-4 inline-flex min-h-12 items-center underline decoration-gold decoration-2 underline-offset-4">
          Back to the library
        </Link>
      </div>
    )
  }

  const videos = VIDEOS.filter((v) => v.coachId === coach.id)
  const saved = state.savedCoaches.includes(coach.id)
  const topics = coach.categories
    .map((id) => categoryById(id)?.label)
    .filter(Boolean)
    .join(', ')

  return (
    <div className="bg-paper min-h-dvh px-5 pt-8 pb-6 safe-top">
      <Link to="/library" className="text-[16px] text-ink-soft min-h-12 inline-flex items-center">
        Library
      </Link>
      {coach.featured ? (
        <p className="mt-3 text-[12px] uppercase tracking-[0.14em] text-gold-deep">Featured coach (demo)</p>
      ) : null}
      <h1 className="font-serif text-[36px] leading-tight text-ink mt-2">{coach.name}</h1>
      <p className="mt-3 text-[17px] leading-relaxed text-ink-soft">{coach.summary}</p>
      <p className="mt-3 text-[16px] text-ink">Best for: {coach.bestFor}</p>
      <p className="mt-1 text-[15px] text-ink-soft">{topics}</p>

      <div className="mt-5">
        <SaveButton
          saved={saved}
          onToggle={() => toggleCoach(coach.id)}
          label="Save this coach"
        />
      </div>

      <section className="mt-8">
        <h2 className="font-serif text-[24px] text-ink">Watch on their channel</h2>
        <p className="mt-1 text-[15px] text-ink-soft">These links leave The Lesson and open the coach’s own pages.</p>
        <div className="mt-4 grid gap-2">
          {coach.links.map((link) => (
            <ExternalLink
              key={link.href}
              href={link.href}
              className="flex min-h-14 items-center justify-between rounded-2xl border border-paper-3 bg-cream px-4 text-[17px] font-medium text-ink"
            >
              <span>{link.label}</span>
              <span className="text-[14px] font-normal text-ink-soft">Opens {platformLabel(link.platform)}</span>
            </ExternalLink>
          ))}
        </div>
      </section>

      {videos.length > 0 ? (
        <section className="mt-10">
          <h2 className="font-serif text-[24px] text-ink">In this catalog</h2>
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
