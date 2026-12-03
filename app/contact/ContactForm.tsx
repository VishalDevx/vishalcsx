'use client'

import { useState } from 'react'
import { CheckCircle2, Loader2, Send } from 'lucide-react'

type Status = 'idle' | 'sending' | 'sent' | 'error'

const fieldClass =
  'w-full rounded-lg border border-[var(--border-color)] bg-[var(--bg-primary)] px-3 text-[15px] text-[var(--text-primary)] outline-none transition-colors placeholder:text-[var(--text-muted)] focus:border-[var(--accent)]'

export function ContactForm({ email }: { email: string }) {
  const [status, setStatus] = useState<Status>('idle')
  const [draft, setDraft] = useState({ name: '', email: '', message: '' })

  async function handleSubmit(e: React.FormEvent<HTMLFormElement>) {
    e.preventDefault()
    const form = e.currentTarget
    const data = new FormData(form)
    const payload = {
      name: String(data.get('name') ?? ''),
      email: String(data.get('email') ?? ''),
      message: String(data.get('message') ?? ''),
    }
    setDraft(payload)
    setStatus('sending')

    try {
      const res = await fetch('/api/contact', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(payload),
      })
      if (!res.ok) throw new Error('Request failed')
      setStatus('sent')
      setDraft({ name: '', email: '', message: '' })
      form.reset()
    } catch {
      setStatus('error')
    }
  }

  if (status === 'sent') {
    return (
      <div className="rounded-xl border border-[var(--border-color)] p-8" role="status">
        <CheckCircle2 size={22} className="text-[var(--success)]" />
        <h2 className="mt-4 text-lg font-semibold text-[var(--text-primary)]">Message sent</h2>
        <p className="mt-1 text-sm text-[var(--text-secondary)]">Thanks for reaching out. I usually reply within a day.</p>
        <button type="button" onClick={() => setStatus('idle')} className="mt-6 text-sm text-[var(--text-secondary)] underline underline-offset-4 hover:text-[var(--text-primary)]">
          Send another message
        </button>
      </div>
    )
  }

  const mailto = `mailto:${email}?subject=${encodeURIComponent(`Hello from ${draft.name || 'your portfolio'}`)}&body=${encodeURIComponent(
    `${draft.message}\n\n— ${draft.name} (${draft.email})`,
  )}`

  return (
    <form onSubmit={handleSubmit} className="space-y-5">
      <div className="grid gap-5 sm:grid-cols-2">
        <label className="block">
          <span className="mb-1.5 block text-sm text-[var(--text-secondary)]">Name</span>
          <input name="name" type="text" required autoComplete="name" defaultValue={draft.name} className={`${fieldClass} h-11`} />
        </label>
        <label className="block">
          <span className="mb-1.5 block text-sm text-[var(--text-secondary)]">Email</span>
          <input name="email" type="email" required autoComplete="email" defaultValue={draft.email} className={`${fieldClass} h-11`} />
        </label>
      </div>
      <label className="block">
        <span className="mb-1.5 block text-sm text-[var(--text-secondary)]">Message</span>
        <textarea
          name="message"
          required
          rows={6}
          defaultValue={draft.message}
          placeholder="What are you working on?"
          className={`${fieldClass} resize-y py-2.5 leading-6`}
        />
      </label>

      {status === 'error' && (
        <p className="rounded-lg border border-[var(--border-color)] bg-[var(--bg-secondary)] p-3 text-sm text-[var(--text-secondary)]" role="alert">
          The message couldn&apos;t be sent from here.{' '}
          <a href={mailto} className="link">Send it by email instead</a>. Your text is already filled in.
        </p>
      )}

      <button type="submit" disabled={status === 'sending'} className="btn-primary">
        {status === 'sending' ? <Loader2 size={15} className="animate-spin" /> : <Send size={15} />}
        {status === 'sending' ? 'Sending…' : 'Send message'}
      </button>
    </form>
  )
}
