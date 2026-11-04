import { useEffect, useState } from 'react'

export function useClock() {
  const [now, setNow] = useState(new Date())
  useEffect(() => {
    const id = setInterval(() => setNow(new Date()), 1000)
    return () => clearInterval(id)
  }, [])
  const p = (n: number) => String(n).padStart(2, '0')
  return {
    h: p(now.getHours()),
    m: p(now.getMinutes()),
    s: p(now.getSeconds()),
    date: `${p(now.getDate())}/${p(now.getMonth() + 1)}/${now.getFullYear()}`,
  }
}
