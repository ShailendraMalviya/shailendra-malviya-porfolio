/**
 * Core profile, contact links and site settings.
 *
 * This file is plain data (no React / icon imports) because it is also read by
 * `vite.config.ts` to generate the SEO, Open Graph and JSON-LD tags in index.html.
 *
 * ✏️  Fill in the empty values below before you deploy. Any link left empty is
 *     simply hidden on the site, so nothing ever points to a placeholder.
 */

export const site = {
  /** Public URL once deployed, without a trailing slash, e.g. 'https://shailendramalviya.vercel.app'.
   *  Used for canonical + social-preview (LinkedIn / WhatsApp / X) URLs. */
  url: 'https://shailendra-malviya.vercel.app',
}

export const links = {
  /** e.g. 'yourname@gmail.com' */
  email: 'shailendramalviya159@gmail.com',
  /** Optional, e.g. '+91 98765 43210' */
  phone: '',
  /** e.g. 'https://www.linkedin.com/in/your-handle' */
  linkedin: '',
  /** e.g. 'https://github.com/your-handle' */
  github: '',
  /** Put your PDF in /public and point to it, e.g. '/Shailendra-Malviya-Resume.pdf' */
  resume: '',
}

export const profile = {
  name: 'Shailendra Malviya',
  firstName: 'Shailendra',
  lastName: 'Malviya',
  initials: 'SM',
  /** Served from /public/images. Regenerate both sizes if you change the photo. */
  photo: {
    src: '/images/shailendra-malviya.webp',
    small: '/images/shailendra-malviya-256.webp',
    alt: 'Portrait of Shailendra Malviya in a navy suit and glasses',
  },
  title: 'Full Stack Developer',
  specialties: ['React.js', 'Next.js', 'TypeScript', 'Python', 'AI Integration'],
  location: 'Noida, Uttar Pradesh, India',
  city: 'Noida',
  shortLocation: 'Noida, India',
  timeZone: 'Asia/Kolkata',
  timeZoneLabel: 'IST (UTC+5:30)',
  experienceYears: 4,
  currentCompany: 'HROne',
  openTo: ['Full Stack Developer', 'Frontend Developer', 'React.js Developer'],
  education: {
    degree: 'B.Tech in Computer Science and Engineering',
    short: 'B.Tech, Computer Science & Engineering',
    cgpa: '8.61',
  },
  /** One-line pitch used in the hero and in meta descriptions. */
  tagline:
    'I build fast, intuitive web applications with React, Next.js and TypeScript, and add practical AI to them with Python, FastAPI and Azure OpenAI.',
  seoDescription:
    'Shailendra Malviya is a Full Stack Developer in Noida, India with 4 years of experience building scalable web applications with React.js, Next.js, TypeScript and Python, including AI-powered HR assistants built with Azure OpenAI, LangChain and LangGraph.',
  knowsAbout: [
    'React.js',
    'Next.js',
    'TypeScript',
    'JavaScript',
    'Python',
    'FastAPI',
    'REST APIs',
    'Azure OpenAI',
    'LangChain',
    'LangGraph',
    'AI Agents',
  ],
}
