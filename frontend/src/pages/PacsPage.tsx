import type { PageId } from '../App'

/** Halaman PACS: overlay "System Is Under Maintenance" di atas gambar radiologi blur. */
export default function PacsPage({ go }: { go: (p: PageId) => void }) {
  return (
    <div className="pacs">
      <div className="pacs-bg" />
      <div className="pacs-card">
        <svg viewBox="0 0 64 64" width="150" height="150" fill="none" stroke="currentColor" strokeWidth="3.5" strokeLinejoin="round">
          <circle cx="24" cy="24" r="6" />
          <circle cx="24" cy="24" r="16" strokeDasharray="8 4" />
          <circle cx="46" cy="46" r="4" fill="currentColor" />
          <circle cx="46" cy="46" r="10" fill="none" strokeDasharray="5 3" />
        </svg>
        <p>System Is Under Maintenance</p>
        <button className="btn menu" onClick={() => go('dashboard')}>MAIN MENU</button>
      </div>
    </div>
  )
}
