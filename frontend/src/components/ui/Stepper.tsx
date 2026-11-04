import SegDisplay from './SegDisplay'

type Props = { label: string; value: number; unit: string; min: number; max: number; onChange: (v: number) => void }

/** Judul + tombol − / + + display setpoint. */
export default function Stepper({ label, value, unit, min, max, onChange }: Props) {
  return (
    <div className="stepper">
      <div className="tile-title">{label}</div>
      <div className="row2">
        <button className="btn" onClick={() => onChange(Math.max(min, value - 1))}>−</button>
        <button className="btn" onClick={() => onChange(Math.min(max, value + 1))}>+</button>
      </div>
      <SegDisplay value={String(value)} unit={unit} />
    </div>
  )
}
