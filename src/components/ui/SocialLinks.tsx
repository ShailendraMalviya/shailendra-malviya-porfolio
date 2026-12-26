import { getSocialLinks } from '../../lib/links'
import { cn } from '../../lib/utils'
import { button } from './styles'

export function SocialLinks({ className, include }: { className?: string; include?: string[] }) {
  const items = getSocialLinks().filter((l) => !include || include.includes(l.id))
  if (items.length === 0) return null
  return (
    <ul className={cn('flex items-center gap-2', className)}>
      {items.map(({ id, label, href, icon: Icon, external }) => (
        <li key={id}>
          <a
            href={href}
            aria-label={label}
            title={label}
            className={cn(button.icon, 'size-10 hover:-translate-y-0.5')}
            {...(external ? { target: '_blank', rel: 'noreferrer noopener' } : {})}
          >
            <Icon className="size-[18px]" />
          </a>
        </li>
      ))}
    </ul>
  )
}
