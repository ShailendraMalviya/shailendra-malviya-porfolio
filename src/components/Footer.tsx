import { LuArrowUp } from 'react-icons/lu'
import { useApp } from '../context/app-context'
import { profile } from '../data/portfolio'
import { isMac, scrollToSection } from '../lib/utils'
import { Logo } from './ui/Logo'
import { SocialLinks } from './ui/SocialLinks'
import { button } from './ui/styles'

const YEAR = new Date().getFullYear()

export function Footer() {
  const { openPalette } = useApp()

  return (
    <footer className="relative overflow-hidden border-t border-line">
      <div className="mx-auto max-w-6xl px-5 pt-14 pb-10 sm:px-8">
        <div className="flex flex-col gap-8 sm:flex-row sm:items-center sm:justify-between">
          <div className="flex items-center gap-3">
            <Logo />
            <div className="leading-tight">
              <p className="font-semibold tracking-tight">{profile.name}</p>
              <p className="text-sm text-muted">
                {profile.title} · {profile.shortLocation}
              </p>
            </div>
          </div>
          <div className="flex items-center gap-2">
            <SocialLinks />
            <button
              type="button"
              onClick={() => scrollToSection('home')}
              aria-label="Back to top"
              title="Back to top"
              className={`${button.icon} size-10`}
            >
              <LuArrowUp className="size-[18px]" />
            </button>
          </div>
        </div>

        <div className="mt-10 flex flex-col gap-3 border-t border-line pt-6 text-[13px] text-subtle sm:flex-row sm:items-center sm:justify-between">
          <p>
            © {YEAR} {profile.name}. Designed &amp; built with React, TypeScript &amp; Tailwind CSS.
          </p>
          <button type="button" onClick={openPalette} className="w-fit text-left transition-colors hover:text-fg">
            Press{' '}
            <kbd className="rounded-md border border-line bg-surface-2 px-1.5 py-0.5 text-[11px]">
              {isMac() ? '⌘' : 'Ctrl'} K
            </kbd>{' '}
            to navigate quickly
          </button>
        </div>
      </div>

      <p
        aria-hidden="true"
        className="pointer-events-none -mb-[0.22em] text-center text-[19vw] leading-none font-semibold tracking-[-0.06em] text-transparent select-none fade-b [-webkit-text-stroke:1px_var(--line-strong)]"
      >
        {profile.firstName}
      </p>
    </footer>
  )
}
