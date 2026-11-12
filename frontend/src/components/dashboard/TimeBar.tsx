import { ReactNode, useState } from 'react'
import { useClock } from '../../hooks/useClock'
import { useTimer } from '../../hooks/useTimer'
import TimeEditModal from '../ui/TimeEditModal'

type TimeCardProps = {
  cls: string; title: string; ico: string
  h: string; m: string; s: string; foot: ReactNode
}

function TimeCard({ cls, title, ico, h, m, s, foot }: TimeCardProps) {
  return (
    <section className={`timecard ${cls}`}>
      <h2><span className="ico">{ico}</span> {title}</h2>
      <div className="tc-grid">
        {/* baris label */}
        <small>HOURS</small><span /><small>MIN</small><span /><small>SEC</small>
        {/* baris angka — titik dua ada di kolom tengah */}
        <span className="seg big">{h}</span>
        <span className="seg big colon">:</span>
        <span className="seg big">{m}</span>
        <span className="seg big colon">:</span>
        <span className="seg big">{s}</span>
      </div>
      <div className="tc-foot">{foot}</div>
    </section>
  )
}

/** Baris atas: OPERATION TIME | CLOCK | COUNTDOWN */
export default function TimeBar() {
  const clock = useClock()
  const op = useTimer(0, 'up')     // default 00:00:00, menghitung naik
  const cd = useTimer(0, 'down')   // default 00:00:00, diisi lewat tombol ✎
  const [editCd, setEditCd] = useState(false)

  return (
    <div className="time-bar">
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
          <button className="btn sq" onClick={() => setEditCd(true)}>✎</button>
          <button className="btn sq" onClick={cd.reset}>↺</button>
        </>} />

      {editCd && (
        <TimeEditModal
          title="SET COUNTDOWN"
          initial={cd.sec}
          onSave={t => { cd.setTime(t); setEditCd(false) }}
          onClose={() => setEditCd(false)}
        />
      )}
    </div>
  )
}
