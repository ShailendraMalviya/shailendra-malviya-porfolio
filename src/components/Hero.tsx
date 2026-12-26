import { animate, AnimatePresence, motion, useInView, useReducedMotion } from 'motion/react'
import { useEffect, useRef, useState, type PointerEvent } from 'react'
import { LuArrowDown, LuArrowRight, LuBriefcase, LuDownload, LuMapPin } from 'react-icons/lu'
import { heroPhrases, links, profile, stats, type Stat } from '../data/portfolio'
import { assetUrl, cn, scrollToSection } from '../lib/utils'
import { CodeCard } from './CodeCard'
import { SocialLinks } from './ui/SocialLinks'
import { button } from './ui/styles'

const ease = [0.21, 0.47, 0.32, 0.98] as const
const fadeUp = (delay: number) => ({
  initial: { opacity: 0, y: 18 },
  animate: { opacity: 1, y: 0 },
  transition: { duration: 0.7, delay, ease },
})

export function Hero() {
  const sectionRef = useRef<HTMLElement>(null)

  // Spotlight that follows the cursor across the hero background.
  const onPointerMove = (e: PointerEvent<HTMLElement>) => {
    const el = sectionRef.current
    if (!el || e.pointerType !== 'mouse') return
    const rect = el.getBoundingClientRect()
    el.style.setProperty('--hx', `${e.clientX - rect.left}px`)
    el.style.setProperty('--hy', `${e.clientY - rect.top}px`)
  }

  return (
    <section
      id="home"
      ref={sectionRef}
      onPointerMove={onPointerMove}
      aria-label="Introduction"
      className="relative isolate overflow-hidden pt-32 pb-16 sm:pt-40 lg:pt-44"
    >
      <HeroBackground />

      <div className="mx-auto grid max-w-6xl grid-cols-1 items-center gap-16 px-5 sm:px-8 lg:grid-cols-12 lg:gap-10">
        <div className="lg:col-span-7">
          <motion.div {...fadeUp(0)}>
            <span className="inline-flex items-center gap-2.5 rounded-full border border-line bg-surface/70 py-1.5 pr-3.5 pl-2 text-xs text-muted backdrop-blur">
              <span className="relative flex size-2" aria-hidden="true">
                <span className="absolute inline-flex size-full animate-ping rounded-full bg-accent opacity-60" />
                <span className="relative inline-flex size-2 rounded-full bg-accent" />
              </span>
              Open to Full Stack, Frontend & React.js roles
            </span>
          </motion.div>

          <motion.div {...fadeUp(0.08)} className="mt-8 flex items-center gap-4">
            <span className="relative shrink-0">
              <img
                src={assetUrl(profile.photo.small)}
                alt=""
                width={64}
                height={64}
                fetchPriority="high"
                className="size-14 rounded-full bg-surface-2 object-cover ring-2 ring-accent/70 ring-offset-[3px] ring-offset-bg sm:size-16"
              />
              <span
                aria-hidden="true"
                className="absolute right-0 bottom-0 size-3.5 rounded-full border-[2.5px] border-bg bg-accent"
              />
            </span>
            <span className="font-mono text-sm text-muted">Hi, I’m</span>
          </motion.div>
          <motion.h1
            {...fadeUp(0.14)}
            className="mt-5 text-[clamp(2.9rem,8vw,5.6rem)] leading-[0.95] font-semibold tracking-[-0.04em]"
          >
            {profile.firstName}{' '}
            <span className="text-muted/80">{profile.lastName}</span>
          </motion.h1>

          <motion.p
            {...fadeUp(0.22)}
            className="mt-6 text-[clamp(1.4rem,3.2vw,2.1rem)] leading-tight font-medium tracking-tight text-balance"
          >
            {profile.title} building <PhraseRotator phrases={heroPhrases} />
          </motion.p>

          <motion.p {...fadeUp(0.3)} className="mt-6 max-w-xl text-[17px] leading-relaxed text-pretty text-muted">
            {profile.tagline}
          </motion.p>

          <motion.div {...fadeUp(0.38)} className="mt-9 flex flex-wrap items-center gap-3">
            <a
              href="#projects"
              onClick={(e) => {
                e.preventDefault()
                scrollToSection('projects')
              }}
              className={cn(button.primary, 'group')}
            >
              View my work
              <LuArrowRight className="size-4 transition-transform group-hover:translate-x-0.5" />
            </a>
            {links.resume ? (
              <a href={links.resume} download className={button.secondary}>
                <LuDownload className="size-4" /> Download resume
              </a>
            ) : null}
            <a
              href="#contact"
              onClick={(e) => {
                e.preventDefault()
                scrollToSection('contact')
              }}
              className={links.resume ? button.ghost : button.secondary}
            >
              Get in touch
            </a>
          </motion.div>

          <motion.div
            {...fadeUp(0.46)}
            className="mt-10 flex flex-wrap items-center gap-x-6 gap-y-4 text-sm text-muted"
          >
            <span className="flex items-center gap-2">
              <LuMapPin className="size-4 text-subtle" aria-hidden="true" /> {profile.shortLocation}
            </span>
            <span className="flex items-center gap-2">
              <LuBriefcase className="size-4 text-subtle" aria-hidden="true" /> {profile.title} at{' '}
              <span className="text-fg">{profile.currentCompany}</span>
            </span>
            <SocialLinks className="sm:ml-auto lg:ml-0" />
          </motion.div>
        </div>

        <div className="lg:col-span-5">
          <CodeCard />
        </div>
      </div>

      <Stats />

      <div className="mt-14 hidden justify-center sm:flex">
        <a
          href="#about"
          onClick={(e) => {
            e.preventDefault()
            scrollToSection('about')
          }}
          className="group flex flex-col items-center gap-2 font-mono text-[11px] tracking-[0.2em] text-subtle uppercase transition-colors hover:text-fg"
        >
          Scroll
          <span className="grid size-8 place-items-center rounded-full border border-line transition-colors group-hover:border-line-strong">
            <LuArrowDown className="size-3.5 animate-bob" />
          </span>
        </a>
      </div>
    </section>
  )
}

function HeroBackground() {
  return (
    <div aria-hidden="true" className="pointer-events-none absolute inset-0 -z-10">
      <div className="absolute inset-0 bg-grid fade-radial" />
      <div className="absolute top-[-12%] left-[8%] size-[38rem] animate-float rounded-full bg-accent/[0.13] blur-[110px]" />
      <div className="absolute top-[10%] right-[-6%] size-[32rem] animate-float-slow rounded-full bg-accent-2/[0.14] blur-[110px]" />
      <div
        className="absolute inset-0"
        style={{
          background:
            'radial-gradient(600px circle at var(--hx, 70%) var(--hy, 30%), color-mix(in oklab, var(--accent) 8%, transparent), transparent 70%)',
        }}
      />
      <div className="absolute inset-x-0 bottom-0 h-40 bg-linear-to-b from-transparent to-bg" />
    </div>
  )
}

function PhraseRotator({ phrases }: { phrases: string[] }) {
  const [index, setIndex] = useState(0)
  const reduce = useReducedMotion()

  useEffect(() => {
    if (reduce) return
    const id = window.setInterval(() => setIndex((i) => (i + 1) % phrases.length), 2800)
    return () => window.clearInterval(id)
  }, [phrases.length, reduce])

  return (
    <>
      <span className="sr-only">{phrases.join(', ')}</span>
      <span aria-hidden="true" className="relative inline-flex">
        <AnimatePresence mode="wait" initial={false}>
          <motion.span
            key={index}
            initial={{ y: '45%', opacity: 0, filter: 'blur(8px)' }}
            animate={{ y: 0, opacity: 1, filter: 'blur(0px)' }}
            exit={{ y: '-45%', opacity: 0, filter: 'blur(8px)' }}
            transition={{ duration: 0.45, ease: [0.22, 1, 0.36, 1] }}
            className="inline-block"
          >
            {/* Gradient lives on an inner span: Chrome drops `background-clip: text`
                when the same element is being animated with `filter`. */}
            <span className="text-gradient inline-block pr-[0.08em] font-serif text-[1.12em] font-normal tracking-normal italic">
              {phrases[index]}
            </span>
          </motion.span>
        </AnimatePresence>
      </span>
    </>
  )
}

function Stats() {
  return (
    <div className="mx-auto mt-24 max-w-6xl px-5 sm:px-8">
      <motion.dl
        initial={{ opacity: 0, y: 20 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true }}
        transition={{ duration: 0.7, ease }}
        className="grid grid-cols-2 overflow-hidden rounded-2xl border border-line bg-surface/60 backdrop-blur lg:grid-cols-4"
      >
        {stats.map((stat, i) => (
          <div
            key={stat.label}
            className={cn(
              'flex flex-col-reverse gap-2 p-6 sm:p-7',
              i % 2 === 1 && 'border-l border-line',
              i >= 2 && 'border-t border-line lg:border-t-0',
              i === 2 && 'lg:border-l',
            )}
          >
            <dt className="text-[13px] leading-snug text-muted">{stat.label}</dt>
            <dd className="text-4xl font-semibold tracking-tight sm:text-5xl">
              <CountUp stat={stat} />
            </dd>
          </div>
        ))}
      </motion.dl>
    </div>
  )
}

function CountUp({ stat }: { stat: Stat }) {
  const ref = useRef<HTMLSpanElement>(null)
  const inView = useInView(ref, { once: true, margin: '-40px' })
  const reduce = useReducedMotion()
  const [value, setValue] = useState(0)
  const decimals = stat.decimals ?? 0

  useEffect(() => {
    if (!inView || reduce) return
    const controls = animate(0, stat.value, { duration: 1.6, ease: [0.16, 1, 0.3, 1], onUpdate: setValue })
    return () => controls.stop()
  }, [inView, reduce, stat.value])

  const shown = reduce ? stat.value : value

  return (
    <>
      <span className="sr-only">{stat.value.toFixed(decimals)}</span>
      <span ref={ref} aria-hidden="true" className="tabular-nums">
        {shown.toFixed(decimals)}
      </span>
    </>
  )
}
