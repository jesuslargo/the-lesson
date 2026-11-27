import { Link } from 'react-router-dom'
import { coachById } from '../data/catalog'
import { useAppState } from '../context/AppState'
import { ExternalLink, platformLabel } from './ExternalLink'
import { SaveButton } from './SaveButton'
import type { Video } from '../types'

export function VideoCard({ video, why }: { video: Video; why?: string }) {
  const coach = coachById(video.coachId)
  const { state, toggleVideo } = useAppState()
  const saved = state.savedVideos.includes(video.id)
  const text = why ?? video.why

  return (
    <article className="rounded-2xl border border-paper-3 bg-cream p-4">
      <p className="text-[12px] uppercase tracking-[0.14em] text-ink-soft">
        {platformLabel(video.platform)} · Opens in a new tab
      </p>
      <h3 className="font-serif text-[24px] leading-tight mt-1 text-ink">{video.title}</h3>
      {coach ? (
        <p className="mt-1 text-[16px] text-ink-soft">
          <Link to={`/coaches/${coach.id}`} className="underline decoration-gold decoration-2 underline-offset-4">
            {coach.name}
          </Link>
          {coach.featured ? (
            <span className="block text-[13px] text-gold-deep mt-1">Featured coach (demo)</span>
          ) : null}
        </p>
      ) : null}
      {text ? <p className="mt-3 text-[16px] leading-relaxed text-ink-soft">{text}</p> : null}
      <div className="mt-4 flex flex-wrap gap-3 items-center">
        <ExternalLink
          href={video.href}
          className="inline-flex items-center justify-center min-h-12 px-5 rounded-full bg-ink text-cream text-[16px] font-medium"
        >
          Watch on {platformLabel(video.platform)}
        </ExternalLink>
        <SaveButton saved={saved} onToggle={() => toggleVideo(video.id)} />
      </div>
    </article>
  )
}
