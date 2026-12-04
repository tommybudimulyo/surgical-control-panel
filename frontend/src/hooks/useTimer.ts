import { useEffect, useState } from 'react'

/** Timer naik (up) atau turun (down), dalam detik. Default 00:00:00. */
export function useTimer(initial = 0, dir: 'up' | 'down' = 'up') {
  const [sec, setSec] = useState(initial)
  const [base, setBase] = useState(initial) // nilai awal untuk tombol reset
  const [running, setRunning] = useState(false)

  useEffect(() => {
    if (!running) return
    const id = setInterval(
      () => setSec(s => (dir === 'up' ? s + 1 : Math.max(0, s - 1))),
      1000
    )
    return () => clearInterval(id)
  }, [running, dir])

  // countdown berhenti otomatis saat mencapai 0
  useEffect(() => {
    if (dir === 'down' && sec === 0 && running) setRunning(false)
  }, [sec, running, dir])

  return {
    sec,
    h: String(Math.floor(sec / 3600)).padStart(2, '0'),
    m: String(Math.floor((sec % 3600) / 60)).padStart(2, '0'),
    s: String(sec % 60).padStart(2, '0'),
    running,
    toggle: () => {
      if (dir === 'down' && sec === 0) return // tidak ada yang dihitung mundur
      setRunning(r => !r)
    },
    reset: () => { setRunning(false); setSec(base) },
    /** Set waktu baru (detik); juga menjadi nilai reset. */
    setTime: (t: number) => { setRunning(false); setBase(t); setSec(t) },
  }
}
