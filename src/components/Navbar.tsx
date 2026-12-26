import { AnimatePresence, motion } from 'motion/react'
import { useEffect, useState } from 'react'
import { LuArrowUpRight, LuDownload, LuMenu, LuSearch, LuX } from 'react-icons/lu'
import { useApp } from '../context/app-context'
import { links, navItems, profile } from '../data/portfolio'
import { useActiveSection, useLockBody, useScrolled } from '../hooks/dom'
import { cn, isMac, scrollToSection } from '../lib/utils'
import { Logo } from './ui/Logo'
import { SocialLinks } from './ui/SocialLinks'
import { button } from './ui/styles'
import { ThemeToggle } from './ui/ThemeToggle'

const SECTION_IDS = ['home', ...navItems.map((n) => n.id)]

export function Navbar() {
  const active = useActiveSection(SECTION_IDS)
  const scrolled = useScrolled()
  const { openPalette } = useApp()
  const [menuOpen, setMenuOpen] = useState(false)
  useLockBody(menuOpen)

  useEffect(() => {
    if (!menuOpen) return
    const onKeyDown = (e: KeyboardEvent) => e.key === 'Escape' && setMenuOpen(false)
    const onResize = () => window.innerWidth >= 768 && setMenuOpen(false)
    window.addEventListener('keydown', onKeyDown)
    window.addEventListener('resize', onResize)
    return () => {
      window.removeEventListener('keydown', onKeyDown)
      window.removeEventListener('resize', onResize)
    }
  }, [menuOpen])

  const go = (id: string) => {
    setMenuOpen(false)
    requestAnimationFrame(() => scrollToSection(id))
  }

  return (
    <header className="fixed inset-x-0 top-0 z-50 px-3 pt-3 sm:px-4">
      <nav
        aria-label="Primary"
        className={cn(
          'mx-auto flex h-14 max-w-6xl items-center justify-between gap-3 rounded-2xl border pr-2 pl-2.5 transition-[background-color,border-color,box-shadow] duration-300',
          scrolled || menuOpen
            ? 'border-line bg-bg/75 shadow-[0_10px_40px_-16px_var(--shadow)] backdrop-blur-xl'
            : 'border-transparent',
        )}
      >
        <a
          href="#home"
          onClick={(e) => {
            e.preventDefault()
            go('home')
          }}
          className="flex items-center gap-2.5 rounded-xl"
          aria-label={`${profile.name}, back to top`}
        >
          <Logo />
          <span className="hidden text-[15px] font-semibold tracking-tight sm:block">{profile.name}</span>
        </a>

        <ul className="hidden items-center gap-0.5 md:flex">
          {navItems.map((item) => {
            const isActive = active === item.id
            return (
              <li key={item.id}>
                <a
                  href={`#${item.id}`}
                  aria-current={isActive ? 'location' : undefined}
                  onClick={(e) => {
                    e.preventDefault()
                    go(item.id)
                  }}
                  className={cn(
                    'relative isolate rounded-full px-3.5 py-1.5 text-sm transition-colors',
                    isActive ? 'text-fg' : 'text-muted hover:text-fg',
                  )}
                >
                  {isActive && (
                    <motion.span
                      layoutId="nav-active"
                      className="absolute inset-0 -z-10 rounded-full border border-line bg-surface-2"
                      transition={{ type: 'spring', bounce: 0.18, duration: 0.5 }}
                    />
                  )}
                  {item.label}
                </a>
              </li>
            )
          })}
        </ul>

        <div className="flex items-center gap-1.5">
          <button
            type="button"
            onClick={openPalette}
            aria-label="Open command menu"
            className="hidden h-9 items-center gap-2 rounded-xl border border-line bg-surface/70 pr-1.5 pl-3 text-[13px] text-muted backdrop-blur transition-colors hover:border-line-strong hover:text-fg lg:inline-flex"
          >
            <LuSearch className="size-3.5" />
            <span>Quick menu</span>
            <kbd className="rounded-md border border-line bg-surface-2 px-1.5 py-0.5 text-[10.5px] text-subtle">
              {isMac() ? '⌘' : 'Ctrl'} K
            </kbd>
          </button>
          <ThemeToggle />
          {links.resume && (
            <a href={links.resume} download className={cn(button.small, 'hidden bg-fg text-bg hover:opacity-90 sm:inline-flex')}>
              Resume <LuDownload className="size-3.5" />
            </a>
          )}
          <button
            type="button"
            className={cn(button.icon, 'md:hidden')}
            aria-label={menuOpen ? 'Close menu' : 'Open menu'}
            aria-expanded={menuOpen}
            aria-controls="mobile-menu"
            onClick={() => setMenuOpen((o) => !o)}
          >
            {menuOpen ? <LuX className="size-4.5" /> : <LuMenu className="size-4.5" />}
          </button>
        </div>
      </nav>

      <AnimatePresence>
        {menuOpen && (
          <motion.div
            id="mobile-menu"
            initial={{ opacity: 0, y: -8, scale: 0.98 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: -8, scale: 0.98 }}
            transition={{ duration: 0.2, ease: 'easeOut' }}
            className="mx-auto mt-2 max-w-6xl origin-top overflow-hidden rounded-2xl border border-line bg-bg/95 p-2 shadow-2xl backdrop-blur-xl md:hidden"
          >
            <ul className="flex flex-col">
              {navItems.map((item, i) => (
                <motion.li
                  key={item.id}
                  initial={{ opacity: 0, x: -8 }}
                  animate={{ opacity: 1, x: 0 }}
                  transition={{ delay: 0.04 * i }}
                >
                  <a
                    href={`#${item.id}`}
                    onClick={(e) => {
                      e.preventDefault()
                      go(item.id)
                    }}
                    className={cn(
                      'flex items-center justify-between rounded-xl px-4 py-3.5 text-base transition-colors hover:bg-surface-2',
                      active === item.id ? 'text-fg' : 'text-muted',
                    )}
                  >
                    <span className="flex items-center gap-3">
                      <span className="font-mono text-xs text-subtle">0{i + 1}</span>
                      {item.label}
                    </span>
                    <LuArrowUpRight className="size-4 text-subtle" />
                  </a>
                </motion.li>
              ))}
            </ul>
            <div className="mt-2 flex items-center justify-between gap-2 border-t border-line px-2 pt-3 pb-1">
              <SocialLinks />
              {links.resume && (
                <a href={links.resume} download className={cn(button.small, 'bg-fg text-bg')}>
                  Resume <LuDownload className="size-3.5" />
                </a>
              )}
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </header>
  )
}
