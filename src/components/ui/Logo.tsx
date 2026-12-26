import { profile } from '../../data/site'
import { cn } from '../../lib/utils'

export function Logo({ className }: { className?: string }) {
  return (
    <span
      aria-hidden="true"
      className={cn(
        'relative grid size-9 shrink-0 place-items-center rounded-xl bg-fg font-mono text-[13px] font-semibold tracking-tight text-bg',
        className,
      )}
    >
      {profile.initials}
      <span className="absolute -top-0.5 -right-0.5 size-2.5 rounded-full border-2 border-bg bg-accent" />
    </span>
  )
}
