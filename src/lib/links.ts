import type { IconType } from 'react-icons'
import { LuGithub, LuLinkedin, LuMail, LuPhone } from 'react-icons/lu'
import { links } from '../data/site'

export type SocialLink = { id: string; label: string; href: string; icon: IconType; external: boolean }

/** Only the links that have been filled in `src/data/site.ts`. */
export function getSocialLinks(): SocialLink[] {
  const all: Array<SocialLink | false> = [
    !!links.linkedin && { id: 'linkedin', label: 'LinkedIn', href: links.linkedin, icon: LuLinkedin, external: true },
    !!links.github && { id: 'github', label: 'GitHub', href: links.github, icon: LuGithub, external: true },
    !!links.email && { id: 'email', label: 'Email', href: `mailto:${links.email}`, icon: LuMail, external: false },
    !!links.phone && {
      id: 'phone',
      label: 'Phone',
      href: `tel:${links.phone.replace(/\s+/g, '')}`,
      icon: LuPhone,
      external: false,
    },
  ]
  return all.filter((l): l is SocialLink => Boolean(l))
}
