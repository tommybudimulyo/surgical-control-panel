import { useEffect, useState } from 'react'
import type { PageId } from '../../App'
import Toggle from '../ui/Toggle'
import Segmented from '../ui/Segmented'

export default function ControlPanel({ go }: { go: (p: PageId) => void }) {
  const [temp, setTemp] = useState(25)
  const [hum, setHum] = useState(50)
  const [mainRoom, setMainRoom] = useState(false)
  const [anteRoom, setAnteRoom] = useState(false)
  const [pressure, setPressure] = useState<'left' | 'right'>('left')
  const [occ, setOcc] = useState<'left' | 'right'>('left')
  const [mainDoorLocked, setMainDoorLocked] = useState(true)
  const [sideDoorLocked, setSideDoorLocked] = useState(true)

  const [theme, setTheme] = useState<'light' | 'dark'>(() => {
    return (document.documentElement.dataset.theme as 'light' | 'dark') || 'dark'
  })

  useEffect(() => {
    document.documentElement.dataset.theme = theme
  }, [theme])

  // Sinkronisasi Main Door <-> Occupancy
  const handleMainDoorToggle = () => {
    setMainDoorLocked((prevLocked) => {
      const nextLocked = !prevLocked
      // nextLocked = false (unlock) -> 'right' (UNOCCUPIED)
      // nextLocked = true  (lock)   -> 'left'  (OCCUPIED)
      setOcc(nextLocked ? 'left' : 'right')
      return nextLocked
    })
  }

  const handleOccupancyChange = (nextOcc: 'left' | 'right') => {
    setOcc(nextOcc)
    // 'left' (OCCUPIED) -> lock (true)
    // 'right' (UNOCCUPIED) -> unlock (false)
    setMainDoorLocked(nextOcc === 'left')
  }

  return (
    <section className="panel ctrl ctrl-svg-mode" aria-label="Control System">
      {/* Layer Background SVG */}
      <div className="ctrl-bg-layer" />

      {/* ================= TEMPERATURE ================= */}
      {/* Tombol Minus (-) */}
      <button
        type="button"
        aria-label="Decrease Temperature"
        className="ctrl-overlay ctrl-step-btn"
        style={{ left: '3.5%', top: '17.4%', width: '15.3%', height: '5.5%' }}
        onClick={() => setTemp((v) => Math.max(16, v - 1))}
      />
      {/* Tombol Plus (+) */}
      <button
        type="button"
        aria-label="Increase Temperature"
        className="ctrl-overlay ctrl-step-btn"
        style={{ left: '20.5%', top: '17.4%', width: '15.3%', height: '5.5%' }}
        onClick={() => setTemp((v) => Math.min(30, v + 1))}
      />
      {/* Angka Temperature (sebelah kiri kotak °C) */}
      <div
        className="ctrl-overlay ctrl-digit"
        style={{ left: '7.8%', top: '24.0%', width: '24.5%', height: '6.6%' }}
      >
        {temp}
      </div>

      {/* ================= HUMIDITY ================= */}
      {/* Tombol Minus (-) */}
      <button
        type="button"
        aria-label="Decrease Humidity"
        className="ctrl-overlay ctrl-step-btn"
        style={{ left: '3.5%', top: '41.0%', width: '15.3%', height: '5.5%' }}
        onClick={() => setHum((v) => Math.max(30, v - 1))}
      />
      {/* Tombol Plus (+) */}
      <button
        type="button"
        aria-label="Increase Humidity"
        className="ctrl-overlay ctrl-step-btn"
        style={{ left: '20.5%', top: '41.0%', width: '15.3%', height: '5.5%' }}
        onClick={() => setHum((v) => Math.min(80, v + 1))}
      />
      {/* Angka Humidity (sebelah kiri kotak RH%) */}
      <div
        className="ctrl-overlay ctrl-digit"
        style={{ left: '7.8%', top: '47.7%', width: '24.5%', height: '6.6%' }}
      >
        {hum}
      </div>

      {/* ================= MAIN DOOR ================= */}
      {/* Ikon Pintu: door-close (locked) / door-open (unlocked) */}
      <div
        className={`ctrl-overlay ctrl-door-ico ${mainDoorLocked ? 'closed' : 'open'}`}
        style={{ left: '3.8%', top: '68.1%', width: '10.4%', height: '10.1%' }}
      />
      {/* Tombol Lock / Unlock SVG */}
      <button
        type="button"
        aria-label={mainDoorLocked ? 'Unlock Main Door' : 'Lock Main Door'}
        className={`ctrl-overlay ctrl-lock-btn ${mainDoorLocked ? 'locked' : 'unlocked'}`}
        style={{ left: '17.8%', top: '69.0%', width: '18.5%', height: '6.6%' }}
        onClick={handleMainDoorToggle}
      />

      {/* ================= SIDE DOOR ================= */}
      {/* Ikon Pintu: door-close (locked) / door-open (unlocked) */}
      <div
        className={`ctrl-overlay ctrl-door-ico ${sideDoorLocked ? 'closed' : 'open'}`}
        style={{ left: '3.8%', top: '88.7%', width: '10.4%', height: '10.1%' }}
      />
      {/* Tombol Lock / Unlock SVG */}
      <button
        type="button"
        aria-label={sideDoorLocked ? 'Unlock Side Door' : 'Lock Side Door'}
        className={`ctrl-overlay ctrl-lock-btn ${sideDoorLocked ? 'locked' : 'unlocked'}`}
        style={{ left: '17.8%', top: '89.7%', width: '18.5%', height: '6.6%' }}
        onClick={() => setSideDoorLocked((v) => !v)}
      />

      {/* ================= LIGHTING ================= */}
      {/* Toggle Main Room */}
      <div
        className="ctrl-overlay"
        style={{ left: '77.8%', top: '18.0%', width: '19.1%', height: '6.2%' }}
      >
        <Toggle on={mainRoom} onChange={setMainRoom} onLabel="ON" offLabel="OFF" />
      </div>
      {/* Toggle Ante Room */}
      <div
        className="ctrl-overlay"
        style={{ left: '77.8%', top: '26.2%', width: '19.1%', height: '6.2%' }}
      >
        <Toggle on={anteRoom} onChange={setAnteRoom} onLabel="ON" offLabel="OFF" />
      </div>

      {/* ================= PRESSURE ================= */}
      <div
        className="ctrl-overlay"
        style={{ left: '40.5%', top: '41.0%', width: '56.4%', height: '6.6%' }}
      >
        <Segmented left="NEGATIVE" right="POSITIVE" value={pressure} onChange={setPressure} />
      </div>

      {/* ================= OCCUPANCY ================= */}
      <div
        className="ctrl-overlay"
        style={{ left: '40.5%', top: '56.1%', width: '56.4%', height: '6.6%' }}
      >
        <Segmented left="OCCUPIED" right="UNOCCUPIED" value={occ} onChange={handleOccupancyChange} />
      </div>

      {/* ================= MODE (THEME LIGHT / DARK) & NAVIGATION ================= */}
      {/* Button Theme Light (Ikon Matahari) */}
      <button
        type="button"
        title="Light Theme"
        aria-label="Light Theme"
        className="ctrl-overlay ctrl-action-btn"
        style={{ left: '40.6%', top: '70.3%', width: '16.8%', height: '13.1%' }}
        onClick={() => setTheme('light')}
        data-active={theme === 'light'}
      />
      {/* Button Theme Dark (Ikon Bulan) */}
      <button
        type="button"
        title="Dark Theme"
        aria-label="Dark Theme"
        className="ctrl-overlay ctrl-action-btn"
        style={{ left: '40.8%', top: '85.3%', width: '16.9%', height: '13.3%' }}
        onClick={() => setTheme('dark')}
        data-active={theme === 'dark'}
      />

      {/* Button HVAC */}
      <button
        type="button"
        aria-label="Open HVAC Flow Diagram"
        className="ctrl-overlay ctrl-action-btn"
        style={{ left: '59.1%', top: '70.3%', width: '37.4%', height: '10.6%' }}
        onClick={() => go('hvac')}
      />

      {/* Button PACS */}
      <button
        type="button"
        aria-label="Open PACS Radiology View"
        className="ctrl-overlay ctrl-action-btn"
        style={{ left: '59.5%', top: '87.9%', width: '37.4%', height: '10.7%' }}
        onClick={() => go('pacs')}
      />
    </section>
  )
}