import { ImageResponse } from 'next/og'

export const size = { width: 180, height: 180 }
export const contentType = 'image/png'

export default function AppleIcon() {
  return new ImageResponse(
    (
      <div
        style={{
          background: '#0B1220',
          width: 180,
          height: 180,
          borderRadius: 40,
          display: 'flex',
          alignItems: 'center',
          justifyContent: 'center',
          position: 'relative',
        }}
      >
        <span
          style={{
            color: '#E6EBF3',
            fontSize: 110,
            fontWeight: 700,
            fontFamily: 'sans-serif',
            lineHeight: 1,
          }}
        >
          C
        </span>
        <div
          style={{
            position: 'absolute',
            top: 28,
            right: 28,
            width: 32,
            height: 32,
            borderRadius: '50%',
            background: '#FF7A45',
          }}
        />
      </div>
    ),
    { ...size },
  )
}
