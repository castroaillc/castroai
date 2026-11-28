import { getPayload } from 'payload'
import { NextResponse } from 'next/server'

import config from '@payload-config'

const SITE_URL = process.env.NEXT_PUBLIC_SITE_URL ?? 'https://castroai.com'

export const revalidate = 3600

export async function GET() {
  let posts: { slug?: string | null; title: string; excerpt?: string | null }[] = []
  try {
    const payload = await getPayload({ config })
    const result = await payload.find({
      collection: 'posts',
      where: { status: { equals: 'published' } },
      select: { slug: true, title: true, excerpt: true, publishedAt: true },
      sort: '-publishedAt',
      limit: 1000,
      depth: 0,
    })
    posts = result.docs
  } catch {
    // DB unavailable
  }

  const lines: string[] = [
    `# ${SITE_URL}`,
    '',
    '> Steve Castro — software, hardware, and networking engineer.',
    '> Blog posts, newsletter, and video companions.',
    '',
    '## Blog posts',
    '',
  ]

  for (const post of posts) {
    if (!post.slug) continue
    lines.push(`- [${post.title}](${SITE_URL}/blog/${post.slug})`)
    if (post.excerpt) lines.push(`  > ${post.excerpt}`)
  }

  if (posts.length === 0) {
    lines.push('No posts published yet.')
  }

  return new NextResponse(lines.join('\n'), {
    headers: {
      'Content-Type': 'text/plain; charset=utf-8',
      'Cache-Control': 'public, s-maxage=3600, stale-while-revalidate=86400',
    },
  })
}
