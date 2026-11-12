import { useState } from 'react'
import type { PageId } from '../../App'
import Panel from '../ui/Panel'
import Toggle from '../ui/Toggle'
import Segmented from '../ui/Segmented'
import Stepper from '../ui/Stepper'

function DoorRow({ label, locked, onToggle }: { label: string; locked: boolean; onToggle: () => void }) {
  return (
    <>
      <div className="tile-title wide">🚪 {label}</div>
      <div className="door-row">
        <div className={`door-ico ${locked ? 'locked' : 'open'}`} />
        <Toggle on={locked} onChange={onToggle} onLabel="" offLabel="" icon="🔒" />
      </div>
    </>
  )
}

export default function ControlPanel({ go }: { go: (p: PageId) => void }) {
  const [temp, setTemp] = useState(25)
  const [hum, setHum] = useState(50)
  const [mainRoom, setMainRoom] = useState(false)
  const [anteRoom, setAnteRoom] = useState(false)
  const [pressure, setPressure] = useState<'left' | 'right'>('left')
  const [occ, setOcc] = useState<'left' | 'right'>('left')
  const [mainDoor, setMainDoor] = useState(true)
  const [sideDoor, setSideDoor] = useState(true)
  const [day, setDay] = useState(true)

  return (
    <Panel title="CONTROL SYSTEM" icon="🎚" className="ctrl">
      <div className="ctrl-grid">
        <div className="col">
          <Stepper label="TEMPERATURE" value={temp} unit="°C" min={16} max={30} onChange={setTemp} />
          <Stepper label="HUMIDITY" value={hum} unit="RH%" min={30} max={80} onChange={setHum} />
          <DoorRow label="MAIN DOOR" locked={mainDoor} onToggle={() => setMainDoor(v => !v)} />
          <DoorRow label="SIDE DOOR" locked={sideDoor} onToggle={() => setSideDoor(v => !v)} />
        </div>

        <div className="col">
          <div className="tile-title wide">☀ LIGHTING</div>
          <div className="light-row">
            <div className="tile-title">MAIN ROOM</div>
            <Toggle on={mainRoom} onChange={setMainRoom} />
          </div>
          <div className="light-row">
            <div className="tile-title">ANTE ROOM</div>
            <Toggle on={anteRoom} onChange={setAnteRoom} />
          </div>

          <div className="tile-title wide">PRESSURE</div>
          <Segmented left="NEGATIVE" right="POSITIVE" value={pressure} onChange={setPressure} />
          <div className="tile-title wide">OCCUPANCY</div>
          <Segmented left="OCCUPIED" right="UNOCCUPIED" value={occ} onChange={setOcc} />

          <div className="mode-grid">
            <div className="tile-title sm">◐ MODE</div>
            <div className="tile-title sm">⌬ FLOW DIAGRAM</div>
            <button className="btn tall" onClick={() => setDay(true)} data-active={day}>☀</button>
            <button className="btn tall big-label" onClick={() => go('hvac')}>HVAC</button>
            <button className="btn tall" onClick={() => setDay(false)} data-active={!day}>☾</button>
            <div className="stack">
              <div className="tile-title sm">RADIOLOGY VIEW</div>
              <button className="btn tall big-label" onClick={() => go('pacs')}>PACS</button>
            </div>
          </div>
        </div>
      </div>
    </Panel>
  )
}
