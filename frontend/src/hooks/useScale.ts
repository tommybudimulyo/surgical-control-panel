import { useEffect, useState } from 'react'

export const BASE_W = 1920
export const BASE_H = 1080

/** Skala kanvas 1920x1080 agar selalu muat di jendela (rasio terjaga). */
export function useScale() {
  const calc = () => Math.min(window.innerWidth / BASE_W, window.innerHeight / BASE_H)
  const [scale, setScale] = useState(calc)

  useEffect(() => {
    const onResize = () => setScale(calc())
    window.addEventListener('resize', onResize)
    return () => window.removeEventListener('resize', onResize)
  }, [])

  return scale
}
