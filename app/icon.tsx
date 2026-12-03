import { ImageResponse } from 'next/og'

export const size = { width: 64, height: 64 }
export const contentType = 'image/png'

/** "VS" monogram favicon in the site accent colour. */
export default function Icon() {
  return new ImageResponse(
    (
      <div
        style={{
          width: '100%',
          height: '100%',
          display: 'flex',
          alignItems: 'center',
          justifyContent: 'center',
          background: '#4a5dfc',
          color: '#fff',
          borderRadius: 14,
          fontSize: 30,
          fontWeight: 700,
          letterSpacing: -1,
        }}
      >
        VS
      </div>
    ),
    size,
  )
}
