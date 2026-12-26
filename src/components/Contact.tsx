import { LuArrowUpRight, LuClock, LuCopy, LuDownload, LuMail, LuMapPin } from 'react-icons/lu'
import { useApp } from '../context/app-context'
import { links, profile } from '../data/portfolio'
import { useClock } from '../hooks/dom'
import { getSocialLinks } from '../lib/links'
import { copyText } from '../lib/utils'
import { Reveal } from './ui/Reveal'
import { Em, Section } from './ui/Section'
import { SpotlightCard } from './ui/SpotlightCard'
import { button } from './ui/styles'

export function Contact() {
  const { notify } = useApp()
  const time = useClock(profile.timeZone)
  const socials = getSocialLinks().filter((l) => l.id === 'linkedin' || l.id === 'github')

  return (
    <Section
      id="contact"
      index="05"
      eyebrow="Contact"
      title={
        <>
          Let’s build something <Em>great</Em> together.
        </>
      }
      description="I’m open to Full Stack, Frontend and React.js Developer roles. If you’re hiring, or just want to talk React, Next.js or AI, I’d love to hear from you."
    >
      <div className="grid grid-cols-1 gap-4 lg:grid-cols-5">
        <Reveal className="lg:col-span-3">
          <SpotlightCard className="h-full overflow-hidden" innerClassName="flex flex-col p-7 sm:p-10">
            <div
              aria-hidden="true"
              className="pointer-events-none absolute -right-20 -bottom-32 size-80 rounded-full bg-accent/15 blur-3xl"
            />
            {links.email ? (
              <>
                <p className="font-mono text-xs tracking-[0.16em] text-subtle uppercase">Drop me a line</p>
                {/* Sized from the card width (the address is about 16em wide) so it stays on one line. */}
                <div className="@container mt-4">
                  <a
                    href={`mailto:${links.email}`}
                    className="group inline-flex max-w-full items-center gap-3 text-[clamp(0.875rem,calc((100cqw-2.5rem)/16),2rem)] font-semibold tracking-tight break-all"
                  >
                    <span className="bg-linear-to-r from-accent to-accent bg-[length:0%_2px] bg-bottom-left bg-no-repeat pb-1 transition-[background-size] duration-500 group-hover:bg-[length:100%_2px]">
                      {links.email}
                    </span>
                    <LuArrowUpRight className="size-6 shrink-0 text-accent transition-transform group-hover:translate-x-1 group-hover:-translate-y-1" />
                  </a>
                </div>
                <div className="mt-10 flex flex-wrap gap-3 lg:mt-auto lg:pt-12">
                  <a href={`mailto:${links.email}`} className={button.primary}>
                    <LuMail className="size-4" /> Send an email
                  </a>
                  <button
                    type="button"
                    className={button.secondary}
                    onClick={async () => notify((await copyText(links.email)) ? 'Email copied to clipboard' : 'Could not copy email')}
                  >
                    <LuCopy className="size-4" /> Copy address
                  </button>
                </div>
              </>
            ) : links.linkedin ? (
              <>
                <p className="font-mono text-xs tracking-[0.16em] text-subtle uppercase">Best way to reach me</p>
                <a
                  href={links.linkedin}
                  target="_blank"
                  rel="noreferrer noopener"
                  className="group mt-4 inline-flex items-center gap-3 text-[clamp(1.6rem,4vw,2.5rem)] font-semibold tracking-tight"
                >
                  Message me on LinkedIn
                  <LuArrowUpRight className="size-7 text-accent transition-transform group-hover:translate-x-1 group-hover:-translate-y-1" />
                </a>
              </>
            ) : (
              import.meta.env.DEV && (
                <p className="rounded-xl border border-dashed border-line-strong p-5 font-mono text-sm text-muted">
                  Dev note (hidden in production): add your email or LinkedIn in <code>src/data/site.ts</code> to fill
                  this card.
                </p>
              )
            )}
          </SpotlightCard>
        </Reveal>

        <div className="grid grid-cols-1 gap-4 lg:col-span-2">
          <Reveal delay={0.08}>
            <SpotlightCard className="h-full p-6 sm:p-7">
              <div className="flex items-start justify-between gap-4">
                <div>
                  <p className="flex items-center gap-2 font-mono text-xs tracking-[0.16em] text-subtle uppercase">
                    <LuMapPin className="size-3.5" aria-hidden="true" /> Based in
                  </p>
                  <p className="mt-3 text-lg font-semibold tracking-tight">{profile.city}</p>
                  <p className="text-sm text-muted">Uttar Pradesh, India</p>
                </div>
                <div className="text-right">
                  <p className="flex items-center justify-end gap-2 font-mono text-xs tracking-[0.16em] text-subtle uppercase">
                    <LuClock className="size-3.5" aria-hidden="true" /> Local time
                  </p>
                  <p className="mt-3 text-lg font-semibold tracking-tight tabular-nums">{time}</p>
                  <p className="text-sm text-muted">{profile.timeZoneLabel}</p>
                </div>
              </div>
            </SpotlightCard>
          </Reveal>

          {(socials.length > 0 || links.resume) && (
            <Reveal delay={0.14}>
              <SpotlightCard className="h-full p-2">
                <ul className="divide-y divide-line">
                  {socials.map(({ id, label, href, icon: Icon }) => (
                    <li key={id}>
                      <a
                        href={href}
                        target="_blank"
                        rel="noreferrer noopener"
                        className="group/row flex items-center gap-4 rounded-xl px-4 py-4 transition-colors hover:bg-surface-2"
                      >
                        <Icon className="size-5 text-muted" aria-hidden="true" />
                        <span className="flex-1 font-medium">{label}</span>
                        <LuArrowUpRight className="size-4 text-subtle transition-transform group-hover/row:translate-x-0.5 group-hover/row:-translate-y-0.5" />
                      </a>
                    </li>
                  ))}
                  {links.resume && (
                    <li>
                      <a
                        href={links.resume}
                        download
                        className="group/row flex items-center gap-4 rounded-xl px-4 py-4 transition-colors hover:bg-surface-2"
                      >
                        <LuDownload className="size-5 text-muted" aria-hidden="true" />
                        <span className="flex-1 font-medium">Download resume</span>
                        <span className="font-mono text-[11px] text-subtle">PDF</span>
                      </a>
                    </li>
                  )}
                </ul>
              </SpotlightCard>
            </Reveal>
          )}
        </div>
      </div>
    </Section>
  )
}
