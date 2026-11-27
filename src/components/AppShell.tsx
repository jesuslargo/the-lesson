import { Navigate, Outlet } from 'react-router-dom'
import { useAppState } from '../context/AppState'
import { BottomNav } from './BottomNav'

export function AppShell() {
  const { state } = useAppState()
  if (!state.onboarded) return <Navigate to="/" replace />
  return (
    <div className="app-shell">
      <div className="pb-nav min-h-dvh">
        <Outlet />
      </div>
      <BottomNav />
    </div>
  )
}

export function BareShell() {
  return (
    <div className="app-shell min-h-dvh">
      <Outlet />
    </div>
  )
}
