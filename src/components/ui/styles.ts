/** Shared class recipes so buttons and chips look identical everywhere. */

const base =
  'inline-flex items-center justify-center gap-2 whitespace-nowrap rounded-xl text-sm font-medium transition-all duration-200 active:scale-[0.98] disabled:pointer-events-none disabled:opacity-50'

export const button = {
  primary: `${base} h-11 px-5 bg-accent text-accent-fg shadow-[0_8px_30px_-8px] shadow-accent/50 hover:brightness-110 hover:shadow-accent/70`,
  solid: `${base} h-11 px-5 bg-fg text-bg hover:opacity-90`,
  secondary: `${base} h-11 px-5 border border-line bg-surface/70 text-fg backdrop-blur hover:border-line-strong hover:bg-surface-2`,
  ghost: `${base} h-11 px-4 text-muted hover:text-fg hover:bg-surface-2`,
  small: `${base} h-9 px-3.5 text-[13px]`,
  icon: 'inline-grid size-9 shrink-0 place-items-center rounded-xl border border-line bg-surface/70 text-muted backdrop-blur transition-colors hover:border-line-strong hover:text-fg',
}

export const chip =
  'inline-flex items-center gap-1.5 rounded-lg border border-line bg-surface-2/70 px-2.5 py-1 font-mono text-[11.5px] leading-none text-muted'
