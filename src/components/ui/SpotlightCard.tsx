import { useRef, type PointerEvent, type ReactNode } from 'react'
import { cn } from '../../lib/utils'

type SpotlightCardProps = {
  children: ReactNode
  className?: string
  innerClassName?: string
}

/** A card whose border and surface light up around the cursor. */
export function SpotlightCard({ children, className, innerClassName }: SpotlightCardProps) {
  const ref = useRef<HTMLDivElement>(null)

  const onPointerMove = (e: PointerEvent<HTMLDivElement>) => {
    const el = ref.current
    if (!el || e.pointerType !== 'mouse') return
    const rect = el.getBoundingClientRect()
    el.style.setProperty('--mx', `${e.clientX - rect.left}px`)
    el.style.setProperty('--my', `${e.clientY - rect.top}px`)
  }

  return (
    <div
      ref={ref}
      onPointerMove={onPointerMove}
      className={cn(
        'group/spot relative rounded-2xl border border-line bg-surface/80 transition-colors duration-300 hover:border-line-strong',
        className,
      )}
    >
      <div
        aria-hidden="true"
        className="spotlight-fill pointer-events-none absolute inset-0 rounded-[inherit] opacity-0 transition-opacity duration-500 group-hover/spot:opacity-100"
      />
      <div
        aria-hidden="true"
        className="spotlight-border pointer-events-none absolute -inset-px rounded-[inherit] opacity-0 transition-opacity duration-500 group-hover/spot:opacity-100"
      />
      <div className={cn('relative h-full', innerClassName)}>{children}</div>
    </div>
  )
}
