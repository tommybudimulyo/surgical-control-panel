import Panel from '../ui/Panel'

const ENV = [
  { label: 'TEMPERATURE', v: '24.5', u: '°c', ico: '🌡' },
  { label: 'HUMIDITY', v: '50.8', u: 'RH%', ico: '💧' },
  { label: 'ROOM PRESSURE', v: '50.8', u: 'Pa', ico: '⏲' },
  { label: 'AIR CHANGE', v: '50.8', u: 'Hr.↻', ico: '🌬' },
]

export default function EnvironmentPanel() {
  return (
    <Panel title="ENVIRONMENT" icon="◎" className="env">
      {ENV.map(e => (
        <div className="envtile" key={e.label}>
          <span className="tag">{e.label}</span>
          <span className="bgico">{e.ico}</span>
          <span className="val">{e.v}</span>
          <span className="u">{e.u}</span>
        </div>
      ))}
    </Panel>
  )
}
