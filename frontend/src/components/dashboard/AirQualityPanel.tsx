import Panel from '../ui/Panel'
import SegDisplay from '../ui/SegDisplay'

const AIR = [
  { name: 'PM2.5', v: '2.89', u: 'ug/m³' },
  { name: 'O²', v: '2.89', u: 'ug/m³' },
  { name: 'CO²', v: '2.89', u: 'ug/m³' },
]

export default function AirQualityPanel() {
  return (
    <Panel title="AIR QUALITY" icon="≋" className="aq">
      <div className="gas-grid">
        {AIR.map(a => (
          <div className="gascard" key={a.name}>
            <div className="gas-name aq-name">{a.name}</div>
            <SegDisplay value={a.v} unit={a.u} />
            <div className="status">WARNING</div>
          </div>
        ))}
      </div>
    </Panel>
  )
}
