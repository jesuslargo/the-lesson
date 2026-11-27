import { Link } from 'react-router-dom'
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
    <div className="bg-paper min-h-dvh px-5 pt-8 pb-6 safe-top">
      <h1 className="font-serif text-[36px] leading-tight text-ink">Saves</h1>
      <p className="mt-2 text-[17px] leading-relaxed text-ink-soft">
        Videos, books, and coaches you want to come back to.
      </p>

      {empty ? (
        <div className="mt-8 rounded-2xl border border-paper-3 bg-cream p-5">
          <p className="text-[17px] leading-relaxed text-ink-soft">
            Nothing saved yet. Open your plan or the library, then tap Save on anything you want to keep.
          </p>
          <Link
            to="/plan"
            className="mt-4 inline-flex items-center justify-center min-h-12 text-[16px] font-medium text-ink underline decoration-gold decoration-2 underline-offset-4"
          >
            Go to my plan
          </Link>
        </div>
      ) : null}

      {videos.length > 0 ? (
        <section className="mt-8">
          <h2 className="font-serif text-[24px] text-ink">Videos</h2>
          <div className="mt-4 grid gap-4">
            {videos.map((video) => (
              <VideoCard key={video.id} video={video} />
            ))}
          </div>
        </section>
      ) : null}

      {books.length > 0 ? (
        <section className="mt-8">
          <h2 className="font-serif text-[24px] text-ink">Books</h2>
          <div className="mt-4 grid gap-4">
            {books.map((book) => (
              <BookCard key={book.id} book={book} />
            ))}
          </div>
        </section>
      ) : null}

      {coaches.length > 0 ? (
        <section className="mt-8">
          <h2 className="font-serif text-[24px] text-ink">Coaches</h2>
          <div className="mt-4 grid gap-3">
            {coaches.map((coach) => (
              <CoachCard key={coach.id} coach={coach} />
            ))}
          </div>
        </section>
      ) : null}
    </div>
  )
}
