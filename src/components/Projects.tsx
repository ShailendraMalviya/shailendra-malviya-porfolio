import { AnimatePresence, LayoutGroup, motion } from 'motion/react'
import { useCallback, useState } from 'react'
import { LuArrowUpRight, LuCheck } from 'react-icons/lu'
import { projectFilters, projects, type Project, type ProjectFilter } from '../data/portfolio'
import { cn } from '../lib/utils'
import { ProjectBadges } from './ProjectBadges'
import { ProjectModal } from './ProjectModal'
import { ProjectVisual } from './ProjectVisual'
import { Reveal } from './ui/Reveal'
import { Em, Section } from './ui/Section'
import { SpotlightCard } from './ui/SpotlightCard'
import { chip } from './ui/styles'

export function Projects() {
  const [filter, setFilter] = useState<ProjectFilter>('All')
  const [selected, setSelected] = useState<Project | null>(null)
  const close = useCallback(() => setSelected(null), [])

  const visible = projects.filter((p) => filter === 'All' || p.tags.includes(filter))

  return (
    <Section
      id="projects"
      index="04"
      eyebrow="Projects"
      title={
        <>
          Selected <Em>work</Em>.
        </>
      }
      description="Products I’ve built professionally at HROne and Precious Infosystem, plus what I’m building on my own. Open any project for the full details."
    >
      <Reveal>
        <div role="group" aria-label="Filter projects" className="mb-8 flex flex-wrap gap-2">
          <LayoutGroup id="project-filters">
            {projectFilters.map((f) => {
              const count = f === 'All' ? projects.length : projects.filter((p) => p.tags.includes(f)).length
              const isActive = filter === f
              return (
                <button
                  key={f}
                  type="button"
                  aria-pressed={isActive}
                  onClick={() => setFilter(f)}
                  className={cn(
                    'relative isolate flex h-9 items-center gap-2 rounded-full border px-4 text-sm transition-colors',
                    isActive ? 'border-transparent text-bg' : 'border-line text-muted hover:border-line-strong hover:text-fg',
                  )}
                >
                  {isActive && (
                    <motion.span
                      layoutId="filter-pill"
                      className="absolute inset-0 -z-10 rounded-full bg-fg"
                      transition={{ type: 'spring', bounce: 0.2, duration: 0.45 }}
                    />
                  )}
                  {f}
                  <span className={cn('font-mono text-[11px]', isActive ? 'text-bg/60' : 'text-subtle')}>{count}</span>
                </button>
              )
            })}
          </LayoutGroup>
        </div>
      </Reveal>

      <motion.ul layout className="grid grid-cols-1 gap-5 md:grid-cols-2">
        <AnimatePresence mode="popLayout" initial={false}>
          {visible.map((project) => {
            const wide = Boolean(project.featured)
            return (
              <motion.li
                key={project.id}
                layout
                initial={{ opacity: 0, scale: 0.96 }}
                animate={{ opacity: 1, scale: 1 }}
                exit={{ opacity: 0, scale: 0.96 }}
                transition={{ duration: 0.35, ease: [0.21, 0.47, 0.32, 0.98] }}
                className={cn(wide && 'md:col-span-2')}
              >
                <Reveal className="h-full">
                  <ProjectCard project={project} wide={wide} onOpen={() => setSelected(project)} />
                </Reveal>
              </motion.li>
            )
          })}
        </AnimatePresence>
      </motion.ul>

      <ProjectModal project={selected} onClose={close} />
    </Section>
  )
}

function ProjectCard({ project, wide, onOpen }: { project: Project; wide: boolean; onOpen: () => void }) {
  const preview = wide ? project.features : project.features.slice(0, 3)
  const remaining = project.features.length - preview.length

  return (
    <SpotlightCard className="h-full" innerClassName={cn('flex flex-col', wide && 'lg:flex-row-reverse lg:items-center')}>
      <div className={cn('p-3', wide && 'lg:w-[54%] lg:shrink-0')}>
        <ProjectVisual kind={project.visual} />
      </div>

      <div className={cn('flex flex-1 flex-col px-6 pt-4 pb-6 sm:px-7 sm:pb-7', wide && 'lg:py-8 lg:pr-4 lg:pl-9')}>
        <div className="flex flex-wrap items-center gap-2">
          <ProjectBadges project={project} />
        </div>

        <h3 className={cn('mt-4 font-semibold tracking-tight', wide ? 'text-2xl sm:text-[1.7rem]' : 'text-xl sm:text-2xl')}>
          <button
            type="button"
            onClick={onOpen}
            aria-haspopup="dialog"
            className="text-left outline-none after:absolute after:inset-0 after:rounded-2xl after:content-[''] focus-visible:after:outline-2 focus-visible:after:outline-offset-2 focus-visible:after:outline-accent"
          >
            {project.title}
          </button>
        </h3>
        <p className="mt-2.5 text-[15px] leading-relaxed text-pretty text-muted">{project.summary}</p>

        <ul className={cn('mt-5 grid gap-x-4 gap-y-2', wide && 'sm:grid-cols-2')}>
          {preview.map((feature) => (
            <li key={feature} className="flex items-center gap-2 text-sm text-fg/85">
              <LuCheck className="size-3.5 shrink-0 text-accent" aria-hidden="true" />
              {feature}
            </li>
          ))}
          {remaining > 0 && <li className="pl-5.5 text-sm text-subtle">+{remaining} more</li>}
        </ul>

        <div className="mt-auto flex items-end justify-between gap-4 pt-6">
          <ul className="flex flex-wrap gap-1.5" aria-label="Tech stack">
            {project.stack.slice(0, wide ? 7 : 4).map((tech) => (
              <li key={tech} className={chip}>
                {tech}
              </li>
            ))}
            {!wide && project.stack.length > 4 && <li className={chip}>+{project.stack.length - 4}</li>}
          </ul>
          <span
            aria-hidden="true"
            className="grid size-10 shrink-0 place-items-center rounded-full border border-line text-muted transition-all duration-300 group-hover/spot:rotate-45 group-hover/spot:border-accent group-hover/spot:bg-accent group-hover/spot:text-accent-fg"
          >
            <LuArrowUpRight className="size-4" />
          </span>
        </div>
      </div>
    </SpotlightCard>
  )
}
