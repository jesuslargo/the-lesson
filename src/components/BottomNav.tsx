import { NavLink } from 'react-router-dom'

const tabs = [
  { to: '/plan', label: 'Plan' },
  { to: '/library', label: 'Library' },
  { to: '/books', label: 'Books' },
  { to: '/saves', label: 'Saves' },
  { to: '/you', label: 'You' },
]

export function BottomNav() {
  return (
    <nav className="fixed bottom-0 left-1/2 -translate-x-1/2 w-full max-w-[430px] bg-paper border-t border-paper-3 z-40 safe-bottom">
      <div className="flex items-stretch justify-around h-[4.25rem]">
        {tabs.map(({ to, label }) => (
          <NavLink
            key={to}
            to={to}
            className={({ isActive }) =>
              `flex flex-1 items-center justify-center text-[13px] font-medium tracking-wide min-h-12 ${
                isActive ? 'text-ink' : 'text-ink-soft/70'
              }`
            }
          >
            {({ isActive }) => (
              <span className={`px-1 border-b-2 pb-0.5 ${isActive ? 'border-gold' : 'border-transparent'}`}>
                {label}
              </span>
            )}
          </NavLink>
        ))}
      </div>
    </nav>
  )
}
