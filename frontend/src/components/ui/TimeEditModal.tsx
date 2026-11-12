import { useState } from 'react'
import './TimeEditModal.css'

type Props = {
  title: string
  initial: number                 // detik
  onSave: (totalSeconds: number) => void
  onClose: () => void
}

const clamp = (v: string, max: number) =>
  Math.min(max, Math.max(0, parseInt(v || '0', 10) || 0))

/** Dialog untuk mengisi jam / menit / detik. */
export default function TimeEditModal({ title, initial, onSave, onClose }: Props) {
  const [h, setH] = useState(String(Math.floor(initial / 3600)))
  const [m, setM] = useState(String(Math.floor((initial % 3600) / 60)))
  const [s, setS] = useState(String(initial % 60))

  const save = () => onSave(clamp(h, 99) * 3600 + clamp(m, 59) * 60 + clamp(s, 59))
  const field = (label: string, v: string, set: (x: string) => void, max: number) => (
    <label>
      {label}
      <input type="number" min={0} max={max} value={v}
        onChange={e => set(e.target.value)}
        onFocus={e => e.target.select()} />
    </label>
  )

  return (
    <div className="tem-backdrop" onClick={onClose}>
      <div className="tem-card" onClick={e => e.stopPropagation()}>
        <h3>{title}</h3>
        <div className="tem-fields">
          {field('HOURS', h, setH, 99)}
          <span className="sep">:</span>
          {field('MIN', m, setM, 59)}
          <span className="sep">:</span>
          {field('SEC', s, setS, 59)}
        </div>
        <div className="tem-actions">
          <button className="btn" onClick={onClose}>CANCEL</button>
          <button className="btn" onClick={save}>SET</button>
        </div>
      </div>
    </div>
  )
}
