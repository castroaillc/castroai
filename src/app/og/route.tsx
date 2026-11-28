import { ImageResponse } from 'next/og'
import type { NextRequest } from 'next/server'

export const runtime = 'edge'

const C = {
  bg: '#0B1220',
  fg: '#E6EBF3',
  signal: '#FF7A45',
  blueprint: '#6E9BFF',
  muted: '#9AA6BC',
  border: '#22304A',
  tagBg: 'rgba(110,155,255,0.1)',
  tagBorder: 'rgba(110,155,255,0.22)',
}

// Module-level cache survives within a warm edge instance.
let fontCache: { name: string; data: ArrayBuffer; weight: 500 | 700; style: 'normal' }[] | null = null

async function loadFonts() {
  if (fontCache) return fontCache

  try {
    const css = await fetch(
      'https://fonts.googleapis.com/css2?family=Space+Grotesk:wght@500;700',
      {
        headers: {
          'User-Agent':
            'Mozilla/5.0 (Macintosh; Intel Mac OS X 10_15_7) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/120.0.0.0 Safari/537.36',
        },
      },
    ).then((r) => r.text())

    // Extract one URL per weight from @font-face blocks
    const weightMap: Record<number, string> = {}
    for (const block of css.split('@font-face').slice(1)) {
      const w = block.match(/font-weight:\s*(\d+)/)?.[1]
      const url = block.match(/url\((https:\/\/fonts\.gstatic\.com[^)]+)\)/)?.[1]
      if (w && url) weightMap[parseInt(w)] = url
    }

    const entries = await Promise.all(
      (Object.entries(weightMap) as [string, string][]).map(async ([w, url]) => ({
        name: 'Space Grotesk',
        data: await fetch(url).then((r) => r.arrayBuffer()),
        weight: parseInt(w) as 500 | 700,
        style: 'normal' as const,
      })),
    )

    fontCache = entries
    return entries
  } catch {
    return []
  }
}

export async function GET(req: NextRequest) {
  const { searchParams } = req.nextUrl
  const title = searchParams.get('title') ?? 'Steven Castro'
  const tags = searchParams
    .get('tags')
    ?.split(',')
    .map((t) => t.trim())
    .filter(Boolean) ?? []

  const fonts = await loadFonts()
  const hasFont = fonts.length > 0
  const ff = hasFont ? 'Space Grotesk, sans-serif' : 'sans-serif'

  // Responsive title size
  const titleSize = title.length > 60 ? 46 : title.length > 40 ? 54 : title.length > 25 ? 62 : 72

  return new ImageResponse(
    (
      <div
        style={{
          width: 1200,
          height: 630,
          background: C.bg,
          display: 'flex',
          flexDirection: 'column',
          padding: '56px 64px 52px',
          fontFamily: ff,
          position: 'relative',
        }}
      >
        {/* Top accent bar */}
        <div
          style={{
            position: 'absolute',
            top: 0,
            left: 0,
            right: 0,
            height: 5,
            background: `linear-gradient(90deg, ${C.signal} 0%, ${C.blueprint} 100%)`,
          }}
        />

        {/* Background grid dots */}
        <div
          style={{
            position: 'absolute',
            inset: 0,
            backgroundImage: `radial-gradient(circle, ${C.border} 1.2px, transparent 1.2px)`,
            backgroundSize: '36px 36px',
            opacity: 0.6,
          }}
        />

        {/* Logo */}
        <div style={{ display: 'flex', alignItems: 'center', zIndex: 1 }}>
          <span style={{ color: C.fg, fontSize: 24, fontWeight: 700, letterSpacing: '-0.3px' }}>
            Castro
          </span>
          <span style={{ color: C.signal, fontSize: 24, fontWeight: 500, marginLeft: 3 }}>AI</span>
        </div>

        {/* Content — pushed to bottom */}
        <div
          style={{
            display: 'flex',
            flexDirection: 'column',
            marginTop: 'auto',
            gap: 20,
            zIndex: 1,
          }}
        >
          {/* Title */}
          <div
            style={{
              color: C.fg,
              fontSize: titleSize,
              fontWeight: 700,
              letterSpacing: '-1.5px',
              lineHeight: 1.08,
              maxWidth: 1000,
            }}
          >
            {title}
          </div>

          {/* Tags */}
          {tags.length > 0 && (
            <div style={{ display: 'flex', gap: 10, flexWrap: 'wrap' }}>
              {tags.slice(0, 5).map((tag) => (
                <div
                  key={tag}
                  style={{
                    background: C.tagBg,
                    color: C.blueprint,
                    padding: '7px 15px',
                    borderRadius: 8,
                    fontSize: 18,
                    fontWeight: 500,
                    border: `1px solid ${C.tagBorder}`,
                  }}
                >
                  {tag}
                </div>
              ))}
            </div>
          )}

          {/* Footer rule */}
          <div
            style={{
              display: 'flex',
              alignItems: 'center',
              justifyContent: 'space-between',
              borderTop: `1px solid ${C.border}`,
              paddingTop: 18,
              marginTop: 2,
            }}
          >
            <span style={{ color: C.muted, fontSize: 19, fontWeight: 500 }}>Steven Castro</span>
            <span style={{ color: C.muted, fontSize: 19 }}>castroai.com</span>
          </div>
        </div>
      </div>
    ),
    { width: 1200, height: 630, fonts },
  )
}
