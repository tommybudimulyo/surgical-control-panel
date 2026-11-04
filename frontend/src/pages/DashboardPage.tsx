import { useState, ReactNode } from 'react'
import type { PageId } from '../App'
import Panel from '../components/ui/Panel'
import Toggle from '../components/ui/Toggle'
import Segmented from '../components/ui/Segmented'
import Stepper from '../components/ui/Stepper'
import SegDisplay from '../components/ui/SegDisplay'
import { useClock } from '../hooks/useClock'
import { useTimer } from '../hooks/useTimer'

/* ---------- data statis (nanti ganti dengan data dari Go/Wails) ---------- */
const GAS = [
  { name: 'OXYGEN', cls: 'g-o2', v: '6.88', u: 'Bar', st: 'VERY LOW' },
  { name: 'NITROUS OXIDE', cls: 'g-n2o', v: '2.35', u: 'Bar', st: 'VERY LOW' },
  { name: 'MEDICAL AIR', cls: 'g-air', v: '2.89', u: 'Bar', st: 'VERY LOW' },
  { name: 'VACUUM', cls: 'g-vac', v: '2.89', u: 'inH', st: 'VERY LOW' },
  { name: 'INSTRUMENT AIR', cls: 'g-inst', v: '2.89', u: 'Bar', st: 'VERY LOW' },
  { name: 'CARBON DIOXIDE', cls: 'g-co2', v: '2.89', u: 'Bar', st: 'VERY LOW' },
]
const AIR = [
  { name: 'PM2.5', v: '2.89', u: 'ug/m³' },
  { name: 'O²', v: '2.89', u: 'ug/m³' },
  { name: 'CO²', v: '2.89', u: 'ug/m³' },
]
const ENV = [
  { label: 'TEMPERATURE', v: '24.5', u: '°c', ico: '🌡' },
  { label: 'HUMIDITY', v: '50.8', u: 'RH%', ico: '💧' },
  { label: 'ROOM PRESSURE', v: '50.8', u: 'Pa', ico: '⏲' },
  { label: 'AIR CHANGE', v: '50.8', u: 'Hr.↻', ico: '🌬' },
]

/* ---------- bagian kecil ---------- */
type TimeCardProps = {
  cls: string; title: string; ico: string
  h: string; m: string; s: string; foot: ReactNode
}

function TimeCard({ cls, title, ico, h, m, s, foot }: TimeCardProps) {
  return (
    <section className={`timecard ${cls}`}>
      <h2><span className="ico">{ico}</span> {title}</h2>
      <div className="tc-grid">
        <small>HOURS</small><small>MIN</small><small>SEC</small>
        <span className="seg big">{h}</span>
        <span className="seg big">{m}</span>
        <span className="seg big">{s}</span>
      </div>
      <div className="tc-foot">{foot}</div>
    </section>
  )
}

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

/* ---------- halaman ---------- */
export default function DashboardPage({ go }: { go: (p: PageId) => void }) {
  const clock = useClock()
  const op = useTimer(4 * 3600 + 8 * 60 + 50, 'up')
  const cd = useTimer(6 * 3600 + 20 * 60 + 40, 'down')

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
    <div className="dash">
      {/* ===== baris atas: 3 kartu waktu ===== */}
      <TimeCard cls="tc-op" title="OPERATION TIME" ico="⏱" h={op.h} m={op.m} s={op.s}
        foot={<>
          <button className="btn sq" onClick={op.toggle}>{op.running ? '❚❚' : '▶'}</button>
          <button className="btn sq" onClick={op.reset}>↺</button>
        </>} />
      <TimeCard cls="tc-clock" title="CLOCK" ico="🕒" h={clock.h} m={clock.m} s={clock.s}
        foot={<span className="seg date">{clock.date}</span>} />
      <TimeCard cls="tc-cd" title="COUNTDOWN" ico="⏳" h={cd.h} m={cd.m} s={cd.s}
        foot={<>
          <button className="btn sq" onClick={cd.toggle}>{cd.running ? '❚❚' : '▶'}</button>
          <button className="btn sq" onClick={() => cd.set(s => s + 600)}>✎</button>
          <button className="btn sq" onClick={cd.reset}>↺</button>
        </>} />

      {/* ===== ENVIRONMENT ===== */}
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

      {/* ===== CONTROL SYSTEM ===== */}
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

      {/* ===== kolom kanan ===== */}
      <div className="right">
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
      </div>
    </div>
  )
}
