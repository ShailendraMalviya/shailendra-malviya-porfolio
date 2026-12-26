import { useCallback, useEffect, useMemo, useState, type ReactNode } from 'react'
import { CommandPalette } from '../components/CommandPalette'
import { Toast, type ToastState } from '../components/ui/Toast'
import { useTheme } from '../hooks/useTheme'
import { AppContext, type AppContextValue } from './app-context'

function isTypingTarget(target: EventTarget | null): boolean {
  return (
    target instanceof HTMLElement &&
    (target.isContentEditable || ['INPUT', 'TEXTAREA', 'SELECT'].includes(target.tagName))
  )
}

export function AppProvider({ children }: { children: ReactNode }) {
  const { theme, toggleTheme } = useTheme()
  const [paletteOpen, setPaletteOpen] = useState(false)
  const [toast, setToast] = useState<ToastState>(null)

  const notify = useCallback((message: string) => setToast({ id: Date.now(), message }), [])
  const openPalette = useCallback(() => setPaletteOpen(true), [])
  const closePalette = useCallback(() => setPaletteOpen(false), [])

  useEffect(() => {
    if (!toast) return
    const id = window.setTimeout(() => setToast(null), 2400)
    return () => window.clearTimeout(id)
  }, [toast])

  // Global shortcuts: Ctrl/⌘ + K toggles the command menu, “/” opens it.
  useEffect(() => {
    const onKeyDown = (e: KeyboardEvent) => {
      if ((e.metaKey || e.ctrlKey) && e.key.toLowerCase() === 'k') {
        e.preventDefault()
        setPaletteOpen((open) => !open)
      } else if (e.key === '/' && !isTypingTarget(e.target)) {
        e.preventDefault()
        setPaletteOpen(true)
      }
    }
    window.addEventListener('keydown', onKeyDown)
    return () => window.removeEventListener('keydown', onKeyDown)
  }, [])

  const value = useMemo<AppContextValue>(
    () => ({ theme, toggleTheme, openPalette, notify }),
    [theme, toggleTheme, openPalette, notify],
  )

  return (
    <AppContext.Provider value={value}>
      {children}
      <CommandPalette open={paletteOpen} onClose={closePalette} />
      <Toast toast={toast} />
    </AppContext.Provider>
  )
}
