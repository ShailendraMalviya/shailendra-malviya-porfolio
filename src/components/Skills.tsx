import type { CSSProperties } from 'react'
import { LuArrowRight } from 'react-icons/lu'
import { skillGroups, type SkillGroup } from '../data/portfolio'
import { cn, scrollToSection } from '../lib/utils'
import { Reveal } from './ui/Reveal'
import { Em, Section } from './ui/Section'
import { SpotlightCard } from './ui/SpotlightCard'

/** Bento placement per group on large screens. */
const LAYOUT: Record<string, string> = {
  frontend: 'md:col-span-2',
  ai: 'md:col-span-2 lg:col-span-1 lg:row-span-2',
  backend: '',
  tools: '',
}

export function Skills() {
  const allSkills = skillGroups.flatMap((g) => g.skills)

  return (
    <Section
      id="skills"
      index="02"
      eyebrow="Skills"
      title={
        <>
          The stack I <Em>ship</Em> with.
        </>
      }
      description="Frontend is my core, backed by solid API and backend skills and hands-on experience building LLM-powered features."
    >
      <div className="grid grid-cols-1 gap-4 md:grid-cols-2 lg:grid-cols-3">
        {skillGroups.map((group, i) => (
          <Reveal key={group.id} delay={i * 0.06} className={LAYOUT[group.id]}>
            <SkillCard group={group} highlight={group.id === 'ai'} />
          </Reveal>
        ))}
      </div>

      {/* Marquee of every tool */}
      <div className="relative mt-12 overflow-hidden fade-x" aria-hidden="true">
        <div className="flex w-max animate-marquee gap-3 hover:[animation-play-state:paused]">
          {[...allSkills, ...allSkills].map((skill, i) => (
            <span
              key={`${skill.name}-${i}`}
              className="flex items-center gap-2 rounded-full border border-line bg-surface/60 px-4 py-2 text-sm whitespace-nowrap text-muted"
            >
              <skill.icon className="size-4" />
              {skill.name}
            </span>
          ))}
        </div>
      </div>
    </Section>
  )
}

function SkillCard({ group, highlight }: { group: SkillGroup; highlight: boolean }) {
  const Icon = group.icon
  return (
    <SpotlightCard className="h-full" innerClassName="flex flex-col p-6 sm:p-7">
      {highlight && (
        <div aria-hidden="true" className="pointer-events-none absolute inset-0 overflow-hidden rounded-2xl">
          <div className="absolute -top-24 -right-24 size-64 rounded-full bg-accent-2/20 blur-3xl" />
        </div>
      )}
      <div className="relative flex items-start gap-4">
        <span
          className={cn(
            'grid size-11 shrink-0 place-items-center rounded-xl border border-line bg-surface-2',
            highlight ? 'text-accent-2' : 'text-accent',
          )}
        >
          <Icon className="size-5" aria-hidden="true" />
        </span>
        <div className="min-w-0 flex-1">
          <div className="flex items-baseline justify-between gap-3">
            <h3 className="text-lg font-semibold tracking-tight">{group.title}</h3>
            <span className="font-mono text-[11px] text-subtle">{String(group.skills.length).padStart(2, '0')}</span>
          </div>
          <p className="mt-1 text-sm leading-relaxed text-muted">{group.blurb}</p>
        </div>
      </div>

      <ul className={cn('relative mt-6 flex flex-wrap gap-2', highlight && 'lg:mt-8 lg:flex-col lg:flex-nowrap')}>
        {group.skills.map((skill) => (
          <li
            key={skill.name}
            style={{ '--brand': skill.color ?? 'var(--fg)' } as CSSProperties}
            className="group/skill flex items-center gap-2.5 rounded-xl border border-line bg-surface-2/60 px-3 py-2 text-sm transition-all duration-200 hover:-translate-y-0.5 hover:border-line-strong hover:bg-surface-2"
          >
            <skill.icon className="size-4 shrink-0 text-[var(--brand)]" aria-hidden="true" />
            {skill.name}
          </li>
        ))}
      </ul>

      {highlight && (
        <div className="relative mt-6 lg:mt-auto lg:pt-6">
          <a
            href="#projects"
            onClick={(e) => {
              e.preventDefault()
              scrollToSection('projects')
            }}
            className="group/cta flex items-center gap-3 rounded-xl border border-dashed border-accent-2/40 bg-accent-2/[0.06] p-4 transition-colors hover:border-accent-2/70"
          >
            <span className="size-2 shrink-0 animate-pulse rounded-full bg-accent-2" aria-hidden="true" />
            <span className="min-w-0 flex-1 leading-snug">
              <span className="block font-mono text-[10.5px] tracking-[0.14em] text-accent-2 uppercase">
                Currently building
              </span>
              <span className="text-sm font-medium">AI Agent System</span>
              <span className="text-sm text-muted"> · LangGraph + FastAPI</span>
            </span>
            <LuArrowRight
              className="size-4 shrink-0 text-muted transition-transform group-hover/cta:translate-x-0.5"
              aria-hidden="true"
            />
          </a>
        </div>
      )}
    </SpotlightCard>
  )
}
