type Props = { value: string; unit?: string; className?: string }

/** Angka bergaya 7-segmen. Ganti font di style.css (.seg) jika punya DSEG7. */
export default function SegDisplay({ value, unit, className = '' }: Props) {
  return (
    <div className={`segbox ${className}`}>
      <span className="seg">{value}</span>
      {unit && <span className="unit">{unit}</span>}
    </div>
  )
}
