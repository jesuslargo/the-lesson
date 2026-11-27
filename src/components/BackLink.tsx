import { Link } from 'react-router-dom'
import { ChevronLeft } from 'lucide-react'

export function BackLink({ to, label }: { to: string; label: string }) {
  return (
    <Link to={to} className="-ml-2 inline-flex min-h-12 items-center gap-1 pr-2 text-body font-medium text-ink">
      <ChevronLeft aria-hidden size={22} strokeWidth={1.5} />
      {label}
    </Link>
  )
}
