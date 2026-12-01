import type { PageId } from '../App'

/** Halaman PACS: overlay "System Is Under Maintenance" di atas gambar radiologi blur. */
export default function PacsPage({ go }: { go: (p: PageId) => void }) {
  return (
    <div className="pacs">
      <div className="pacs-bg" />
      <div className="pacs-card">
        <button className="btn menu" onClick={() => go('dashboard')}>MAIN MENU</button>
      </div>
    </div>
  )
}
