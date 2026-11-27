import { BookCard } from '../components/BookCard'
import { BOOKS } from '../data/catalog'

export function BooksPage() {
  return (
    <div className="bg-paper min-h-dvh px-5 pt-8 pb-6 safe-top">
      <h1 className="font-serif text-[36px] leading-tight text-ink">Books</h1>
      <p className="mt-2 text-[17px] leading-relaxed text-ink-soft">
        Books and audiobooks that teach you how to think the game — not just another swing position. Each title opens on the publisher or store.
      </p>
      <div className="mt-6 grid gap-4">
        {BOOKS.map((book) => (
          <BookCard key={book.id} book={book} />
        ))}
      </div>
    </div>
  )
}
