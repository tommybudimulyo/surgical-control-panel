type Props = { left: string; right: string; value: 'left' | 'right'; onChange: (v: 'left' | 'right') => void }

/** Slider 2 pilihan: NEGATIVE|POSITIVE, OCCUPIED|UNOCCUPIED. */
export default function Segmented({ left, right, value, onChange }: Props) {
  return (
    <button
      className={`segmented ${value}`}
      onClick={() => onChange(value === 'left' ? 'right' : 'left')}
    >
      <span className="thumb">{value === 'left' ? left : right}</span>
      <span className="ghost">{value === 'left' ? right : left}</span>
    </button>
  )
}
