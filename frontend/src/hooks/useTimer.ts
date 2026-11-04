import { useEffect, useState } from 'react'

/** Timer naik (up) atau turun (down), dalam detik. */
export function useTimer(initial: number, dir: 'up' | 'down') {
  const [sec, setSec] = useState(initial)
  const [running, setRunning] = useState(false)

  useEffect(() => {
    if (!running) return
    const id = setInterval(
      () => setSec(s => (dir === 'up' ? s + 1 : Math.max(0, s - 1))),
      1000
    )
    return () => clearInterval(id)
  }, [running, dir])

  return {
    h: String(Math.floor(sec / 3600)).padStart(2, '0'),
    m: String(Math.floor((sec % 3600) / 60)).padStart(2, '0'),
    s: String(sec % 60).padStart(2, '0'),
    running,
    toggle: () => setRunning(r => !r),
    reset: () => { setRunning(false); setSec(initial) },
    set: setSec,
  }
}
