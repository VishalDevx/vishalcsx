'use client'

import { useState } from 'react'
import { Check, Copy } from 'lucide-react'

export function CopyEmail({ email, className = '' }: { email: string; className?: string }) {
  const [copied, setCopied] = useState(false)

  async function copy() {
    try {
      await navigator.clipboard.writeText(email)
      setCopied(true)
      setTimeout(() => setCopied(false), 1800)
    } catch {
      window.location.href = `mailto:${email}`
    }
  }

  return (
    <button
      type="button"
      onClick={copy}
      className={`group inline-flex items-center gap-2 rounded-md border border-[var(--border-color)] bg-[var(--card-bg)] px-3 py-1.5 text-sm text-[var(--text-secondary)] transition-colors hover:border-[var(--border-hover)] hover:text-[var(--text-primary)] ${className}`}
    >
      <span>{email}</span>
      {copied ? (
        <Check size={14} className="text-[var(--success)]" aria-hidden />
      ) : (
        <Copy size={14} className="text-[var(--text-muted)] group-hover:text-[var(--text-primary)]" aria-hidden />
      )}
      <span className="sr-only" aria-live="polite">{copied ? 'Email copied to clipboard' : 'Copy email'}</span>
    </button>
  )
}
