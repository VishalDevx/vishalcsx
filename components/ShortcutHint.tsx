'use client'

import { useEffect, useState } from 'react'

/** "⌘K" on Apple devices, "Ctrl K" elsewhere. Renders Ctrl K until mounted to keep hydration stable. */
export function ShortcutHint({ className }: { className?: string }) {
  const [mac, setMac] = useState(false)
  useEffect(() => {
    setMac(/Mac|iPhone|iPad|iPod/i.test(navigator.platform || navigator.userAgent))
  }, [])
  return <kbd className={className}>{mac ? '⌘K' : 'Ctrl K'}</kbd>
}
