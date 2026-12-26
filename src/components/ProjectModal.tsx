import { AnimatePresence, motion } from 'motion/react'
import { useRef } from 'react'
import { LuCheck, LuInfo, LuX } from 'react-icons/lu'
import type { Project } from '../data/portfolio'
import { useDialog, useLockBody } from '../hooks/dom'
import { ProjectBadges } from './ProjectBadges'
import { ProjectVisual } from './ProjectVisual'
import { chip } from './ui/styles'

export function ProjectModal({ project, onClose }: { project: Project | null; onClose: () => void }) {
  const panelRef = useRef<HTMLDivElement>(null)
  const open = project !== null
  useLockBody(open)
  useDialog(panelRef, open, onClose)

  return (
    <AnimatePresence>
      {project && (
        <motion.div
          className="fixed inset-0 z-[80] flex items-end justify-center sm:items-center sm:p-6"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          transition={{ duration: 0.2 }}
        >
          <div className="absolute inset-0 bg-black/60 backdrop-blur-sm" onClick={onClose} aria-hidden="true" />

          <motion.div
            ref={panelRef}
            role="dialog"
            aria-modal="true"
            aria-labelledby="project-dialog-title"
            initial={{ opacity: 0, y: 40, scale: 0.98 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: 24, scale: 0.98 }}
            transition={{ type: 'spring', stiffness: 320, damping: 32 }}
            className="relative max-h-[92dvh] w-full max-w-3xl overflow-y-auto overscroll-contain rounded-t-3xl border border-line bg-surface shadow-2xl sm:rounded-3xl"
          >
            <div className="sticky top-0 z-10 h-0">
              <button
                type="button"
                onClick={onClose}
                autoFocus
                aria-label="Close project details"
                className="absolute top-5 right-5 grid size-9 place-items-center rounded-full border border-line bg-surface/90 text-muted shadow-lg backdrop-blur transition-colors hover:text-fg sm:top-6 sm:right-6"
              >
                <LuX className="size-4" />
              </button>
            </div>

            <div className="p-3 pb-0 sm:p-4 sm:pb-0">
              <ProjectVisual kind={project.visual} className="rounded-2xl" />
            </div>

            <div className="p-6 sm:p-9">
              <div className="flex flex-wrap items-center gap-2">
                <ProjectBadges project={project} />
              </div>
              <h2 id="project-dialog-title" className="mt-4 text-2xl font-semibold tracking-tight sm:text-3xl">
                {project.title}
              </h2>
              <p className="mt-4 text-[16px] leading-relaxed text-pretty text-muted">{project.description}</p>

              <div className="mt-8 grid gap-8 sm:grid-cols-2">
                <div>
                  <h3 className="font-mono text-[11px] tracking-[0.16em] text-subtle uppercase">
                    {project.featuresLabel ?? 'Key features'}
                  </h3>
                  <ul className="mt-4 space-y-2.5">
                    {project.features.map((feature) => (
                      <li key={feature} className="flex items-start gap-2.5 text-[15px]">
                        <span className="mt-0.5 grid size-5 shrink-0 place-items-center rounded-full bg-accent/12 text-accent">
                          <LuCheck className="size-3" aria-hidden="true" />
                        </span>
                        {feature}
                      </li>
                    ))}
                  </ul>
                </div>
                <div>
                  <h3 className="font-mono text-[11px] tracking-[0.16em] text-subtle uppercase">Tech stack</h3>
                  <ul className="mt-4 flex flex-wrap gap-2">
                    {project.stack.map((tech) => (
                      <li key={tech} className={chip}>
                        {tech}
                      </li>
                    ))}
                  </ul>
                </div>
              </div>

              <p className="mt-9 flex items-start gap-2.5 rounded-xl border border-line bg-surface-2/70 p-4 text-sm text-muted">
                <LuInfo className="mt-0.5 size-4 shrink-0 text-subtle" aria-hidden="true" />
                {project.note}
              </p>
            </div>
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  )
}
