import type { ReactNode } from 'react'
import { LuBriefcase, LuGraduationCap, LuMapPin, LuTarget } from 'react-icons/lu'
import { profile, strengths, summary } from '../data/portfolio'
import { assetUrl } from '../lib/utils'
import { Reveal } from './ui/Reveal'
import { Em, RichText, Section } from './ui/Section'
import { SocialLinks } from './ui/SocialLinks'
import { SpotlightCard } from './ui/SpotlightCard'

export function About() {
  return (
    <Section
      id="about"
      index="01"
      eyebrow="About"
      title={
        <>
          Clean interfaces, <Em>practical AI</Em>, and the engineering in between.
        </>
      }
    >
      <div className="grid grid-cols-1 items-start gap-12 lg:grid-cols-12 lg:gap-14">
        <Reveal className="lg:sticky lg:top-28 lg:col-span-5">
          <Portrait />
        </Reveal>

        <div className="lg:col-span-7">
          <Reveal delay={0.08} className="space-y-6 text-[17px] leading-[1.75] text-pretty text-muted">
            {summary.map((paragraph, i) => (
              <p key={i}>
                <RichText text={paragraph} />
              </p>
            ))}
          </Reveal>

          <Reveal delay={0.14}>
            <dl className="mt-10 grid grid-cols-1 gap-3 sm:grid-cols-2">
              <Fact icon={<LuMapPin />} label="Based in">
                {profile.location}
              </Fact>
              <Fact icon={<LuBriefcase />} label="Experience">
                {profile.experienceYears} years · currently at {profile.currentCompany}
              </Fact>
              <Fact icon={<LuGraduationCap />} label="Education">
                {profile.education.short}
                <span className="mt-1.5 block">
                  <span className="rounded-md bg-accent/10 px-1.5 py-0.5 font-mono text-xs text-accent">
                    CGPA {profile.education.cgpa}
                  </span>
                </span>
              </Fact>
              <Fact icon={<LuTarget />} label="Open to">
                {profile.openTo.join(' · ')} roles
              </Fact>
            </dl>
            <SocialLinks className="mt-8" />
          </Reveal>
        </div>
      </div>

      <div className="mt-20 grid grid-cols-1 gap-4 md:grid-cols-3">
        {strengths.map(({ icon: Icon, title, text }, i) => (
          <Reveal key={title} delay={i * 0.08}>
            <SpotlightCard className="h-full p-6 sm:p-7">
              <span className="grid size-11 place-items-center rounded-xl border border-line bg-surface-2 text-accent">
                <Icon className="size-5" aria-hidden="true" />
              </span>
              <h3 className="mt-5 text-lg font-semibold tracking-tight">{title}</h3>
              <p className="mt-2 text-[15px] leading-relaxed text-muted">{text}</p>
            </SpotlightCard>
          </Reveal>
        ))}
      </div>
    </Section>
  )
}

function Portrait() {
  return (
    <div className="group relative mx-auto max-w-sm lg:max-w-none">
      {/* soft brand glow + offset frame */}
      <div
        aria-hidden="true"
        className="absolute -inset-3 -z-10 rounded-[2.5rem] bg-linear-to-br sm:-inset-6 from-accent/25 via-transparent to-accent-2/25 opacity-70 blur-2xl"
      />
      <div
        aria-hidden="true"
        className="absolute inset-0 translate-x-3 translate-y-3 rounded-[1.75rem] border border-line bg-grid transition-transform duration-500 group-hover:translate-x-4 group-hover:translate-y-4"
      />

      <figure className="relative rounded-[1.75rem] border border-line bg-surface p-1.5 shadow-[0_30px_80px_-30px_var(--shadow)]">
        <div className="relative overflow-hidden rounded-[1.35rem] bg-surface-2">
          <img
            src={assetUrl(profile.photo.src)}
            alt={profile.photo.alt}
            width={768}
            height={768}
            loading="lazy"
            decoding="async"
            className="aspect-[4/5] w-full object-cover object-[50%_35%] transition-transform duration-700 ease-out group-hover:scale-[1.03]"
          />
          <div
            aria-hidden="true"
            className="pointer-events-none absolute inset-x-0 bottom-0 h-1/2 bg-linear-to-t from-black/80 via-black/35 to-transparent"
          />

          <span className="absolute top-4 left-4 inline-flex items-center gap-2 rounded-full border border-white/15 bg-black/45 py-1.5 pr-3 pl-2.5 text-xs font-medium text-white backdrop-blur-md">
            <span className="relative flex size-2" aria-hidden="true">
              <span className="absolute inline-flex size-full animate-ping rounded-full bg-emerald-300 opacity-70" />
              <span className="relative inline-flex size-2 rounded-full bg-emerald-300" />
            </span>
            Open to work
          </span>

          <figcaption className="absolute inset-x-0 bottom-0 p-5 text-white sm:p-6">
            <p className="text-xl font-semibold tracking-tight sm:text-2xl">{profile.name}</p>
            <p className="mt-0.5 text-sm text-white/75">
              {profile.title} · {profile.shortLocation}
            </p>
          </figcaption>
        </div>
      </figure>
    </div>
  )
}

function Fact({ icon, label, children }: { icon: ReactNode; label: string; children: ReactNode }) {
  return (
    <div className="flex gap-3.5 rounded-2xl border border-line bg-surface/60 p-4 transition-colors hover:border-line-strong">
      <span
        className="grid size-9 shrink-0 place-items-center rounded-xl bg-surface-2 text-accent [&>svg]:size-4"
        aria-hidden="true"
      >
        {icon}
      </span>
      <div className="min-w-0">
        <dt className="font-mono text-[11px] tracking-[0.14em] text-subtle uppercase">{label}</dt>
        <dd className="mt-1 text-[15px] leading-snug text-fg">{children}</dd>
      </div>
    </div>
  )
}
