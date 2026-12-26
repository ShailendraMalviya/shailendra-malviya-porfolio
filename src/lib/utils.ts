export function cn(...classes: Array<string | false | null | undefined>): string {
  return classes.filter(Boolean).join(' ')
}

/** Resolves a `/public` path against Vite's base URL, so sub-path deploys keep working. */
export function assetUrl(path: string): string {
  return `${import.meta.env.BASE_URL}${path.replace(/^\/+/, '')}`
}

const MONTHS = ['Jan', 'Feb', 'Mar', 'Apr', 'May', 'Jun', 'Jul', 'Aug', 'Sep', 'Oct', 'Nov', 'Dec']

function parseMonth(ym: string): [year: number, month: number] {
  const [y, m] = ym.split('-').map(Number)
  return [y, m]
}

/** 'YYYY-MM' → 'Apr 2025' */
export function formatMonth(ym: string): string {
  const [y, m] = parseMonth(ym)
  return `${MONTHS[m - 1]} ${y}`
}

/** Inclusive month span formatted like LinkedIn, e.g. “1 yr 9 mos”. */
export function formatDuration(start: string, end: string | null, now = new Date()): string {
  const [sy, sm] = parseMonth(start)
  const [ey, em] = end ? parseMonth(end) : [now.getFullYear(), now.getMonth() + 1]
  const total = Math.max(1, (ey - sy) * 12 + (em - sm) + 1)
  const years = Math.floor(total / 12)
  const months = total % 12
  const parts: string[] = []
  if (years) parts.push(`${years} yr${years > 1 ? 's' : ''}`)
  if (months) parts.push(`${months} mo${months > 1 ? 's' : ''}`)
  return parts.join(' ')
}

export function prefersReducedMotion(): boolean {
  return window.matchMedia('(prefers-reduced-motion: reduce)').matches
}

export function scrollToSection(id: string) {
  const el = document.getElementById(id)
  if (!el) return
  if (id === 'home') {
    window.scrollTo({ top: 0, behavior: prefersReducedMotion() ? 'auto' : 'smooth' })
  } else {
    el.scrollIntoView({ behavior: prefersReducedMotion() ? 'auto' : 'smooth', block: 'start' })
  }
  history.replaceState(null, '', id === 'home' ? window.location.pathname : `#${id}`)
}

export async function copyText(text: string): Promise<boolean> {
  try {
    await navigator.clipboard.writeText(text)
    return true
  } catch {
    const ta = document.createElement('textarea')
    ta.value = text
    ta.setAttribute('readonly', '')
    ta.style.position = 'fixed'
    ta.style.opacity = '0'
    document.body.appendChild(ta)
    ta.select()
    const ok = document.execCommand('copy')
    ta.remove()
    return ok
  }
}

export function isMac(): boolean {
  return typeof navigator !== 'undefined' && /Mac|iPhone|iPad|iPod/.test(navigator.userAgent)
}

/** Splits `**bold**` markers into alternating plain / emphasised segments. */
export function splitEmphasis(text: string): Array<{ text: string; strong: boolean }> {
  return text
    .split('**')
    .map((part, i) => ({ text: part, strong: i % 2 === 1 }))
    .filter((p) => p.text.length > 0)
}
