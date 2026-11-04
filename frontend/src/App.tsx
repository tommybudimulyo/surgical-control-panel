import { useState } from 'react'
import { useTheme } from './hooks/useTheme'
import DashboardPage from './pages/DashboardPage'
import HvacPage from './pages/HvacPage'
import PacsPage from './pages/PacsPage'

export type PageId = 'dashboard' | 'hvac' | 'pacs'

export default function App() {
  const { theme, toggle } = useTheme()
  const [page, setPage] = useState<PageId>('dashboard')
  const go = (p: PageId) => setPage(p)

  return (
    <div className="stage">
      {page === 'dashboard' && <DashboardPage go={go} />}
      {page === 'hvac' && <HvacPage go={go} />}
      {page === 'pacs' && <PacsPage go={go} />}

      <button className="theme-toggle" onClick={toggle} title="Ganti tema">
        {theme === 'light' ? '☾' : '☀'}
      </button>
    </div>
  )
}
