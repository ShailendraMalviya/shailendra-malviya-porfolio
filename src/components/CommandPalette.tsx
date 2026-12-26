import { AnimatePresence, motion } from 'motion/react'
import { useEffect, useMemo, useRef, useState, type KeyboardEvent } from 'react'
import type { IconType } from 'react-icons'
import {
  LuBriefcase,
  LuCopy,
  LuCornerDownLeft,
  LuDownload,
  LuFolderGit2,
  LuHouse,
  LuLayers,
  LuMail,
  LuSearch,
  LuSunMoon,
  LuUser,
} from 'react-icons/lu'
import { useApp } from '../context/app-context'
import { links } from '../data/portfolio'
import { useDialog, useLockBody } from '../hooks/dom'
import { getSocialLinks } from '../lib/links'
import { cn, copyText, scrollToSection } from '../lib/utils'

type Command = {
  id: string
  label: string
  group: 'Navigate' | 'Actions' | 'Links'
  icon: IconType
  keywords?: string
  run: () => void
}

export function CommandPalette({ open, onClose }: { open: boolean; onClose: () => void }) {
  return <AnimatePresence>{open && <PaletteDialog onClose={onClose} />}</AnimatePresence>
}

function PaletteDialog({ onClose }: { onClose: () => void }) {
  const { theme, toggleTheme, notify } = useApp()
  const panelRef = useRef<HTMLDivElement>(null)
  const [query, setQuery] = useState('')
  const [activeIndex, setActiveIndex] = useState(0)
  useLockBody(true)
  useDialog(panelRef, true, onClose)

  const commands = useMemo<Command[]>(() => {
    const goTo = (id: string) => () => {
      onClose()
      requestAnimationFrame(() => scrollToSection(id))
    }
    const list: Command[] = [
      { id: 'home', label: 'Home', group: 'Navigate', icon: LuHouse, keywords: 'top hero intro', run: goTo('home') },
      { id: 'about', label: 'About', group: 'Navigate', icon: LuUser, keywords: 'summary bio education', run: goTo('about') },
      { id: 'skills', label: 'Skills', group: 'Navigate', icon: LuLayers, keywords: 'stack tech tools', run: goTo('skills') },
      { id: 'experience', label: 'Experience', group: 'Navigate', icon: LuBriefcase, keywords: 'work jobs hrone timeline', run: goTo('experience') },
      { id: 'projects', label: 'Projects', group: 'Navigate', icon: LuFolderGit2, keywords: 'work portfolio ai chrome extension ats', run: goTo('projects') },
      { id: 'contact', label: 'Contact', group: 'Navigate', icon: LuMail, keywords: 'email hire reach', run: goTo('contact') },
      {
        id: 'theme',
        label: `Switch to ${theme === 'dark' ? 'light' : 'dark'} theme`,
        group: 'Actions',
        icon: LuSunMoon,
        keywords: 'dark light mode appearance',
        run: () => {
          onClose()
          toggleTheme()
        },
      },
    ]
    if (links.email) {
      list.push({
        id: 'copy-email',
        label: 'Copy email address',
        group: 'Actions',
        icon: LuCopy,
        keywords: 'mail contact clipboard',
        run: async () => {
          onClose()
          notify((await copyText(links.email)) ? 'Email copied to clipboard' : 'Could not copy email')
        },
      })
    }
    if (links.resume) {
      list.push({
        id: 'resume',
        label: 'Download resume',
        group: 'Actions',
        icon: LuDownload,
        keywords: 'cv pdf',
        run: () => {
          onClose()
          const a = document.createElement('a')
          a.href = links.resume
          a.download = ''
          a.click()
        },
      })
    }
    for (const social of getSocialLinks()) {
      list.push({
        id: `link-${social.id}`,
        label: social.id === 'email' ? 'Send an email' : `Open ${social.label}`,
        group: 'Links',
        icon: social.icon,
        keywords: 'social profile',
        run: () => {
          onClose()
          if (social.external) window.open(social.href, '_blank', 'noopener,noreferrer')
          else window.location.href = social.href
        },
      })
    }
    return list
  }, [onClose, theme, toggleTheme, notify])

  const filtered = useMemo(() => {
    const q = query.trim().toLowerCase()
    if (!q) return commands
    return commands.filter((c) => `${c.label} ${c.group} ${c.keywords ?? ''}`.toLowerCase().includes(q))
  }, [commands, query])

  const safeIndex = Math.min(activeIndex, Math.max(filtered.length - 1, 0))
  const activeCommand = filtered[safeIndex]

  useEffect(() => {
    if (activeCommand) document.getElementById(`cmd-${activeCommand.id}`)?.scrollIntoView({ block: 'nearest' })
  }, [activeCommand])

  const onKeyDown = (e: KeyboardEvent<HTMLInputElement>) => {
    if (e.key === 'ArrowDown') {
      e.preventDefault()
      setActiveIndex((safeIndex + 1) % Math.max(filtered.length, 1))
    } else if (e.key === 'ArrowUp') {
      e.preventDefault()
      setActiveIndex((safeIndex - 1 + filtered.length) % Math.max(filtered.length, 1))
    } else if (e.key === 'Enter') {
      e.preventDefault()
      activeCommand?.run()
    }
  }

  let lastGroup = ''

  return (
    <motion.div
      className="fixed inset-0 z-[85] flex items-start justify-center px-4 pt-[12vh]"
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      exit={{ opacity: 0 }}
      transition={{ duration: 0.15 }}
    >
      <div className="absolute inset-0 bg-black/50 backdrop-blur-sm" onClick={onClose} aria-hidden="true" />
      <motion.div
        ref={panelRef}
        role="dialog"
        aria-modal="true"
        aria-label="Command menu"
        initial={{ opacity: 0, scale: 0.96, y: -8 }}
        animate={{ opacity: 1, scale: 1, y: 0 }}
        exit={{ opacity: 0, scale: 0.97, y: -4 }}
        transition={{ type: 'spring', stiffness: 420, damping: 32 }}
        className="relative w-full max-w-xl overflow-hidden rounded-2xl border border-line bg-surface/95 shadow-[0_40px_100px_-20px_rgb(0_0_0/0.5)] backdrop-blur-xl"
      >
        <div className="flex items-center gap-3 border-b border-line px-4">
          <LuSearch className="size-4.5 shrink-0 text-subtle" aria-hidden="true" />
          <input
            autoFocus
            value={query}
            onChange={(e) => {
              setQuery(e.target.value)
              setActiveIndex(0)
            }}
            onKeyDown={onKeyDown}
            placeholder="Search sections and actions…"
            aria-label="Search commands"
            role="combobox"
            aria-expanded="true"
            aria-controls="command-list"
            aria-activedescendant={activeCommand ? `cmd-${activeCommand.id}` : undefined}
            className="h-14 w-full bg-transparent text-[15px] outline-none placeholder:text-subtle focus-visible:outline-none"
          />
          <kbd className="rounded-md border border-line bg-surface-2 px-1.5 py-0.5 text-[10.5px] text-subtle">Esc</kbd>
        </div>

        <ul id="command-list" role="listbox" aria-label="Commands" className="max-h-[min(22rem,55vh)] overflow-y-auto p-2">
          {filtered.length === 0 && (
            <li className="px-3 py-10 text-center text-sm text-muted" role="presentation">
              No results for “{query}”
            </li>
          )}
          {filtered.map((command, i) => {
            const showGroup = command.group !== lastGroup
            lastGroup = command.group
            const isActive = i === safeIndex
            const Icon = command.icon
            return (
              <li key={command.id} role="presentation">
                {showGroup && (
                  <p className="px-3 pt-3 pb-1.5 font-mono text-[10.5px] tracking-[0.16em] text-subtle uppercase">
                    {command.group}
                  </p>
                )}
                <div
                  id={`cmd-${command.id}`}
                  role="option"
                  aria-selected={isActive}
                  onMouseMove={() => setActiveIndex(i)}
                  onClick={() => command.run()}
                  className={cn(
                    'flex cursor-pointer items-center gap-3 rounded-xl px-3 py-2.5 text-sm transition-colors',
                    isActive ? 'bg-surface-2 text-fg' : 'text-muted',
                  )}
                >
                  <span
                    className={cn(
                      'grid size-8 place-items-center rounded-lg border border-line bg-surface',
                      isActive && 'text-accent',
                    )}
                  >
                    <Icon className="size-4" aria-hidden="true" />
                  </span>
                  <span className="flex-1">{command.label}</span>
                  {isActive && <LuCornerDownLeft className="size-3.5 text-subtle" aria-hidden="true" />}
                </div>
              </li>
            )
          })}
        </ul>

        <div className="flex items-center gap-4 border-t border-line bg-surface-2/50 px-4 py-2.5 font-mono text-[10.5px] text-subtle">
          <span>↑↓ navigate</span>
          <span>↵ select</span>
          <span>esc close</span>
        </div>
      </motion.div>
    </motion.div>
  )
}
