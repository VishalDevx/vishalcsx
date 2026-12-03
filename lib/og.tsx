import { ImageResponse } from 'next/og'

export const OG_SIZE = { width: 1200, height: 630 }
export const OG_CONTENT_TYPE = 'image/png'

const ACCENT = '#4a5dfc'

/**
 * Shared 1200×630 social preview card (LinkedIn, X, WhatsApp, Slack…).
 * Uses the default bundled font so builds never depend on the network.
 */
export function ogCard({ eyebrow, title, subtitle }: { eyebrow: string; title: string; subtitle?: string }) {
  return new ImageResponse(
    (
      <div
        style={{
          width: '100%',
          height: '100%',
          display: 'flex',
          flexDirection: 'column',
          justifyContent: 'space-between',
          padding: '72px 80px',
          background: '#fafafa',
          color: '#111114',
        }}
      >
        <div style={{ display: 'flex', alignItems: 'center', gap: 20 }}>
          <div
            style={{
              width: 64,
              height: 64,
              borderRadius: 16,
              background: ACCENT,
              color: '#fff',
              display: 'flex',
              alignItems: 'center',
              justifyContent: 'center',
              fontSize: 30,
              fontWeight: 700,
              letterSpacing: -1,
            }}
          >
            VS
          </div>
          <div style={{ display: 'flex', flexDirection: 'column' }}>
            <div style={{ fontSize: 28, fontWeight: 600 }}>Vishal Singh</div>
            <div style={{ fontSize: 22, color: '#80808b' }}>vishalcsx.dev</div>
          </div>
        </div>

        <div style={{ display: 'flex', flexDirection: 'column', gap: 20 }}>
          <div style={{ fontSize: 24, color: ACCENT, textTransform: 'uppercase', letterSpacing: 3, fontWeight: 600 }}>{eyebrow}</div>
          <div style={{ fontSize: title.length > 60 ? 56 : 68, fontWeight: 700, lineHeight: 1.1, letterSpacing: -2, maxWidth: 1040 }}>
            {title}
          </div>
          {subtitle && (
            <div style={{ fontSize: 28, color: '#4b4b55', lineHeight: 1.4, maxWidth: 1000 }}>
              {subtitle.length > 140 ? `${subtitle.slice(0, 137)}…` : subtitle}
            </div>
          )}
        </div>

        <div style={{ display: 'flex', height: 8, width: 160, borderRadius: 4, background: ACCENT }} />
      </div>
    ),
    OG_SIZE,
  )
}
