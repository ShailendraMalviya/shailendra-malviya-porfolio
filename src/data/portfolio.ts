import type { IconType } from 'react-icons'
import {
  LuBot,
  LuBrainCircuit,
  LuCode,
  LuLayers,
  LuMessageSquareCode,
  LuPlug,
  LuServer,
  LuSparkles,
  LuWrench,
} from 'react-icons/lu'
import {
  SiCss,
  SiDocker,
  SiFastapi,
  SiGit,
  SiGithub,
  SiHtml5,
  SiJavascript,
  SiJsonwebtokens,
  SiLangchain,
  SiLanggraph,
  SiMui,
  SiNextdotjs,
  SiPostman,
  SiPython,
  SiReact,
  SiRedux,
  SiTailwindcss,
  SiTypescript,
} from 'react-icons/si'
import { TbApi, TbBrandAzure, TbBrandReactNative } from 'react-icons/tb'
import { VscVscode } from 'react-icons/vsc'

export { links, profile, site } from './site'

/* ───────────────────────────── Navigation ───────────────────────────── */

export const navItems = [
  { id: 'about', label: 'About' },
  { id: 'skills', label: 'Skills' },
  { id: 'experience', label: 'Experience' },
  { id: 'projects', label: 'Projects' },
  { id: 'contact', label: 'Contact' },
] as const

/* ─────────────────────────────── Hero ──────────────────────────────── */

/** Rotating phrase after “Full Stack Developer building …” */
export const heroPhrases = [
  'AI-powered HR products.',
  'React & Next.js interfaces.',
  'intelligent assistants.',
  'tools recruiters rely on.',
  'scalable web apps.',
]

export type Stat = { value: number; decimals?: number; label: string }

export const stats: Stat[] = [
  { value: 4, label: 'Years of professional experience' },
  { value: 3, label: 'AI agents built for HROne' },
  { value: 2, label: 'Job platforms integrated (LinkedIn & Naukri)' },
  { value: 8.61, decimals: 2, label: 'CGPA · B.Tech in Computer Science' },
]

/* ─────────────────────────────── About ─────────────────────────────── */

/** `**text**` renders as emphasised text. */
export const summary = [
  "I'm a Full Stack Developer with **4 years of experience** building scalable, responsive web and mobile applications. I work mostly in **React.js, Next.js and TypeScript** on the front end, with **Python, FastAPI and REST APIs** on the back end.",
  'At **HROne**, I build AI-powered HR and recruitment products. That includes natural-language assistants that take actions, answer analytics questions and explain company policy; a **Chrome extension** that brings candidates from LinkedIn and Naukri straight into the hiring pipeline; and core **Applicant Tracking System** features.',
  'I care about clean, accessible interfaces, maintainable code and performance people can feel. I like untangling complex problems, and I do my best work where thoughtful UI meets practical AI.',
]

export type Strength = { icon: IconType; title: string; text: string }

export const strengths: Strength[] = [
  {
    icon: LuLayers,
    title: 'Frontend engineering',
    text: 'Responsive, accessible interfaces in React, Next.js and TypeScript, built from reusable components that grow with the product.',
  },
  {
    icon: LuSparkles,
    title: 'AI integration',
    text: 'LLM-powered features with Azure OpenAI, LangChain and LangGraph, from assistants that take action to agents that answer analytics and policy questions.',
  },
  {
    icon: LuServer,
    title: 'Full stack delivery',
    text: 'Python and FastAPI services, REST API integrations, and secure JWT authentication with access tokens, refresh tokens and session management.',
  },
]

/* ─────────────────────────────── Skills ────────────────────────────── */

export type Skill = { name: string; icon: IconType; color?: string }
export type SkillGroup = {
  id: string
  title: string
  blurb: string
  icon: IconType
  skills: Skill[]
}

export const skillGroups: SkillGroup[] = [
  {
    id: 'frontend',
    title: 'Frontend',
    blurb: 'Fast, accessible, responsive interfaces built from reusable components.',
    icon: LuCode,
    skills: [
      { name: 'React.js', icon: SiReact, color: '#149ECA' },
      { name: 'Next.js', icon: SiNextdotjs },
      { name: 'JavaScript (ES6+)', icon: SiJavascript, color: '#E5B80B' },
      { name: 'TypeScript', icon: SiTypescript, color: '#3178C6' },
      { name: 'HTML5', icon: SiHtml5, color: '#E34F26' },
      { name: 'CSS3', icon: SiCss, color: '#663399' },
      { name: 'Tailwind CSS', icon: SiTailwindcss, color: '#06B6D4' },
      { name: 'Material UI', icon: SiMui, color: '#007FFF' },
      { name: 'React Native', icon: TbBrandReactNative, color: '#149ECA' },
      { name: 'Redux Toolkit', icon: SiRedux, color: '#764ABC' },
    ],
  },
  {
    id: 'ai',
    title: 'AI & Generative AI',
    blurb: 'Bringing LLMs into real products: assistants, agents and orchestration.',
    icon: LuSparkles,
    skills: [
      { name: 'Azure OpenAI', icon: TbBrandAzure, color: '#0089D6' },
      { name: 'LangChain', icon: SiLangchain, color: '#1C9A8A' },
      { name: 'LangGraph', icon: SiLanggraph, color: '#1C9A8A' },
      { name: 'LLM Integration', icon: LuBrainCircuit, color: 'var(--accent-2)' },
      { name: 'AI Agents', icon: LuBot, color: 'var(--accent-2)' },
      { name: 'Prompt Engineering', icon: LuMessageSquareCode, color: 'var(--accent-2)' },
    ],
  },
  {
    id: 'backend',
    title: 'Backend',
    blurb: 'APIs, authentication and services that power the UI.',
    icon: LuServer,
    skills: [
      { name: 'Python', icon: SiPython, color: '#3776AB' },
      { name: 'FastAPI', icon: SiFastapi, color: '#009688' },
      { name: 'REST APIs', icon: TbApi, color: 'var(--accent)' },
      { name: 'JWT Authentication', icon: SiJsonwebtokens, color: '#D63AFF' },
      { name: 'API Integration', icon: LuPlug, color: 'var(--accent)' },
    ],
  },
  {
    id: 'tools',
    title: 'Development Tools',
    blurb: 'The everyday toolkit for shipping and collaborating.',
    icon: LuWrench,
    skills: [
      { name: 'Git', icon: SiGit, color: '#F05032' },
      { name: 'GitHub', icon: SiGithub },
      { name: 'Docker', icon: SiDocker, color: '#2496ED' },
      { name: 'Postman', icon: SiPostman, color: '#FF6C37' },
      { name: 'VS Code', icon: VscVscode, color: '#0098FF' },
    ],
  },
]

/* ───────────────────────────── Experience ──────────────────────────── */

export type Job = {
  company: string
  initials: string
  role: string
  /** 'YYYY-MM' */
  start: string
  /** 'YYYY-MM', or null if current */
  end: string | null
  location: string
  summary: string
  highlights: string[]
  stack: string[]
}

export const experience: Job[] = [
  {
    company: 'HROne',
    initials: 'HR',
    role: 'Full Stack Developer',
    start: '2025-04',
    end: null,
    location: 'Noida, India',
    summary: 'Building AI-powered HR and recruitment products for an enterprise HR platform.',
    highlights: [
      'Built AI assistants (**Action Agent, Analytics Agent and Policy Agent**) that let employees and HR teams get work done in natural language.',
      'Integrated LLM-powered features into HROne’s web applications using **Azure OpenAI**.',
      'Built the **HROne Recruiter Chrome Extension** to capture candidate profiles directly from LinkedIn and Naukri.',
      'Delivered recruitment workflows to **assign candidates to job openings** and **save them to the Talent Pool**.',
      'Shipped **Applicant Tracking System** features for Job Roles and Job Families, including search, filtering and API integration.',
      'Implemented **JWT authentication** with access tokens, refresh tokens and session management.',
      'Developed scalable web apps and responsive enterprise dashboards with **React.js, Next.js and TypeScript**, built on reusable UI components.',
    ],
    stack: ['React.js', 'Next.js', 'TypeScript', 'Python', 'FastAPI', 'Azure OpenAI', 'LangChain', 'Chrome Extension APIs', 'REST APIs'],
  },
  {
    company: 'Precious Infosystem Pvt. Ltd.',
    initials: 'PI',
    role: 'Frontend Developer',
    start: '2023-02',
    end: '2025-03',
    location: 'Indore, India',
    summary: 'Built customer-facing web interfaces, from authentication to marketplace and scheduling features.',
    highlights: [
      'Developed **responsive web application interfaces** and improved usability across devices.',
      'Implemented **authentication flows, profile management** and listing management.',
      'Built complete **marketplace features**: creating, editing and deleting listings, filtering, and wishlists.',
      'Developed interactive **reservation scheduling** interfaces.',
      'Integrated **REST APIs** to power dynamic, data-driven pages.',
    ],
    stack: ['React.js', 'JavaScript', 'HTML5', 'CSS3', 'REST APIs'],
  },
]

/* ───────────────────────────── Projects ────────────────────────────── */

export type ProjectTag = 'AI' | 'Enterprise' | 'Frontend' | 'Full Stack'
export type ProjectVisualKind = 'assistant' | 'extension' | 'ats' | 'marketplace' | 'agents'

export type Project = {
  id: string
  title: string
  /** Where it was built. */
  context: string
  kind: 'professional' | 'personal'
  status: 'delivered' | 'in-progress'
  tags: ProjectTag[]
  summary: string
  description: string
  features: string[]
  /** Heading for the feature list (defaults to “Key features”). */
  featuresLabel?: string
  stack: string[]
  visual: ProjectVisualKind
  featured?: boolean
  note: string
}

export const projectFilters = ['All', 'AI', 'Enterprise', 'Frontend'] as const
export type ProjectFilter = (typeof projectFilters)[number]

export const projects: Project[] = [
  {
    id: 'hr-assistant',
    title: 'HROne AI-Powered HR Assistant',
    context: 'HROne',
    kind: 'professional',
    status: 'delivered',
    tags: ['AI', 'Enterprise', 'Full Stack'],
    summary: 'Natural-language HR assistants that let employees and HR teams get things done just by asking.',
    description:
      'A set of intelligent assistants for HROne that lets employees and HR teams carry out HR tasks in natural language. Specialised agents handle actions, analytics and policy questions, powered by Azure OpenAI and LangChain behind a Python and FastAPI service layer, with secure authentication and a responsive chat interface.',
    features: [
      'HR Action Agent',
      'Analytics Agent',
      'Policy Agent',
      'Natural language interaction',
      'API integration',
      'Authentication & session management',
      'Responsive user interface',
    ],
    stack: ['React.js', 'JavaScript', 'Python', 'FastAPI', 'Azure OpenAI', 'LangChain', 'REST APIs'],
    visual: 'assistant',
    featured: true,
    note: 'Proprietary product built at HROne. Source code and internal demos are not publicly available.',
  },
  {
    id: 'recruiter-extension',
    title: 'HROne Recruiter Chrome Extension',
    context: 'HROne',
    kind: 'professional',
    status: 'delivered',
    tags: ['Enterprise', 'Frontend'],
    summary: 'Capture candidates from LinkedIn and Naukri and send them straight into HROne’s recruitment system.',
    description:
      'A Chrome extension that helps recruiters capture candidate profiles from LinkedIn and Naukri and send them directly into the HROne recruitment system, where candidates can be assigned to job openings or saved to the Talent Pool without leaving the page.',
    features: [
      'Candidate profile extraction',
      'LinkedIn & Naukri integration',
      'Candidate management',
      'Assign candidates to job openings',
      'Save candidates to Talent Pool',
      'Authentication integration',
    ],
    stack: ['React.js', 'TypeScript', 'JavaScript', 'Chrome Extension APIs', 'REST APIs'],
    visual: 'extension',
    note: 'Proprietary product built at HROne. Source code is not publicly available.',
  },
  {
    id: 'ats',
    title: 'Applicant Tracking System (ATS)',
    context: 'HROne',
    kind: 'professional',
    status: 'delivered',
    tags: ['Enterprise', 'Frontend'],
    summary: 'Recruitment management features for organising job roles, job families and candidate workflows.',
    description:
      'Recruitment management features in HROne’s Applicant Tracking System for organising job roles, job families and candidate-related workflows, with search and filtering in a responsive enterprise UI.',
    features: [
      'Create and update job roles',
      'Job family management',
      'Search and filtering',
      'API integration',
      'Responsive enterprise UI',
    ],
    stack: ['React.js', 'TypeScript', 'REST APIs', 'Material UI'],
    visual: 'ats',
    note: 'Proprietary product built at HROne. Source code is not publicly available.',
  },
  {
    id: 'marketplace',
    title: 'Marketplace Management Platform',
    context: 'Precious Infosystem',
    kind: 'professional',
    status: 'delivered',
    tags: ['Frontend'],
    summary: 'Intuitive interfaces for users to manage their listings, accounts and saved items.',
    description:
      'Marketplace functionality that lets users manage their listings and accounts through intuitive interfaces, covering sign-in, profile settings, listing creation, advanced filtering and wishlists.',
    features: [
      'Authentication',
      'Listing creation and management',
      'Advanced filtering',
      'Wishlist management',
      'User profile settings',
    ],
    stack: ['React.js', 'JavaScript', 'HTML', 'CSS', 'REST APIs'],
    visual: 'marketplace',
    note: 'Client project built at Precious Infosystem Pvt. Ltd. Source code is not publicly available.',
  },
  {
    id: 'agent-system',
    title: 'AI Agent System',
    context: 'Personal project',
    kind: 'personal',
    status: 'in-progress',
    tags: ['AI', 'Full Stack'],
    summary: 'An ongoing personal project exploring AI agent systems built on modern LLM orchestration.',
    description:
      'A personal project to build an AI agent system end to end: a Next.js front end and a Python and FastAPI backend, with LangGraph and Azure OpenAI handling LLM orchestration. It is under active development, and I will add details here as it takes shape.',
    featuresLabel: 'Focus areas',
    features: ['LLM orchestration with LangGraph', 'Full-stack agent architecture'],
    stack: ['Next.js', 'Python', 'FastAPI', 'LangGraph', 'Azure OpenAI'],
    visual: 'agents',
    note: 'Work in progress. Features and write-up will be added as the project develops.',
  },
]
