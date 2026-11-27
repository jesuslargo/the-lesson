import { Link, useParams } from 'react-router-dom'
import { CoachCard } from '../components/CoachCard'
import { VideoCard } from '../components/VideoCard'
import { CATEGORIES, COACHES, VIDEOS } from '../data/catalog'
import type { CategoryId } from '../types'

export function CategoryPage() {
  const { categoryId } = useParams()
  const category = CATEGORIES.find((c) => c.id === categoryId)

  if (!category) {
    return (
      <div className="px-5 pt-10">
        <p className="text-[17px]">That category isn’t here.</p>
        <Link to="/library" className="mt-4 inline-flex min-h-12 items-center underline decoration-gold decoration-2 underline-offset-4">
          Back to the library
        </Link>
      </div>
    )
  }

  const videos = VIDEOS.filter((v) => v.category === category.id)
  const coaches = COACHES.filter((c) => c.categories.includes(category.id as CategoryId))

  return (
    <div className="bg-paper min-h-dvh px-5 pt-8 pb-6 safe-top">
      <Link to="/library" className="text-[16px] text-ink-soft min-h-12 inline-flex items-center">
        Library
      </Link>
      <h1 className="font-serif text-[36px] leading-tight text-ink mt-2">{category.label}</h1>
      <p className="mt-2 text-[17px] leading-relaxed text-ink-soft">{category.blurb}</p>

      <section className="mt-8">
        <h2 className="font-serif text-[24px] text-ink">Videos</h2>
        <div className="mt-4 grid gap-4">
          {videos.map((video) => (
            <VideoCard key={video.id} video={video} />
          ))}
        </div>
      </section>

      <section className="mt-10">
        <h2 className="font-serif text-[24px] text-ink">Coaches</h2>
        <div className="mt-4 grid gap-3">
          {coaches.map((coach) => (
            <CoachCard key={coach.id} coach={coach} />
          ))}
        </div>
      </section>
    </div>
  )
}
