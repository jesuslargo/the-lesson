import { Link, useParams } from 'react-router-dom'
import { BackLink } from '../components/BackLink'
import { CoachCard } from '../components/CoachCard'
import { VideoCard } from '../components/VideoCard'
import { CATEGORIES, COACHES, VIDEOS } from '../data/catalog'
import type { CategoryId } from '../types'

export function CategoryPage() {
  const { categoryId } = useParams()
  const category = CATEGORIES.find((c) => c.id === categoryId)

  if (!category) {
    return (
      <div className="screen">
        <p className="t-body">That category isn’t here.</p>
        <Link to="/library" className="btn-text mt-4">Back to the library</Link>
      </div>
    )
  }

  const videos = VIDEOS.filter((v) => v.category === category.id)
  const coaches = COACHES.filter((c) => c.categories.includes(category.id as CategoryId))

  return (
    <div className="screen !pt-[calc(1rem+env(safe-area-inset-top,0px))]">
      <BackLink to="/library" label="Library" />
      <h1 className="t-title mt-4">{category.label}</h1>
      <p className="t-body mt-2">{category.blurb}</p>

      <section className="mt-12">
        <h2 className="t-heading">Videos</h2>
        <div className="mt-4 grid gap-4">
          {videos.map((video) => (
            <VideoCard key={video.id} video={video} />
          ))}
        </div>
      </section>

      <section className="mt-12">
        <h2 className="t-heading">Coaches</h2>
        <div className="mt-4 grid gap-4">
          {coaches.map((coach) => (
            <CoachCard key={coach.id} coach={coach} />
          ))}
        </div>
      </section>
    </div>
  )
}
