import { useCallback, useState } from 'react'
import { flushSync } from 'react-dom'
import { prefersReducedMotion } from '../lib/utils'

export type Theme = 'light' | 'dark'

const STORAGE_KEY = 'theme'
const THEME_COLORS: Record<Theme, string> = { dark: '#07080a', light: '#fafaf9' }

const readTheme = (): Theme => (document.documentElement.classList.contains('dark') ? 'dark' : 'light')

function applyTheme(theme: Theme) {
  document.documentElement.classList.toggle('dark', theme === 'dark')
  document.querySelector('meta[name="theme-color"]')?.setAttribute('content', THEME_COLORS[theme])
  try {
    localStorage.setItem(STORAGE_KEY, theme)
  } catch {
    /* storage unavailable (private mode) — theme still applies for this visit */
  }
}

export type ThemeOrigin = { x: number; y: number }

export function useTheme() {
  const [theme, setTheme] = useState<Theme>(readTheme)

  /** Toggles the theme with a circular reveal from `origin` where supported. */
  const toggleTheme = useCallback((origin?: ThemeOrigin) => {
    const next: Theme = readTheme() === 'dark' ? 'light' : 'dark'
    const commit = () => {
      applyTheme(next)
      flushSync(() => setTheme(next))
    }

    if (!('startViewTransition' in document) || prefersReducedMotion()) {
      commit()
      return
    }

    const x = origin?.x ?? window.innerWidth / 2
    const y = origin?.y ?? 0
    const transition = document.startViewTransition(commit)
    transition.ready
      .then(() => {
        const radius = Math.hypot(Math.max(x, window.innerWidth - x), Math.max(y, window.innerHeight - y))
        document.documentElement.animate(
          { clipPath: [`circle(0px at ${x}px ${y}px)`, `circle(${radius}px at ${x}px ${y}px)`] },
          { duration: 550, easing: 'cubic-bezier(0.4, 0, 0.2, 1)', pseudoElement: '::view-transition-new(root)' },
        )
      })
      .catch(() => {})
  }, [])

  return { theme, toggleTheme }
}
