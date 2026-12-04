import { useState } from 'react'
import { useTheme } from './hooks/useTheme'
import { useScale } from './hooks/useScale'
import DashboardPage from './pages/DashboardPage'
import HvacPage from './pages/HvacPage'
import PacsPage from './pages/PacsPage'

export type PageId = 'dashboard' | 'hvac' | 'pacs'

export default function App() {
  const { theme, toggle } = useTheme()
  const scale = useScale()
  const [page, setPage] = useState<PageId>('dashboard')
  const go = (p: PageId) => setPage(p)

  return (
    <div className="stage">
      <div className="canvas" style={{ transform: `translate(-50%, -50%) scale(${scale})` }}>
        {page === 'dashboard' && <DashboardPage go={go} />}
        {page === 'hvac' && <HvacPage go={go} />}
        {page === 'pacs' && <PacsPage go={go} />}
      </div>

      <button className="theme-toggle" onClick={toggle} title="Ganti tema">
        {theme === 'light' ? '☾' : '☀'}
      </button>
    </div>
  )
}
