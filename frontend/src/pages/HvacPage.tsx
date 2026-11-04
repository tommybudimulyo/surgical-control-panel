import type { PageId } from '../App'

// TODO langkah 2: diagram HVAC (duct, heater, fan, filter, gauge)
export default function HvacPage({ go }: { go: (p: PageId) => void }) {
  return (
    <div className="dash" style={{ display: 'grid', placeItems: 'center' }}>
      <div>
        <h1>HVAC (segera)</h1>
        <button className="btn" onClick={() => go('dashboard')}>⌂ Kembali</button>
      </div>
    </div>
  )
}
