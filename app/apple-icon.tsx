import { ImageResponse } from 'next/og'

export const size = { width: 180, height: 180 }
export const contentType = 'image/png'

/** Home-screen icon for iOS. iOS rounds the corners itself, so the square stays square. */
export default function AppleIcon() {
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
          fontSize: 84,
          fontWeight: 700,
          letterSpacing: -3,
        }}
      >
        VS
      </div>
    ),
    size,
  )
}
