import { NavLink } from 'react-router-dom'
import { Bookmark, BookOpen, Flag, PlayCircle, UserRound, type LucideIcon } from 'lucide-react'

const tabs: { to: string; label: string; icon: LucideIcon }[] = [
  { to: '/plan', label: 'Plan', icon: Flag },
  { to: '/library', label: 'Library', icon: PlayCircle },
  { to: '/books', label: 'Books', icon: BookOpen },
  { to: '/saves', label: 'Saves', icon: Bookmark },
  { to: '/you', label: 'You', icon: UserRound },
]

export function BottomNav() {
  return (
    <nav className="fixed bottom-0 left-1/2 -translate-x-1/2 w-full max-w-[430px] bg-white/95 backdrop-blur border-t border-line z-40 safe-bottom">
      <div className="flex items-stretch justify-around h-16">
        {tabs.map(({ to, label, icon: Icon }) => (
          <NavLink
            key={to}
            to={to}
            className={({ isActive }) =>
              `flex flex-1 flex-col items-center justify-center gap-1 min-h-12 text-small font-medium ${
                isActive ? 'text-green' : 'text-ink-2'
              }`
            }
          >
            <Icon aria-hidden size={22} strokeWidth={1.5} />
            {label}
          </NavLink>
        ))}
      </div>
    </nav>
  )
}
