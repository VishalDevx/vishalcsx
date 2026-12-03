'use client'

import { useEffect, useState } from 'react'

/** Live clock in the given IANA timezone, e.g. "3:42 PM IST". Renders nothing until mounted to avoid hydration mismatch. */
export function LocalTime({ timeZone = 'Asia/Kolkata' }: { timeZone?: string }) {
  const [now, setNow] = useState<Date | null>(null)

  useEffect(() => {
    setNow(new Date())
    const id = setInterval(() => setNow(new Date()), 15_000)
    return () => clearInterval(id)
  }, [])

  if (!now) return <span className="inline-block w-[4.5rem]" aria-hidden />

  const time = now.toLocaleTimeString('en-US', { hour: 'numeric', minute: '2-digit', timeZone, timeZoneName: 'short' })
  // en-US renders IST as "GMT+5:30"; show the familiar abbreviation instead.
  return <time dateTime={now.toISOString()}>{time.replace('GMT+5:30', 'IST')}</time>
}
