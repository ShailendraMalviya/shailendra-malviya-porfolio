import { motion, useReducedMotion, useSpring } from 'motion/react'
import { useRef, type PointerEvent } from 'react'
import { LuGitBranch, LuSparkles } from 'react-icons/lu'
import { SiTypescript } from 'react-icons/si'

type TokenType = 'key' | 'var' | 'prop' | 'str' | 'punc' | 'com'
type Line = Array<[TokenType, string]>

const TOKEN_CLASS: Record<TokenType, string> = {
  key: 'text-[var(--tok-key)]',
  var: 'text-[var(--tok-var)]',
  prop: 'text-[var(--tok-prop)]',
  str: 'text-[var(--tok-str)]',
  punc: 'text-[var(--tok-punc)]',
  com: 'text-[var(--tok-com)] italic',
}

const str = (s: string): [TokenType, string] => ['str', `"${s}"`]
const list = (...items: string[]): Line =>
  items.flatMap((item, i) => (i === 0 ? [str(item)] : [['punc', ', '] as [TokenType, string], str(item)]))

const LINES: Line[] = [
  [['com', '// Thanks for stopping by.']],
  [['key', 'const '], ['var', 'shailendra'], ['punc', ' = {']],
  [['prop', '  role'], ['punc', ': '], str('Full Stack Developer'), ['punc', ',']],
  [['prop', '  experience'], ['punc', ': '], str('4 years'), ['punc', ',']],
  [['prop', '  basedIn'], ['punc', ': '], str('Noida, India'), ['punc', ',']],
  [['prop', '  currently'], ['punc', ': '], str('HROne'), ['punc', ',']],
  [['prop', '  frontend'], ['punc', ': ['], ...list('React', 'Next.js', 'TypeScript'), ['punc', '],']],
  [['prop', '  backend'], ['punc', ': ['], ...list('Python', 'FastAPI'), ['punc', '],']],
  [['prop', '  ai'], ['punc', ': ['], ...list('Azure OpenAI', 'LangGraph'), ['punc', '],']],
  [['prop', '  openToWork'], ['punc', ': '], ['key', 'true'], ['punc', ',']],
  [['punc', '};']],
]

export function CodeCard() {
  const ref = useRef<HTMLDivElement>(null)
  const reduce = useReducedMotion()
  const rotateX = useSpring(0, { stiffness: 150, damping: 18 })
  const rotateY = useSpring(0, { stiffness: 150, damping: 18 })

  const onPointerMove = (e: PointerEvent<HTMLDivElement>) => {
    if (reduce || e.pointerType !== 'mouse' || !ref.current) return
    const rect = ref.current.getBoundingClientRect()
    rotateY.set(((e.clientX - rect.left) / rect.width - 0.5) * 9)
    rotateX.set(-((e.clientY - rect.top) / rect.height - 0.5) * 9)
  }
  const reset = () => {
    rotateX.set(0)
    rotateY.set(0)
  }

  return (
    <div className="relative [perspective:1400px]">
      {/* glow */}
      <div
        aria-hidden="true"
        className="absolute -inset-8 -z-10 rounded-[3rem] bg-linear-to-br from-accent/25 via-transparent to-accent-2/25 opacity-70 blur-3xl"
      />

      <motion.div
        ref={ref}
        onPointerMove={onPointerMove}
        onPointerLeave={reset}
        style={{ rotateX, rotateY, transformStyle: 'preserve-3d' }}
        initial={{ opacity: 0, y: 24, scale: 0.98 }}
        animate={{ opacity: 1, y: 0, scale: 1 }}
        transition={{ duration: 0.8, delay: 0.35, ease: [0.21, 0.47, 0.32, 0.98] }}
        className="relative overflow-hidden rounded-2xl border border-line bg-surface/85 shadow-[0_30px_80px_-30px_var(--shadow)] backdrop-blur-xl"
        role="img"
        aria-label="A TypeScript object describing Shailendra: Full Stack Developer with 4 years of experience, based in Noida, currently at HROne, working with React, Next.js, TypeScript, Python, FastAPI, Azure OpenAI and LangGraph, and open to work."
      >
        {/* title bar */}
        <div className="flex items-center gap-3 border-b border-line bg-surface-2/60 px-4 py-3">
          <div className="flex gap-1.5" aria-hidden="true">
            <span className="size-3 rounded-full bg-[#ff5f57]" />
            <span className="size-3 rounded-full bg-[#febc2e]" />
            <span className="size-3 rounded-full bg-[#28c840]" />
          </div>
          <div className="flex items-center gap-2 rounded-md border border-line bg-surface px-2.5 py-1 font-mono text-[11.5px] text-muted">
            <SiTypescript className="size-3 text-[#3178C6]" aria-hidden="true" />
            shailendra.ts
          </div>
        </div>

        {/* code */}
        <motion.pre
          aria-hidden="true"
          className="overflow-x-auto px-1 py-4 font-mono text-[12px] leading-[1.85] sm:text-[13px]"
          initial="hidden"
          animate="show"
          variants={{ show: { transition: { staggerChildren: 0.07, delayChildren: 0.7 } } }}
        >
          {LINES.map((line, i) => (
            <motion.div
              key={i}
              className="flex"
              variants={{ hidden: { opacity: 0, x: -6 }, show: { opacity: 1, x: 0, transition: { duration: 0.3 } } }}
            >
              <span className="w-9 shrink-0 pr-3 text-right text-subtle/60 select-none">{i + 1}</span>
              <code className="pr-4 whitespace-pre">
                {line.map(([type, text], j) => (
                  <span key={j} className={TOKEN_CLASS[type]}>
                    {text}
                  </span>
                ))}
                {i === LINES.length - 1 && (
                  <span className="ml-0.5 inline-block h-[1.1em] w-[7px] translate-y-[3px] animate-blink bg-accent" />
                )}
              </code>
            </motion.div>
          ))}
        </motion.pre>

        {/* status bar */}
        <div
          aria-hidden="true"
          className="flex items-center justify-between border-t border-line bg-surface-2/60 px-4 py-2 font-mono text-[10.5px] text-subtle"
        >
          <span className="flex items-center gap-3">
            <span className="flex items-center gap-1">
              <LuGitBranch className="size-3" /> main
            </span>
            <span className="flex items-center gap-1.5 text-accent">
              <span className="size-1.5 rounded-full bg-accent" /> open to work
            </span>
          </span>
          <span>TypeScript · UTF-8</span>
        </div>
      </motion.div>

      {/* floating badge */}
      <motion.div
        aria-hidden="true"
        initial={{ opacity: 0, y: 10 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 1.6, duration: 0.6 }}
        className="absolute -bottom-6 -left-4 hidden sm:block lg:-left-10"
      >
        <div className="flex animate-bob items-center gap-3 rounded-2xl border border-line bg-surface/90 py-2.5 pr-4 pl-2.5 shadow-xl shadow-black/10 backdrop-blur-xl">
          <span className="grid size-9 place-items-center rounded-xl bg-accent-2/15 text-accent-2">
            <LuSparkles className="size-4.5" />
          </span>
          <span className="leading-tight">
            <span className="block text-[13px] font-medium">Building with AI</span>
            <span className="block font-mono text-[11px] text-muted">Azure OpenAI · LangChain</span>
          </span>
        </div>
      </motion.div>
    </div>
  )
}
