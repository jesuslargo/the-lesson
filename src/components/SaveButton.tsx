import { Bookmark } from 'lucide-react'

type Props = {
  saved: boolean
  onToggle: () => void
  label?: string
}

/** Secondary pill. Saved state uses the accent, per "green only for active states". */
export function SaveButton({ saved, onToggle, label }: Props) {
  return (
    <button
      type="button"
      onClick={onToggle}
      aria-pressed={saved}
      className={saved ? 'btn !px-3.5 border border-green bg-transparent text-green' : 'btn-secondary !px-3.5'}
    >
      <Bookmark aria-hidden size={18} strokeWidth={1.5} fill={saved ? 'currentColor' : 'none'} />
      {saved ? 'Saved' : (label ?? 'Save')}
    </button>
  )
}
