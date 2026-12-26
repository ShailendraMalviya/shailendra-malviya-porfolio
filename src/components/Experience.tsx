import { motion, useScroll, useSpring } from 'motion/react'
import { useRef } from 'react'
import { LuArrowUpRight, LuGraduationCap, LuMapPin } from 'react-icons/lu'
import { experience, profile, type Job } from '../data/portfolio'
import { cn, formatDuration, formatMonth } from '../lib/utils'
import { Reveal } from './ui/Reveal'
import { Em, RichText, Section } from './ui/Section'
import { SpotlightCard } from './ui/SpotlightCard'
import { chip } from './ui/styles'

export function Experience() {
  const listRef = useRef<HTMLDivElement>(null)
  const { scrollYProgress } = useScroll({ target: listRef, offset: ['start 75%', 'end 55%'] })
  const progress = useSpring(scrollYProgress, { stiffness: 90, damping: 28, restDelta: 0.001 })

  return (
    <Section
      id="experience"
      index="03"
      eyebrow="Experience"
      title={
        <>
          Where I’ve been <Em>making an impact</Em>.
        </>
      }
      description="Four years of shipping production features, from customer-facing marketplaces to AI-powered enterprise HR software."
    >
      <div ref={listRef} className="relative">
        {/* timeline rail */}
        <div
          aria-hidden="true"
          className="absolute top-2 bottom-2 left-[11px] w-px bg-line md:left-[calc(11rem+1.25rem-0.5px)]"
        >
          <motion.div
            style={{ scaleY: progress }}
            className="absolute inset-0 origin-top bg-linear-to-b from-accent via-accent to-accent-2"
          />
        </div>

        <ol className="relative space-y-10 md:space-y-14">
          {experience.map((job, i) => (
            <TimelineItem key={job.company} job={job} index={i} />
          ))}
          <EducationItem />
        </ol>
      </div>
    </Section>
  )
}

function TimelineItem({ job, index }: { job: Job; index: number }) {
  const current = job.end === null
  const dates = `${formatMonth(job.start)} — ${job.end ? formatMonth(job.end) : 'Present'}`
  const duration = formatDuration(job.start, job.end)

  return (
    <li className="relative grid grid-cols-1 pl-10 md:grid-cols-[11rem_2.5rem_minmax(0,1fr)] md:pl-0">
      {/* date column (desktop) */}
      <div className="hidden pt-6 text-right md:block">
        <div className="sticky top-28">
          <p className="font-mono text-[13px] text-fg">{dates}</p>
          <p className="mt-1 font-mono text-xs text-subtle">{duration}</p>
          <p className="mt-3 inline-flex items-center gap-1.5 text-xs text-muted">
            <LuMapPin className="size-3.5" aria-hidden="true" />
            {job.location}
          </p>
        </div>
      </div>

      {/* dot */}
      <div className="absolute top-7 left-0 md:relative md:top-auto md:left-auto md:flex md:justify-center md:pt-7">
        <span className="relative grid size-[23px] place-items-center rounded-full border border-line-strong bg-bg">
          {current && <span className="absolute inset-0 animate-ping rounded-full bg-accent/40" />}
          <span className={cn('size-2.5 rounded-full', current ? 'bg-accent' : 'bg-line-strong')} />
        </span>
      </div>

      <Reveal delay={index * 0.05}>
        <SpotlightCard className="p-6 sm:p-8">
          <div className="flex flex-wrap items-start gap-4">
            <span className="grid size-12 shrink-0 place-items-center rounded-xl border border-line bg-surface-2 font-mono text-sm font-semibold">
              {job.initials}
            </span>
            <div className="min-w-0 flex-1">
              <h3 className="text-xl font-semibold tracking-tight">{job.role}</h3>
              <p className="mt-0.5 text-[15px] text-muted">
                {job.company}
                <span className="md:hidden"> · {job.location}</span>
              </p>
            </div>
            {current && (
              <span className="hidden items-center gap-1.5 rounded-full border border-accent/30 bg-accent/10 px-2.5 py-1 font-mono text-[11px] text-accent sm:inline-flex">
                <span className="size-1.5 rounded-full bg-accent" /> Current
              </span>
            )}
          </div>

          <p className="mt-4 flex flex-wrap items-center gap-x-2 gap-y-1 font-mono text-xs text-subtle md:hidden">
            {current && (
              <span className="inline-flex items-center gap-1.5 text-accent sm:hidden">
                <span className="size-1.5 rounded-full bg-accent" /> Current
              </span>
            )}
            {dates} · {duration}
          </p>

          <p className="mt-5 text-[15px] leading-relaxed text-fg/90">{job.summary}</p>

          <ul className="mt-5 space-y-3">
            {job.highlights.map((item, i) => (
              <li key={i} className="flex gap-3 text-[15px] leading-relaxed text-muted">
                <LuArrowUpRight className="mt-1 size-4 shrink-0 text-accent" aria-hidden="true" />
                <span>
                  <RichText text={item} />
                </span>
              </li>
            ))}
          </ul>

          <ul className="mt-6 flex flex-wrap gap-2 border-t border-line pt-5" aria-label="Technologies used">
            {job.stack.map((tech) => (
              <li key={tech} className={chip}>
                {tech}
              </li>
            ))}
          </ul>
        </SpotlightCard>
      </Reveal>
    </li>
  )
}

function EducationItem() {
  return (
    <li className="relative grid grid-cols-1 pl-10 md:grid-cols-[11rem_2.5rem_minmax(0,1fr)] md:pl-0">
      <div className="hidden pt-5 text-right md:block">
        <p className="font-mono text-[13px] text-fg">Education</p>
      </div>
      <div className="absolute top-5 left-0 md:relative md:top-auto md:left-auto md:flex md:justify-center md:pt-5">
        <span className="grid size-[23px] place-items-center rounded-full border border-line-strong bg-bg text-accent-2">
          <LuGraduationCap className="size-3" aria-hidden="true" />
        </span>
      </div>
      <Reveal>
        <SpotlightCard className="p-5 sm:px-8" innerClassName="flex flex-wrap items-center gap-4">
          <div className="min-w-0 flex-1">
            <p className="font-mono text-xs text-subtle md:hidden">Education</p>
            <h3 className="text-base font-semibold tracking-tight sm:text-lg">{profile.education.degree}</h3>
          </div>
          <span className="rounded-lg border border-accent-2/30 bg-accent-2/10 px-3 py-1.5 font-mono text-xs text-accent-2">
            CGPA {profile.education.cgpa}
          </span>
        </SpotlightCard>
      </Reveal>
    </li>
  )
}
