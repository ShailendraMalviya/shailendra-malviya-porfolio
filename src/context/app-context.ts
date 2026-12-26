import { createContext, useContext } from 'react'
import type { Theme, ThemeOrigin } from '../hooks/useTheme'

export type AppContextValue = {
  theme: Theme
  toggleTheme: (origin?: ThemeOrigin) => void
  openPalette: () => void
  notify: (message: string) => void
}

export const AppContext = createContext<AppContextValue | null>(null)

export function useApp(): AppContextValue {
  const ctx = useContext(AppContext)
  if (!ctx) throw new Error('useApp must be used inside <AppProvider>')
  return ctx
}
