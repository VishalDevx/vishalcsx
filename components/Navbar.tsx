'use client'

import Link from 'next/link'
import { usePathname } from 'next/navigation'
import { FolderGit2, House, NotebookPen, Search, Send, User } from 'lucide-react'
import { ThemeToggle } from './ThemeToggle'
import { OPEN_COMMAND_MENU } from './CommandMenu'
import { ShortcutHint } from './ShortcutHint'

const openMenu = () => window.dispatchEvent(new Event(OPEN_COMMAND_MENU))

const NAV = [
  { label: 'Home', href: '/', icon: House },
  { label: 'Projects', href: '/projects', icon: FolderGit2 },
  { label: 'Writing', href: '/blog', icon: NotebookPen },
  { label: 'About', href: '/about', icon: User },
  { label: 'Contact', href: '/contact', icon: Send },
]

/**
 * Desktop: slim sticky sidebar on the left.
 * Mobile/tablet: floating icon bar pinned to the bottom of the screen.
 */
export function Navbar() {
  const pathname = usePathname()
  if (pathname.startsWith('/admin')) return null

  const isActive = (href: string) => (href === '/' ? pathname === '/' : pathname === href || pathname.startsWith(`${href}/`))

  return (
    <>
      <nav
        aria-label="Main"
        className="sticky top-0 hidden h-screen w-44 shrink-0 flex-col border-r border-[var(--border-subtle)] px-4 py-8 lg:flex"
      >
        <Link href="/" aria-label="Vishal Singh, home" className="mb-8 flex items-center gap-2.5 px-3">
          <span
            aria-hidden
            className="grid h-7 w-7 place-items-center rounded-lg bg-[var(--accent)] text-[11px] font-bold tracking-tight text-[var(--accent-contrast)] shadow-[inset_0_-2px_0_rgba(0,0,0,0.15)]"
          >
            VS
          </span>
          <span className="serif text-[19px] leading-none text-[var(--text-primary)]">Vishal Singh</span>
        </Link>
        <ul className="space-y-1">
          {NAV.map(({ label, href, icon: Icon }) => (
            <li key={href}>
              <Link
                href={href}
                aria-current={isActive(href) ? 'page' : undefined}
                className={`flex items-center justify-between rounded-md px-3 py-2 text-sm transition-colors hover:bg-[var(--bg-secondary)] hover:text-[var(--text-primary)] ${
                  isActive(href) ? 'bg-[var(--bg-secondary)] font-medium text-[var(--text-primary)]' : 'text-[var(--text-secondary)]'
                }`}
              >
                {label}
                <Icon size={16} strokeWidth={1.75} aria-hidden />
              </Link>
            </li>
          ))}
        </ul>
        <div className="mt-4 space-y-1 border-t border-[var(--border-subtle)] pt-4">
          <button
            type="button"
            onClick={openMenu}
            className="flex w-full items-center justify-between rounded-md px-3 py-2 text-sm text-[var(--text-secondary)] transition-colors hover:bg-[var(--bg-secondary)] hover:text-[var(--text-primary)]"
          >
            Search
            <ShortcutHint className="rounded border border-[var(--border-color)] px-1.5 font-mono text-[11px] text-[var(--text-muted)]" />
          </button>
          <div className="px-1">
            <ThemeToggle />
          </div>
        </div>
      </nav>

      <nav
        aria-label="Main"
        className="fixed inset-x-0 bottom-0 z-40 border-t border-[var(--border-subtle)] bg-[var(--bg-primary)]/90 pb-[env(safe-area-inset-bottom)] backdrop-blur-md lg:hidden"
      >
        <ul className="mx-auto flex h-14 max-w-md items-center justify-around px-1">
          {NAV.map(({ label, href, icon: Icon }) => (
            <li key={href}>
              <Link
                href={href}
                aria-label={label}
                title={label}
                aria-current={isActive(href) ? 'page' : undefined}
                className={`inline-flex h-10 w-10 items-center justify-center rounded-md transition-colors ${
                  isActive(href) ? 'bg-[var(--bg-secondary)] text-[var(--text-primary)]' : 'text-[var(--text-muted)] hover:text-[var(--text-primary)]'
                }`}
              >
                <Icon size={19} strokeWidth={1.75} aria-hidden />
              </Link>
            </li>
          ))}
          <li>
            <button
              type="button"
              onClick={openMenu}
              aria-label="Search"
              className="inline-flex h-10 w-10 items-center justify-center rounded-md text-[var(--text-muted)] hover:text-[var(--text-primary)]"
            >
              <Search size={19} strokeWidth={1.75} aria-hidden />
            </button>
          </li>
          <li>
            <ThemeToggle />
          </li>
        </ul>
      </nav>
    </>
  )
}
