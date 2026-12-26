import type { ReactNode } from 'react'
import { cn, splitEmphasis } from '../../lib/utils'
import { Reveal } from './Reveal'

type SectionProps = {
  id: string
  index: string
  eyebrow: string
  title: ReactNode
  description?: ReactNode
  children: ReactNode
  className?: string
}

export function Section({ id, index, eyebrow, title, description, children, className }: SectionProps) {
  return (
    <section id={id} aria-labelledby={`${id}-title`} className={cn('relative py-20 sm:py-28', className)}>
      <div className="mx-auto max-w-6xl px-5 sm:px-8">
        <Reveal>
          <p className="flex items-center gap-3 font-mono text-xs tracking-[0.18em] text-accent uppercase">
            <span>{index}</span>
            <span className="h-px w-8 bg-line-strong" aria-hidden="true" />
            <span className="text-muted">{eyebrow}</span>
          </p>
          <h2
            id={`${id}-title`}
            className="mt-5 max-w-3xl text-[2.25rem] leading-[1.08] font-semibold tracking-tight text-balance sm:text-5xl"
          >
            {title}
          </h2>
          {description && <p className="mt-5 max-w-2xl text-lg text-pretty text-muted">{description}</p>}
        </Reveal>
        <div className="mt-14 sm:mt-16">{children}</div>
      </div>
    </section>
  )
}

/** Elegant serif-italic accent used inside headings. */
export function Em({ children }: { children: ReactNode }) {
  return <em className="text-gradient pr-[0.06em] font-serif font-normal tracking-normal italic">{children}</em>
}

/** Renders text containing `**bold**` markers. */
export function RichText({ text, strongClassName = 'font-medium text-fg' }: { text: string; strongClassName?: string }) {
  return (
    <>
      {splitEmphasis(text).map((part, i) =>
        part.strong ? (
          <strong key={i} className={strongClassName}>
            {part.text}
          </strong>
        ) : (
          <span key={i}>{part.text}</span>
        ),
      )}
    </>
  )
}
