'use client'

import { useEffect } from 'react'

const COPY_ICON =
  '<svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><rect width="14" height="14" x="8" y="8" rx="2"/><path d="M4 16c-1.1 0-2-.9-2-2V4c0-1.1.9-2 2-2h10c1.1 0 2 .9 2 2"/></svg>'
const CHECK_ICON =
  '<svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M20 6 9 17l-5-5"/></svg>'

/** Adds a "copy" button to every <pre> block inside the element with the given id. */
export function CodeCopy({ containerId }: { containerId: string }) {
  useEffect(() => {
    const root = document.getElementById(containerId)
    if (!root) return
    const buttons: HTMLButtonElement[] = []

    root.querySelectorAll('pre').forEach((pre) => {
      if (pre.querySelector('.code-copy')) return
      const button = document.createElement('button')
      button.type = 'button'
      button.className = 'code-copy'
      button.setAttribute('aria-label', 'Copy code')
      button.innerHTML = COPY_ICON
      button.addEventListener('click', async () => {
        const code = pre.querySelector('code')?.innerText ?? pre.innerText
        try {
          await navigator.clipboard.writeText(code)
          button.innerHTML = CHECK_ICON
          button.setAttribute('aria-label', 'Copied')
          setTimeout(() => {
            button.innerHTML = COPY_ICON
            button.setAttribute('aria-label', 'Copy code')
          }, 1600)
        } catch {
          /* clipboard blocked — leave the button as is */
        }
      })
      pre.appendChild(button)
      buttons.push(button)
    })

    return () => buttons.forEach((b) => b.remove())
  }, [containerId])

  return null
}
