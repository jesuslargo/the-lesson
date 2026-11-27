import { Link } from 'react-router-dom'
import { ArrowUpRight } from 'lucide-react'
import { coachById } from '../data/catalog'
import { useAppState } from '../context/AppState'
import { ExternalLink, platformLabel } from './ExternalLink'
import { SaveButton } from './SaveButton'
import type { Video } from '../types'

/** One idea per card: kicker, title, coach, why, actions. `primary` marks the one primary action on a screen. */
export function VideoCard({ video, why, primary = false }: { video: Video; why?: string; primary?: boolean }) {
  const coach = coachById(video.coachId)
  const { state, toggleVideo } = useAppState()
  const saved = state.savedVideos.includes(video.id)
  const text = why ?? video.why

  return (
    <article className="card">
      <p className="kicker">
        {platformLabel(video.platform)}
        {coach ? (
          <>
            {' · '}
            <Link to={`/coaches/${coach.id}`} className="underline decoration-line underline-offset-4">
              {coach.name}
            </Link>
          </>
        ) : null}
      </p>
      <h3 className="t-heading mt-2">{video.title}</h3>
      {text ? <p className="t-body mt-2">{text}</p> : null}
      <div className="mt-6 flex flex-wrap gap-2 items-center">
        <ExternalLink href={video.href} className={primary ? 'btn-primary' : 'btn-secondary'}>
          Watch on {platformLabel(video.platform)}
          <ArrowUpRight aria-hidden size={18} strokeWidth={1.5} />
        </ExternalLink>
        <SaveButton saved={saved} onToggle={() => toggleVideo(video.id)} />
      </div>
    </article>
  )
}
