/** Ikon tema: pakai currentColor, jadi warnanya mengikuti teks tema. */

export function SunIcon({ size = 80 }: { size?: number }) {
  const rays = Array.from({ length: 8 }, (_, i) => i * 45)
  return (
    <svg className="mode-ico" width={size} height={size} viewBox="0 0 100 100">
      <circle cx="50" cy="50" r="19" fill="currentColor" />
      {rays.map(a => (
        <line key={a} x1="50" y1="14" x2="50" y2="26" stroke="currentColor"
          strokeWidth="8" strokeLinecap="round" transform={`rotate(${a} 50 50)`} />
      ))}
    </svg>
  )
}

/** Bintang 4 sudut */
const star = (cx: number, cy: number, s: number) => {
  const k = s * 0.28
  return `M${cx},${cy - s} L${cx + k},${cy - k} L${cx + s},${cy} L${cx + k},${cy + k} L${cx},${cy + s} L${cx - k},${cy + k} L${cx - s},${cy} L${cx - k},${cy - k}Z`
}

export function MoonIcon({ size = 80 }: { size?: number }) {
  return (
    <svg className="mode-ico" width={size} height={size} viewBox="0 0 100 100">
      <defs>
        <mask id="moon-cut">
          <rect width="100" height="100" fill="#fff" />
          <circle cx="66" cy="38" r="27" fill="#000" />
        </mask>
      </defs>
      <circle cx="44" cy="58" r="34" fill="currentColor" mask="url(#moon-cut)" />
      <path d={star(70, 22, 9)} fill="currentColor" />
      <path d={star(84, 46, 8)} fill="currentColor" />
    </svg>
  )
}

/** Ikon kecil di judul "MODE" (lingkaran setengah terisi) */
export function ModeIcon({ size = 22 }: { size?: number }) {
  return (
    <svg width={size} height={size} viewBox="0 0 24 24" style={{ verticalAlign: 'middle' }}>
      <circle cx="12" cy="12" r="11" fill="currentColor" />
      <path d="M12 3a9 9 0 0 0 0 18z" fill="var(--tile-title-flat, #dcebfa)" />
      <circle cx="12" cy="12" r="3" fill="currentColor" />
    </svg>
  )
}
