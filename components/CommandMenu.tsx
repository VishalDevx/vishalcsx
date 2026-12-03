'use client'

import { useCallback, useEffect, useMemo, useRef, useState } from 'react'
import { useRouter } from 'next/navigation'
import { useTheme } from 'next-themes'
import { ArrowUpRight, Copy, CornerDownLeft, FileText, FolderGit2, Moon, NotebookPen, Search, SquareArrowOutUpRight } from 'lucide-react'

export interface CommandLink {
  group: 'Pages' | 'Projects' | 'Writing'
  label: string
  href: string
}

interface Command {
  id: string
  group: string
  label: string
  icon: React.ComponentType<{ size?: number; className?: string }>
  run: () => void
}

export const OPEN_COMMAND_MENU = 'open-command-menu'

/** ⌘K / Ctrl+K palette: jump to any page, project or post, or run a quick action. */
export function CommandMenu({ links, email, resumeUrl, githubUrl }: { links: CommandLink[]; email: string; resumeUrl: string; githubUrl: string }) {
  const router = useRouter()
  const { resolvedTheme, setTheme } = useTheme()
  const [open, setOpen] = useState(false)
  const [query, setQuery] = useState('')
  const [index, setIndex] = useState(0)
  const [toast, setToast] = useState('')
  const inputRef = useRef<HTMLInputElement>(null)
  const listRef = useRef<HTMLUListElement>(null)

  const close = useCallback(() => {
    setOpen(false)
    setQuery('')
    setIndex(0)
  }, [])

  const commands = useMemo<Command[]>(() => {
    const groupIcon = { Pages: FileText, Projects: FolderGit2, Writing: NotebookPen } as const
    const nav: Command[] = links.map((l) => ({
      id: `${l.group}:${l.href}`,
      group: l.group,
      label: l.label,
      icon: groupIcon[l.group],
      run: () => router.push(l.href),
    }))
    const actions: Command[] = [
      {
        id: 'copy-email',
        group: 'Actions',
        label: 'Copy email address',
        icon: Copy,
        run: () => {
          navigator.clipboard?.writeText(email).then(() => {
            setToast('Email copied')
            setTimeout(() => setToast(''), 1600)
          })
        },
      },
      {
        id: 'theme',
        group: 'Actions',
        label: resolvedTheme === 'dark' ? 'Switch to light theme' : 'Switch to dark theme',
        icon: Moon,
        run: () => setTheme(resolvedTheme === 'dark' ? 'light' : 'dark'),
      },
      { id: 'resume', group: 'Actions', label: 'Open résumé (PDF)', icon: SquareArrowOutUpRight, run: () => window.open(resumeUrl, '_blank') },
      { id: 'github', group: 'Actions', label: 'Open GitHub profile', icon: ArrowUpRight, run: () => window.open(githubUrl, '_blank', 'noopener') },
    ]
    return [...nav, ...actions]
  }, [links, email, resumeUrl, githubUrl, resolvedTheme, router, setTheme])

  const results = useMemo(() => {
    const q = query.trim().toLowerCase()
    if (!q) return commands
    return commands.filter((c) => `${c.label} ${c.group}`.toLowerCase().includes(q))
  }, [commands, query])

  // Global shortcut + custom event from the nav buttons.
  useEffect(() => {
    const onKey = (e: KeyboardEvent) => {
      if ((e.metaKey || e.ctrlKey) && e.key.toLowerCase() === 'k') {
        e.preventDefault()
        setOpen((o) => !o)
      }
    }
    const onOpen = () => setOpen(true)
    window.addEventListener('keydown', onKey)
    window.addEventListener(OPEN_COMMAND_MENU, onOpen)
    return () => {
      window.removeEventListener('keydown', onKey)
      window.removeEventListener(OPEN_COMMAND_MENU, onOpen)
    }
  }, [])

  useEffect(() => {
    if (!open) return
    inputRef.current?.focus()
    const prev = document.body.style.overflow
    document.body.style.overflow = 'hidden'
    return () => {
      document.body.style.overflow = prev
    }
  }, [open])

  useEffect(() => setIndex(0), [query])

  useEffect(() => {
    listRef.current?.querySelector<HTMLElement>(`[data-index="${index}"]`)?.scrollIntoView({ block: 'nearest' })
  }, [index])

  function choose(cmd: Command | undefined) {
    if (!cmd) return
    close()
    cmd.run()
  }

  function onKeyDown(e: React.KeyboardEvent) {
    if (e.key === 'ArrowDown') {
      e.preventDefault()
      setIndex((i) => Math.min(i + 1, results.length - 1))
    } else if (e.key === 'ArrowUp') {
      e.preventDefault()
      setIndex((i) => Math.max(i - 1, 0))
    } else if (e.key === 'Enter') {
      e.preventDefault()
      choose(results[index])
    } else if (e.key === 'Escape') {
      e.preventDefault()
      close()
    }
  }

  let lastGroup = ''

  return (
    <>
      {toast && (
        <div role="status" className="fixed bottom-20 left-1/2 z-[60] -translate-x-1/2 rounded-md bg-[var(--btn-bg)] px-3 py-1.5 text-sm text-[var(--btn-text)] shadow-lg lg:bottom-8">
          {toast}
        </div>
      )}
      {open && (
        <div className="fixed inset-0 z-[60] flex items-start justify-center bg-black/30 px-4 pt-[12vh] backdrop-blur-[2px]" onMouseDown={close}>
          <div
            role="dialog"
            aria-modal="true"
            aria-label="Command menu"
            onMouseDown={(e) => e.stopPropagation()}
            className="cmd-enter w-full max-w-lg overflow-hidden rounded-xl border border-[var(--border-color)] bg-[var(--card-bg)] shadow-2xl"
          >
            <div className="flex items-center gap-3 border-b border-[var(--border-color)] px-4">
              <Search size={16} className="shrink-0 text-[var(--text-muted)]" aria-hidden />
              <input
                ref={inputRef}
                value={query}
                onChange={(e) => setQuery(e.target.value)}
                onKeyDown={onKeyDown}
                placeholder="Search pages, projects, posts…"
                aria-label="Search"
                aria-controls="cmd-results"
                aria-activedescendant={results[index] ? `cmd-${index}` : undefined}
                className="h-12 w-full bg-transparent text-[15px] text-[var(--text-primary)] outline-none placeholder:text-[var(--text-muted)]"
              />
              <kbd className="hidden rounded border border-[var(--border-color)] px-1.5 py-0.5 font-mono text-[11px] text-[var(--text-muted)] sm:inline">esc</kbd>
            </div>

            <ul id="cmd-results" ref={listRef} role="listbox" className="max-h-[min(60vh,24rem)] overflow-y-auto p-2">
              {results.length === 0 && <li className="px-3 py-8 text-center text-sm text-[var(--text-muted)]">No results for “{query}”</li>}
              {results.map((cmd, i) => {
                const header = cmd.group !== lastGroup ? cmd.group : null
                lastGroup = cmd.group
                const Icon = cmd.icon
                return (
                  <li key={cmd.id} role="presentation">
                    {header && <p className="label px-3 pb-1.5 pt-3 text-[11px]">{header}</p>}
                    <div
                      id={`cmd-${i}`}
                      role="option"
                      aria-selected={i === index}
                      data-index={i}
                      onMouseMove={() => setIndex(i)}
                      onClick={() => choose(cmd)}
                      className={`flex cursor-pointer items-center gap-3 rounded-md px-3 py-2 text-sm ${
                        i === index ? 'bg-[var(--bg-secondary)] text-[var(--text-primary)]' : 'text-[var(--text-secondary)]'
                      }`}
                    >
                      <Icon size={15} className="shrink-0 text-[var(--text-muted)]" />
                      <span className="truncate">{cmd.label}</span>
                      {i === index && <CornerDownLeft size={13} className="ml-auto shrink-0 text-[var(--text-muted)]" aria-hidden />}
                    </div>
                  </li>
                )
              })}
            </ul>
          </div>
        </div>
      )}
    </>
  )
}
