import Panel from '../ui/Panel'
import SegDisplay from '../ui/SegDisplay'

const GAS = [
  { name: 'OXYGEN', cls: 'g-o2', v: '6.88', u: 'Bar', st: 'VERY LOW' },
  { name: 'NITROUS OXIDE', cls: 'g-n2o', v: '2.35', u: 'Bar', st: 'VERY LOW' },
  { name: 'MEDICAL AIR', cls: 'g-air', v: '2.89', u: 'Bar', st: 'VERY LOW' },
  { name: 'VACUUM', cls: 'g-vac', v: '2.89', u: 'inH', st: 'VERY LOW' },
  { name: 'INSTRUMENT AIR', cls: 'g-inst', v: '2.89', u: 'Bar', st: 'VERY LOW' },
  { name: 'CARBON DIOXIDE', cls: 'g-co2', v: '2.89', u: 'Bar', st: 'VERY LOW' },
]

export default function MedicalGasPanel() {
  return (
    <Panel title="MEDICAL GAS STATUS" icon="✚" className="gas">
      <div className="gas-grid">
        {GAS.map(g => (
          <div className="gascard" key={g.name}>
            <div className={`gas-name ${g.cls}`}>{g.name}</div>
            <SegDisplay value={g.v} unit={g.u} />
            <div className="status">{g.st}</div>
          </div>
        ))}
      </div>
    </Panel>
  )
}
