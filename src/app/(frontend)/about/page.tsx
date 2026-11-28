import React from 'react'
import { getPayload } from 'payload'
import { RichText } from '@payloadcms/richtext-lexical/react'
import type { Metadata } from 'next'

import config from '@payload-config'
import type { Page } from '@/payload-types'

export const metadata: Metadata = {
  title: 'About',
  description:
    'Steve Castro is a software, hardware, and networking engineer writing about building things.',
}

export const revalidate = 3600

export default async function AboutPage() {
  let page: Page | null = null
  try {
    const payload = await getPayload({ config })
    const { docs } = await payload.find({
      collection: 'pages',
      where: {
        and: [{ slug: { equals: 'about' } }, { status: { equals: 'published' } }],
      },
      depth: 1,
      limit: 1,
    })
    page = docs[0] ?? null
  } catch {
    // DB unavailable at build time
  }

  return (
    <div className="page-header" style={{ paddingBottom: 0 }}>
      <h1 className="page-header__title">About</h1>

      {page ? (
        <div className="prose" style={{ marginTop: '2rem' }}>
          {page.layout?.map((block) => {
            if (block.blockType === 'richTextBlock' && block.content) {
              return <RichText key={block.id} data={block.content} />
            }
            return null
          })}
        </div>
      ) : (
        <div className="prose" style={{ marginTop: '2rem' }}>
          <p>
            I&apos;m Steve Castro — a software, hardware, and networking engineer interested in
            how systems work and how to build them well.
          </p>
          <p>
            This site is where I think out loud: through blog posts, a newsletter, and video
            companions to longer pieces. Everything links back here.
          </p>
          <p>
            To update this page, create a <strong>Page</strong> in the{' '}
            <a href="/admin">admin panel</a> with the slug <code>about</code> and set it to
            published.
          </p>
        </div>
      )}
    </div>
  )
}
