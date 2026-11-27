import { BrowserRouter, Navigate, Route, Routes } from 'react-router-dom'
import { AppStateProvider } from './context/AppState'
import { AppShell, BareShell } from './components/AppShell'
import { WelcomePage } from './pages/WelcomePage'
import { OnboardingPage } from './pages/OnboardingPage'
import { PlanPage } from './pages/PlanPage'
import { LibraryPage } from './pages/LibraryPage'
import { CategoryPage } from './pages/CategoryPage'
import { CoachPage } from './pages/CoachPage'
import { BooksPage } from './pages/BooksPage'
import { SavesPage } from './pages/SavesPage'
import { AskProPage } from './pages/AskProPage'
import { YouPage } from './pages/YouPage'

const basename = import.meta.env.BASE_URL.replace(/\/$/, '') || '/'

export default function App() {
  return (
    <AppStateProvider>
      <BrowserRouter basename={basename}>
        <Routes>
          <Route element={<BareShell />}>
            <Route path="/" element={<WelcomePage />} />
            <Route path="/onboarding" element={<OnboardingPage />} />
          </Route>
          <Route element={<AppShell />}>
            <Route path="/plan" element={<PlanPage />} />
            <Route path="/library" element={<LibraryPage />} />
            <Route path="/library/:categoryId" element={<CategoryPage />} />
            <Route path="/coaches/:coachId" element={<CoachPage />} />
            <Route path="/books" element={<BooksPage />} />
            <Route path="/saves" element={<SavesPage />} />
            <Route path="/ask" element={<AskProPage />} />
            <Route path="/you" element={<YouPage />} />
          </Route>
          <Route path="*" element={<Navigate to="/" replace />} />
        </Routes>
      </BrowserRouter>
    </AppStateProvider>
  )
}
