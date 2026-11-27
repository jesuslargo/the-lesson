import { Link } from 'react-router-dom'
import { Bookmark } from 'lucide-react'
import { BookCard } from '../components/BookCard'
import { CoachCard } from '../components/CoachCard'
import { VideoCard } from '../components/VideoCard'
import { useAppState } from '../context/AppState'
import { bookById, coachById, videoById } from '../data/catalog'

export function SavesPage() {
  const { state } = useAppState()
  const videos = state.savedVideos.map(videoById).filter((v) => v !== undefined)
  const books = state.savedBooks.map(bookById).filter((b) => b !== undefined)
  const coaches = state.savedCoaches.map(coachById).filter((c) => c !== undefined)
  const empty = videos.length + books.length + coaches.length === 0

  return (
    <div className="screen">
      <h1 className="t-title">Saves</h1>
      <p className="t-body mt-2">
        Videos, books, and coaches you want to come back to.
      </p>

      {empty ? (
        <div className="card mt-8">
          <Bookmark aria-hidden size={24} strokeWidth={1.5} className="text-ink-2" />
          <p className="t-body mt-4">
            Nothing saved yet. Open your plan or the library, then tap Save on anything you want to keep.
          </p>
          <Link
            to="/plan"
            className="btn-text mt-2"
          >
            Go to my plan
          </Link>
        </div>
      ) : null}

      {videos.length > 0 ? (
        <section className="mt-12">
          <h2 className="t-heading">Videos</h2>
          <div className="mt-4 grid gap-4">
            {videos.map((video) => (
              <VideoCard key={video.id} video={video} />
            ))}
          </div>
        </section>
      ) : null}

      {books.length > 0 ? (
        <section className="mt-12">
          <h2 className="t-heading">Books</h2>
          <div className="mt-4 grid gap-4">
            {books.map((book) => (
              <BookCard key={book.id} book={book} />
            ))}
          </div>
        </section>
      ) : null}

      {coaches.length > 0 ? (
        <section className="mt-12">
          <h2 className="t-heading">Coaches</h2>
          <div className="mt-4 grid gap-4">
            {coaches.map((coach) => (
              <CoachCard key={coach.id} coach={coach} />
            ))}
          </div>
        </section>
      ) : null}
    </div>
  )
}
