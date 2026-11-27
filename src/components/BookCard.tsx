import { ArrowUpRight } from 'lucide-react'
import { useAppState } from '../context/AppState'
import { ExternalLink } from './ExternalLink'
import { SaveButton } from './SaveButton'
import type { Book } from '../types'

export function BookCard({ book }: { book: Book }) {
  const { state, toggleBook } = useAppState()
  const saved = state.savedBooks.includes(book.id)

  return (
    <article className="card">
      <p className="kicker">{book.author}</p>
      <h3 className="t-heading mt-2">{book.title}</h3>
      <p className="t-body mt-1">{book.subtitle}</p>
      <p className="t-body mt-4">{book.blurb}</p>
      <div className="mt-6 flex flex-wrap gap-2 items-center">
        <ExternalLink href={book.href} className="btn-secondary">
          Open on {book.storeLabel}
          <ArrowUpRight aria-hidden size={18} strokeWidth={1.5} />
        </ExternalLink>
        <SaveButton saved={saved} onToggle={() => toggleBook(book.id)} />
      </div>
    </article>
  )
}
