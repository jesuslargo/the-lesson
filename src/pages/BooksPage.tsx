import { BookCard } from '../components/BookCard'
import { BOOKS } from '../data/catalog'

export function BooksPage() {
  return (
    <div className="screen">
      <h1 className="t-title">Books</h1>
      <p className="t-body mt-2">
        Books and audiobooks that teach you how to think the game, not just another swing position. Each title opens on the publisher or store.
      </p>
      <div className="mt-8 grid gap-4">
        {BOOKS.map((book) => (
          <BookCard key={book.id} book={book} />
        ))}
      </div>
    </div>
  )
}
