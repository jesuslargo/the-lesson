import { useAppState } from '../context/AppState'
import { ExternalLink } from './ExternalLink'
import { SaveButton } from './SaveButton'
import type { Book } from '../types'

export function BookCard({ book }: { book: Book }) {
  const { state, toggleBook } = useAppState()
  const saved = state.savedBooks.includes(book.id)

  return (
    <article className="rounded-2xl border border-paper-3 bg-cream p-4">
      <p className="text-[12px] uppercase tracking-[0.14em] text-ink-soft">Book</p>
      <h3 className="font-serif text-[24px] leading-tight mt-1 text-ink">{book.title}</h3>
      <p className="text-[16px] italic text-ink-soft mt-1">{book.subtitle}</p>
      <p className="text-[16px] mt-2 text-ink">{book.author}</p>
      <p className="mt-3 text-[16px] leading-relaxed text-ink-soft">{book.blurb}</p>
      <div className="mt-4 flex flex-wrap gap-3 items-center">
        <ExternalLink
          href={book.href}
          className="inline-flex items-center justify-center min-h-12 px-5 rounded-full bg-ink text-cream text-[16px] font-medium"
        >
          Open on {book.storeLabel}
        </ExternalLink>
        <SaveButton saved={saved} onToggle={() => toggleBook(book.id)} />
      </div>
    </article>
  )
}
