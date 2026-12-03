import { FaGithub, FaLinkedin, FaXTwitter } from 'react-icons/fa6'
import { Mail } from 'lucide-react'
import type { SocialLink } from '@/lib/profile'

const ICONS: Record<string, React.ComponentType<{ size?: number }>> = {
  github: FaGithub,
  linkedin: FaLinkedin,
  twitter: FaXTwitter,
  x: FaXTwitter,
  email: Mail,
}

export function SocialLinks({ links, size = 18, className = '' }: { links: SocialLink[]; size?: number; className?: string }) {
  return (
    <ul className={`flex items-center gap-1 ${className}`}>
      {links.map((link) => {
        const Icon = ICONS[link.platform]
        if (!Icon) return null
        const external = !link.url.startsWith('mailto:')
        return (
          <li key={link.platform}>
            <a
              href={link.url}
              aria-label={link.label}
              title={link.label}
              {...(external ? { target: '_blank', rel: 'noopener noreferrer' } : {})}
              className="inline-flex h-9 w-9 items-center justify-center rounded-md text-[var(--text-muted)] transition-colors hover:bg-[var(--bg-secondary)] hover:text-[var(--text-primary)]"
            >
              <Icon size={size} />
            </a>
          </li>
        )
      })}
    </ul>
  )
}
