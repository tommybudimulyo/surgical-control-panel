type Props = {
  on: boolean
  onChange: (v: boolean) => void
  onLabel?: string
  offLabel?: string
  icon?: string
}

/** Switch pill: bulatan putih + label (ON/OFF). */
export default function Toggle({ on, onChange, onLabel = 'ON', offLabel = 'OFF', icon }: Props) {
  return (
    <button className={`toggle ${on ? 'on' : 'off'}`} onClick={() => onChange(!on)}>
      <span className="knob">{icon}</span>
      <span className="lbl">{on ? onLabel : offLabel}</span>
    </button>
  )
}
