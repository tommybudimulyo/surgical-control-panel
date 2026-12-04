type Props = {
  on: boolean
  onChange: (v: boolean) => void
  onLabel?: string
  offLabel?: string
  icon?: string
  pillKnob?: boolean
}

/** Switch pill: bulatan putih + label (ON/OFF) atau gembok. */
export default function Toggle({
  on,
  onChange,
  onLabel = 'ON',
  offLabel = 'OFF',
  icon,
  pillKnob = false,
}: Props) {
  return (
    <button
      type="button"
      className={`toggle ${on ? 'on' : 'off'} ${pillKnob ? 'pill-knob' : ''}`}
      onClick={() => onChange(!on)}
    >
      <span className="knob">{icon}</span>
      {(on ? onLabel : offLabel) && (
        <span className="lbl">{on ? onLabel : offLabel}</span>
      )}
    </button>
  )
}