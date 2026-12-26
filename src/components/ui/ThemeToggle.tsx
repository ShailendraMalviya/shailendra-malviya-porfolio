import { AnimatePresence, motion } from 'motion/react'
import { LuMoon, LuSun } from 'react-icons/lu'
import { useApp } from '../../context/app-context'
import { cn } from '../../lib/utils'
import { button } from './styles'

export function ThemeToggle({ className }: { className?: string }) {
  const { theme, toggleTheme } = useApp()
  const isDark = theme === 'dark'
  const label = isDark ? 'Switch to light theme' : 'Switch to dark theme'

  return (
    <button
      type="button"
      aria-label={label}
      title={label}
      className={cn(button.icon, 'overflow-hidden', className)}
      onClick={(e) => {
        const rect = e.currentTarget.getBoundingClientRect()
        toggleTheme({ x: rect.left + rect.width / 2, y: rect.top + rect.height / 2 })
      }}
    >
      <AnimatePresence mode="wait" initial={false}>
        <motion.span
          key={theme}
          initial={{ rotate: -90, opacity: 0, scale: 0.5 }}
          animate={{ rotate: 0, opacity: 1, scale: 1 }}
          exit={{ rotate: 90, opacity: 0, scale: 0.5 }}
          transition={{ duration: 0.2 }}
          className="grid place-items-center"
        >
          {isDark ? <LuMoon className="size-4" /> : <LuSun className="size-4" />}
        </motion.span>
      </AnimatePresence>
    </button>
  )
}
