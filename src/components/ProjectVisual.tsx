import { useLayoutEffect, useRef, useState, type ReactNode } from 'react'
import type { IconType } from 'react-icons'
import {
  LuBot,
  LuChartColumn,
  LuChevronDown,
  LuCircleCheck,
  LuFileText,
  LuHeart,
  LuLock,
  LuPlus,
  LuPuzzle,
  LuSearch,
  LuSendHorizontal,
  LuSlidersHorizontal,
  LuZap,
} from 'react-icons/lu'
import { SiFastapi, SiLanggraph, SiNextdotjs } from 'react-icons/si'
import { TbBrandAzure } from 'react-icons/tb'
import type { ProjectVisualKind } from '../data/portfolio'
import { cn } from '../lib/utils'

/* Every mockup is drawn on a fixed 520×325 canvas and scaled to fit, so it
   looks identical on a phone and on a 4K monitor. Content is skeletal on
   purpose: these illustrate the shape of each product, not real screenshots. */
const W = 520
const H = 325

const TINTS: Record<ProjectVisualKind, string> = {
  assistant: 'var(--accent)',
  extension: '#38bdf8',
  ats: '#f59e0b',
  marketplace: '#f472b6',
  agents: 'var(--accent-2)',
}

export function ProjectVisual({ kind, className }: { kind: ProjectVisualKind; className?: string }) {
  return (
    <div
      aria-hidden="true"
      className={cn(
        'relative aspect-[16/10] w-full overflow-hidden rounded-xl border border-line bg-surface-2/80',
        className,
      )}
    >
      <div className="absolute inset-0 bg-dots fade-center" />
      <div
        className="absolute -top-1/3 left-1/2 h-3/4 w-3/4 -translate-x-1/2 rounded-full opacity-20 blur-3xl transition-opacity duration-500 group-hover/spot:opacity-35"
        style={{ background: TINTS[kind] }}
      />
      <ScaledCanvas>
        {kind === 'assistant' && <AssistantMock />}
        {kind === 'extension' && <ExtensionMock />}
        {kind === 'ats' && <AtsMock />}
        {kind === 'marketplace' && <MarketplaceMock />}
        {kind === 'agents' && <AgentsMock />}
      </ScaledCanvas>
    </div>
  )
}

function ScaledCanvas({ children }: { children: ReactNode }) {
  const ref = useRef<HTMLDivElement>(null)
  const [scale, setScale] = useState(1)

  useLayoutEffect(() => {
    const el = ref.current
    if (!el) return
    const update = () => setScale(el.clientWidth / W)
    update()
    const observer = new ResizeObserver(update)
    observer.observe(el)
    return () => observer.disconnect()
  }, [])

  return (
    <div ref={ref} className="absolute inset-0">
      <div className="absolute top-0 left-0 origin-top-left" style={{ width: W, height: H, transform: `scale(${scale})` }}>
        {children}
      </div>
    </div>
  )
}

/* ───────────────────────────── primitives ───────────────────────────── */

function Bar({ w, className }: { w: number | string; className?: string }) {
  // Only apply the default tint when the caller hasn't supplied its own background.
  const tint = className?.includes('bg-') ? '' : 'bg-fg/10'
  return <div className={cn('h-[7px] rounded-full', tint, className)} style={{ width: w }} />
}

function Panel({ children, className }: { children: ReactNode; className?: string }) {
  return (
    <div className={cn('rounded-xl border border-line bg-surface shadow-[0_12px_32px_-16px_var(--shadow)]', className)}>
      {children}
    </div>
  )
}

/* ──────────────────────────── 1. AI assistant ─────────────────────────── */

const AGENTS: Array<[string, IconType]> = [
  ['Action Agent', LuZap],
  ['Analytics Agent', LuChartColumn],
  ['Policy Agent', LuFileText],
]

function AssistantMock() {
  return (
    <div className="absolute inset-5 flex gap-3">
      <Panel className="flex w-[150px] flex-col gap-1.5 p-3">
        <div className="mb-2 flex items-center gap-2">
          <span className="grid size-6 place-items-center rounded-md bg-accent text-accent-fg">
            <LuBot className="size-3.5" />
          </span>
          <span className="text-[11px] font-semibold">HR Assistant</span>
        </div>
        {AGENTS.map(([name, Icon], i) => (
          <div
            key={name}
            className={cn(
              'flex items-center gap-2 rounded-lg px-2 py-1.5 text-[10px]',
              i === 1 ? 'border border-line bg-surface-2 text-fg' : 'text-muted',
            )}
          >
            <Icon className={cn('size-3', i === 1 && 'text-accent')} />
            {name}
          </div>
        ))}
        <div className="mt-auto space-y-1.5 border-t border-line pt-2.5">
          <Bar w="80%" />
          <Bar w="55%" />
        </div>
      </Panel>

      <Panel className="flex flex-1 flex-col gap-2.5 p-3.5">
        <div className="ml-auto w-[58%] space-y-1.5 rounded-2xl rounded-br-sm bg-fg px-3 py-2.5">
          <Bar w="90%" className="bg-bg/40" />
          <Bar w="60%" className="bg-bg/40" />
        </div>

        <div className="w-[82%] rounded-2xl rounded-bl-sm border border-line bg-surface-2 p-2.5">
          <div className="mb-2 flex items-center gap-1.5 text-[9px] font-medium text-accent">
            <span className="size-1.5 rounded-full bg-accent" /> Analytics Agent
          </div>
          <div className="flex h-[52px] items-end gap-1.5 border-b border-line pb-1">
            {[38, 56, 44, 72, 60, 88, 70].map((h, i) => (
              <div
                key={i}
                className={cn('flex-1 rounded-t-[3px] transition-all duration-500', i === 5 ? 'bg-accent' : 'bg-fg/15')}
                style={{ height: `${h}%` }}
              />
            ))}
          </div>
          <div className="mt-2 space-y-1.5">
            <Bar w="85%" />
          </div>
        </div>

        <div className="flex w-fit items-center gap-1 rounded-full border border-line bg-surface-2 px-2.5 py-2">
          {[0, 1, 2].map((i) => (
            <span
              key={i}
              className="size-1.5 animate-typing rounded-full bg-muted"
              style={{ animationDelay: `${i * 0.15}s` }}
            />
          ))}
        </div>

        <div className="mt-auto flex items-center gap-2 rounded-xl border border-line bg-surface-2 py-1.5 pr-1.5 pl-3">
          <span className="flex-1 text-[10px] text-subtle">Ask in plain language…</span>
          <span className="grid size-6 place-items-center rounded-lg bg-accent text-accent-fg">
            <LuSendHorizontal className="size-3" />
          </span>
        </div>
      </Panel>
    </div>
  )
}

/* ─────────────────────────── 2. Chrome extension ───────────────────────── */

function ExtensionMock() {
  return (
    <div className="absolute inset-5">
      <Panel className="absolute inset-0 overflow-hidden">
        {/* browser chrome */}
        <div className="flex h-8 items-center gap-2 border-b border-line bg-surface-2 px-3">
          <div className="flex gap-1">
            <span className="size-2 rounded-full bg-fg/15" />
            <span className="size-2 rounded-full bg-fg/15" />
            <span className="size-2 rounded-full bg-fg/15" />
          </div>
          <div className="ml-2 flex h-5 flex-1 items-center gap-1.5 rounded-md bg-surface px-2 text-[9px] text-subtle">
            <LuLock className="size-2.5" /> linkedin.com/in/…
          </div>
          <LuPuzzle className="size-3 text-subtle" />
          <span className="grid size-5 place-items-center rounded-md bg-[#38bdf8] text-[7px] font-bold text-white ring-2 ring-[#38bdf8]/30">
            HR
          </span>
        </div>
        {/* profile page */}
        <div className="w-[56%] p-3">
          <div className="h-12 rounded-lg bg-linear-to-r from-[#38bdf8]/25 to-accent-2/20" />
          <div className="-mt-5 ml-3 size-11 rounded-full border-4 border-surface bg-fg/15" />
          <div className="mt-2 space-y-1.5 px-1">
            <Bar w="55%" className="h-[9px] bg-fg/20" />
            <Bar w="80%" />
            <Bar w="40%" />
          </div>
          <div className="mt-4 space-y-2.5 px-1">
            {[0, 1].map((i) => (
              <div key={i} className="flex items-center gap-2">
                <div className="size-6 rounded-md bg-fg/10" />
                <div className="flex-1 space-y-1">
                  <Bar w="60%" />
                  <Bar w="35%" />
                </div>
              </div>
            ))}
          </div>
        </div>
      </Panel>

      {/* extension popup */}
      <Panel className="absolute top-10 right-3 w-[205px] p-3 shadow-[0_20px_50px_-12px_var(--shadow)] transition-transform duration-500 group-hover/spot:-translate-y-1">
        <div className="flex items-center gap-2 border-b border-line pb-2">
          <span className="grid size-5 place-items-center rounded-md bg-[#38bdf8] text-[7px] font-bold text-white">HR</span>
          <span className="text-[10px] font-semibold">HROne Recruit</span>
        </div>
        <div className="mt-2.5 flex items-center gap-2">
          <div className="size-8 rounded-full bg-fg/15" />
          <div className="flex-1 space-y-1">
            <Bar w="70%" className="bg-fg/20" />
            <Bar w="50%" />
          </div>
        </div>
        <div className="mt-2 flex items-center gap-1 text-[8.5px] font-medium text-accent">
          <LuCircleCheck className="size-3" /> Profile captured
        </div>
        <div className="mt-2.5 space-y-1.5">
          <div className="flex h-6 items-center justify-center rounded-md bg-[#38bdf8] text-[9px] font-medium text-white">
            Assign to job opening
          </div>
          <div className="flex h-6 items-center justify-center rounded-md border border-line text-[9px] font-medium">
            Save to Talent Pool
          </div>
        </div>
      </Panel>
    </div>
  )
}

/* ────────────────────────────────── 3. ATS ──────────────────────────────── */

const FAMILIES = [
  ['#f59e0b', 'w-14'],
  ['#38bdf8', 'w-11'],
  ['#a78bfa', 'w-16'],
  ['#f59e0b', 'w-14'],
  ['#34d399', 'w-12'],
] as const

function AtsMock() {
  return (
    <Panel className="absolute inset-5 overflow-hidden">
      <div className="flex items-center justify-between border-b border-line px-4 py-3">
        <div>
          <p className="text-[12px] font-semibold">Job Roles</p>
          <Bar w={90} className="mt-1.5" />
        </div>
        <span className="flex h-6 items-center gap-1 rounded-md bg-[#f59e0b] px-2 text-[9px] font-medium text-black/80">
          <LuPlus className="size-3" /> New role
        </span>
      </div>
      <div className="flex items-center gap-2 px-4 py-2.5">
        <div className="flex h-6 flex-1 items-center gap-1.5 rounded-md border border-line bg-surface-2 px-2 text-[9px] text-subtle">
          <LuSearch className="size-3" /> Search job roles…
        </div>
        <span className="flex h-6 items-center gap-1 rounded-md border border-line px-2 text-[9px] text-muted">
          Job Family <LuChevronDown className="size-3" />
        </span>
        <span className="grid size-6 place-items-center rounded-md border border-line text-muted">
          <LuSlidersHorizontal className="size-3" />
        </span>
      </div>
      <div className="mx-4 grid grid-cols-[1.6fr_1fr_0.6fr] border-y border-line bg-surface-2 px-2 py-1.5 font-mono text-[8px] tracking-wider text-subtle uppercase">
        <span>Role</span>
        <span>Job family</span>
        <span className="text-right">Updated</span>
      </div>
      <div className="mx-4">
        {FAMILIES.map(([color, width], i) => (
          <div
            key={i}
            className={cn(
              'grid grid-cols-[1.6fr_1fr_0.6fr] items-center border-b border-line px-2 py-[9px]',
              i === 1 && 'bg-[#f59e0b]/[0.06]',
            )}
          >
            <Bar w={`${70 - i * 7}%`} className="bg-fg/20" />
            <span
              className={cn('h-3.5 rounded-full', width)}
              style={{ background: `color-mix(in oklab, ${color} 30%, transparent)` }}
            />
            <Bar w="60%" className="ml-auto" />
          </div>
        ))}
      </div>
    </Panel>
  )
}

/* ─────────────────────────────── 4. Marketplace ──────────────────────────── */

const LISTING_HUES = [
  ['#f472b6', '#fb923c'],
  ['#818cf8', '#22d3ee'],
  ['#34d399', '#a3e635'],
  ['#fbbf24', '#f472b6'],
  ['#22d3ee', '#818cf8'],
  ['#fb7185', '#c084fc'],
] as const

function MarketplaceMock() {
  return (
    <Panel className="absolute inset-5 flex overflow-hidden">
      <div className="w-[118px] shrink-0 border-r border-line p-3">
        <p className="flex items-center gap-1.5 text-[10px] font-semibold">
          <LuSlidersHorizontal className="size-3" /> Filters
        </p>
        <div className="mt-3 space-y-2">
          {[true, false, true, false].map((checked, i) => (
            <div key={i} className="flex items-center gap-1.5">
              <span
                className={cn(
                  'grid size-2.5 place-items-center rounded-[3px] border',
                  checked ? 'border-[#f472b6] bg-[#f472b6]' : 'border-line-strong',
                )}
              />
              <Bar w={`${55 + ((i * 13) % 30)}%`} />
            </div>
          ))}
        </div>
        <div className="mt-5">
          <Bar w="50%" />
          <div className="relative mt-3 h-1 rounded-full bg-fg/10">
            <div className="absolute inset-y-0 right-[30%] left-[15%] rounded-full bg-[#f472b6]" />
            <span className="absolute top-1/2 left-[15%] size-2.5 -translate-1/2 rounded-full border-2 border-[#f472b6] bg-surface" />
            <span className="absolute top-1/2 left-[70%] size-2.5 -translate-1/2 rounded-full border-2 border-[#f472b6] bg-surface" />
          </div>
        </div>
      </div>

      <div className="flex-1 p-3">
        <div className="flex items-center justify-between">
          <Bar w={110} className="h-[9px] bg-fg/20" />
          <span className="flex h-6 items-center gap-1 rounded-md bg-fg px-2 text-[9px] font-medium text-bg">
            <LuPlus className="size-3" /> Create listing
          </span>
        </div>
        <div className="mt-3 grid grid-cols-3 gap-2.5">
          {LISTING_HUES.map(([a, b], i) => (
            <div key={i} className="overflow-hidden rounded-lg border border-line bg-surface-2">
              <div className="relative h-[52px]" style={{ background: `linear-gradient(135deg, ${a}55, ${b}40)` }}>
                <span className="absolute top-1.5 right-1.5 grid size-4 place-items-center rounded-full bg-surface/90">
                  <LuHeart
                    className={cn('size-2.5', i === 1 || i === 3 ? 'fill-[#f472b6] text-[#f472b6]' : 'text-muted')}
                  />
                </span>
              </div>
              <div className="space-y-1 p-1.5">
                <Bar w="80%" className="h-[6px]" />
                <Bar w="40%" className="h-[6px] bg-fg/20" />
              </div>
            </div>
          ))}
        </div>
      </div>
    </Panel>
  )
}

/* ────────────────────────────── 5. Agent system ─────────────────────────── */

type Node = { x: number; y: number; w?: number; label: string; sub: string; icon: IconType; color: string }

/** Node centres on the 520×325 canvas; nodes are NODE_W wide. */
const NODE_W = 130
const NODES: Node[] = [
  { x: 85, y: 200, label: 'Next.js', sub: 'Interface', icon: SiNextdotjs, color: 'var(--fg)' },
  { x: 237, y: 200, label: 'FastAPI', sub: 'API layer', icon: SiFastapi, color: '#009688' },
  { x: 389, y: 200, label: 'LangGraph', sub: 'Orchestration', icon: SiLanggraph, color: 'var(--accent-2)' },
  { x: 389, y: 78, w: 150, label: 'Azure OpenAI', sub: 'LLM', icon: TbBrandAzure, color: '#0089D6' },
]

function AgentsMock() {
  return (
    <div className="absolute inset-0">
      <div className="absolute top-5 left-5 flex items-center gap-2 font-mono text-[10px] text-muted">
        <span className="rounded-md border border-line bg-surface px-2 py-1">agent-system</span>
        <span className="flex items-center gap-1.5 rounded-md border border-accent-2/30 bg-accent-2/10 px-2 py-1 text-accent-2">
          <span className="size-1.5 animate-pulse rounded-full bg-accent-2" /> in progress
        </span>
      </div>

      <svg className="absolute inset-0" width={W} height={H} viewBox={`0 0 ${W} ${H}`} fill="none">
        <g stroke="var(--line-strong)" strokeWidth="1.5" strokeDasharray="4 4" className="animate-dash">
          <path d="M150 200 H172" />
          <path d="M302 200 H324" />
          <path d="M381 174 V104" />
          <path d="M397 104 V174" />
          <path d="M454 188 C 500 170, 500 230, 454 212" />
        </g>
        <g fill="var(--accent-2)">
          <circle cx="172" cy="200" r="2.5" />
          <circle cx="324" cy="200" r="2.5" />
          <circle cx="381" cy="104" r="2.5" />
          <circle cx="397" cy="174" r="2.5" />
        </g>
      </svg>

      {NODES.map(({ x, y, w = NODE_W, label, sub, icon: Icon, color }) => (
        <div
          key={label}
          className="absolute flex -translate-x-1/2 -translate-y-1/2 items-center gap-2 rounded-xl border border-line bg-surface px-2.5 py-2 shadow-[0_12px_30px_-14px_var(--shadow)]"
          style={{ left: x, top: y, width: w }}
        >
          <span className="grid size-7 shrink-0 place-items-center rounded-lg bg-surface-2" style={{ color }}>
            <Icon className="size-3.5" />
          </span>
          <span className="min-w-0 leading-tight">
            <span className="block truncate text-[10px] font-semibold">{label}</span>
            <span className="block truncate text-[8.5px] text-subtle">{sub}</span>
          </span>
        </div>
      ))}

      <div className="absolute right-5 bottom-5 left-5 flex items-center gap-3">
        <span className="font-mono text-[9px] text-subtle">building</span>
        <div className="relative h-1.5 flex-1 overflow-hidden rounded-full bg-fg/10">
          <div className="absolute inset-y-0 left-0 w-2/5 animate-shimmer rounded-full bg-linear-to-r from-transparent via-accent-2 to-transparent" />
        </div>
      </div>
    </div>
  )
}
