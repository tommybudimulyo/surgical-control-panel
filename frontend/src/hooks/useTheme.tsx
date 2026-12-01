import { createContext, ReactNode, useContext, useEffect, useState } from 'react'

export type Theme = 'light' | 'dark'

type Ctx = { theme: Theme; setTheme: (t: Theme) => void }
const ThemeContext = createContext<Ctx>({ theme: 'light', setTheme: () => {} })

/** Bungkus <App/> di main.tsx agar semua komponen bisa ganti tema. */
export function ThemeProvider({ children }: { children: ReactNode }) {
  const [theme, setTheme] = useState<Theme>(
    () => (localStorage.getItem('theme') as Theme) || 'light'
  )

  useEffect(() => {
    document.documentElement.dataset.theme = theme
    localStorage.setItem('theme', theme)
  }, [theme])

  return <ThemeContext.Provider value={{ theme, setTheme }}>{children}</ThemeContext.Provider>
}

export const useTheme = () => useContext(ThemeContext)
