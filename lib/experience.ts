import { readDataFile } from '@/lib/data'

export interface Job {
  company: string
  role: string
  location?: string
  type?: string
  /** ISO date, e.g. "2026-09-17". */
  start: string
  /** ISO date, or null while still working there. */
  end: string | null
  url?: string
  summary?: string
  highlights?: string[]
}

export function getExperience(): Job[] {
  const jobs = readDataFile<Job[]>('experience.json')
  return [...jobs].sort((a, b) => b.start.localeCompare(a.start))
}

export function formatMonth(iso: string): string {
  // Parse as UTC so the month never shifts with the server's timezone.
  return new Date(`${iso}T00:00:00Z`).toLocaleDateString('en-US', { month: 'short', year: 'numeric', timeZone: 'UTC' })
}

/** "3 mos", "1 yr", "2 yrs 4 mos" — whole months between two ISO dates. */
export function formatDuration(startIso: string, endIso: string): string {
  const start = new Date(`${startIso}T00:00:00Z`)
  const end = new Date(`${endIso}T00:00:00Z`)
  let months = (end.getUTCFullYear() - start.getUTCFullYear()) * 12 + (end.getUTCMonth() - start.getUTCMonth())
  if (end.getUTCDate() < start.getUTCDate()) months -= 1
  months = Math.max(1, months)
  const years = Math.floor(months / 12)
  const rest = months % 12
  const parts = []
  if (years) parts.push(`${years} yr${years > 1 ? 's' : ''}`)
  if (rest) parts.push(`${rest} mo${rest > 1 ? 's' : ''}`)
  return parts.join(' ')
}
