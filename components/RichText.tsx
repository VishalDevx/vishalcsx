import Link from 'next/link'

/** Renders plain text with `[label](href)` links as dotted-underline links. */
export function RichText({ text }: { text: string }) {
  const parts: React.ReactNode[] = []
  const re = /\[([^\]]+)\]\(([^)\s]+)\)/g
  let last = 0
  let match: RegExpExecArray | null
  while ((match = re.exec(text))) {
    if (match.index > last) parts.push(text.slice(last, match.index))
    const [, label, href] = match
    const external = /^https?:\/\//.test(href)
    parts.push(
      external ? (
        <a key={match.index} href={href} target="_blank" rel="noopener noreferrer" className="dotted">{label}</a>
      ) : (
        <Link key={match.index} href={href} className="dotted">{label}</Link>
      ),
    )
    last = match.index + match[0].length
  }
  if (last < text.length) parts.push(text.slice(last))
  return <>{parts}</>
}

/** Renders `text` with each phrase in `highlights` in the accent colour. */
export function Highlight({ text, highlights = [] }: { text: string; highlights?: string[] }) {
  const phrases = highlights.filter(Boolean)
  if (phrases.length === 0) return <>{text}</>
  const escaped = phrases.map((p) => p.replace(/[.*+?^${}()|[\]\\]/g, '\\$&'))
  const pieces = text.split(new RegExp(`(${escaped.join('|')})`, 'g'))
  return (
    <>
      {pieces.map((piece, i) =>
        phrases.includes(piece) ? (
          <span key={i} className="hl text-[var(--accent)]">{piece}</span>
        ) : (
          piece
        ),
      )}
    </>
  )
}
