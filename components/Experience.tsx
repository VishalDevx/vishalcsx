import { getExperience, formatMonth, formatDuration } from '@/lib/experience'

export function Experience() {
  const jobs = getExperience()
  if (jobs.length === 0) return null

  return (
    <ol className="relative space-y-8 border-l border-[var(--border-color)] pl-6">
      {jobs.map((job) => {
        const current = job.end === null
        const company = job.company.replace(/\s+Pvt\.?\s*Ltd\.?$/i, '')
        return (
          <li key={`${job.company}-${job.start}`} className="relative">
            {/* Timeline dot; the current role gets a soft pulse. */}
            <span
              aria-hidden
              className={`absolute -left-[29px] top-1.5 h-2.5 w-2.5 rounded-full border-2 border-[var(--bg-primary)] ${
                current ? 'bg-[var(--accent)] pulse-dot' : 'bg-[var(--border-hover)]'
              }`}
            />
            <div className="flex flex-wrap items-baseline justify-between gap-x-4 gap-y-1">
              <h3 className="text-[15px] font-medium text-[var(--text-primary)]">
                {job.role}
                {company && (
                  <>
                    <span className="font-normal text-[var(--text-muted)]"> at </span>
                    {job.url ? (
                      <a href={job.url} target="_blank" rel="noopener noreferrer" className="dotted">{company}</a>
                    ) : (
                      <span title={job.company}>{company}</span>
                    )}
                  </>
                )}
              </h3>
              <p className="text-sm tabular-nums text-[var(--text-muted)]">
                {formatMonth(job.start)} — {current ? <span className="text-[var(--accent-text)]">Present</span> : formatMonth(job.end!)}
                {/* Duration only for finished roles: pages are pre-built, so a running count would go stale. */}
                {!current && <span> · {formatDuration(job.start, job.end!)}</span>}
              </p>
            </div>
            <p className="mt-1 text-sm text-[var(--text-muted)]">
              {[job.type, job.location].filter(Boolean).join(' · ')}
            </p>
            {job.summary && <p className="mt-3 text-[15px] leading-7 text-[var(--text-secondary)]">{job.summary}</p>}
            {job.highlights && job.highlights.length > 0 && (
              <ul className="mt-3 list-disc space-y-1.5 pl-5 text-[15px] leading-7 text-[var(--text-secondary)] marker:text-[var(--text-muted)]">
                {job.highlights.map((h) => <li key={h}>{h}</li>)}
              </ul>
            )}
          </li>
        )
      })}
    </ol>
  )
}
