import type { Project } from '../data/portfolio'

export function ProjectBadges({ project }: { project: Project }) {
  return (
    <>
      <span className="rounded-full border border-line bg-surface-2 px-2.5 py-1 font-mono text-[11px] text-muted">
        {project.kind === 'personal' ? 'Personal project' : `Built at ${project.context}`}
      </span>
      {project.status === 'in-progress' ? (
        <span className="inline-flex items-center gap-1.5 rounded-full border border-accent-2/30 bg-accent-2/10 px-2.5 py-1 font-mono text-[11px] text-accent-2">
          <span className="size-1.5 animate-pulse rounded-full bg-accent-2" /> In progress
        </span>
      ) : (
        project.tags.includes('AI') && (
          <span className="inline-flex items-center gap-1.5 rounded-full border border-accent/30 bg-accent/10 px-2.5 py-1 font-mono text-[11px] text-accent">
            AI
          </span>
        )
      )}
    </>
  )
}
