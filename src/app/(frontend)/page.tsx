import React from 'react'
import Link from 'next/link'
import { getPayload } from 'payload'
import type { Metadata } from 'next'

import config from '@payload-config'
import type { Media, Post } from '@/payload-types'
import { personSchema, websiteSchema } from '@/lib/jsonld'

const SITE_URL = process.env.NEXT_PUBLIC_SITE_URL ?? 'https://castroai.com'

export const metadata: Metadata = {
  title: 'Steve Castro',
  description:
    'Software, hardware, and networking engineer. Writing about building things — systems, products, and ideas.',
  metadataBase: new URL(SITE_URL),
  alternates: { canonical: '/' },
  openGraph: {
    type: 'website',
    url: SITE_URL,
    title: 'Steve Castro',
    description:
      'Software, hardware, and networking engineer. Writing about building things.',
    siteName: 'Steve Castro',
  },
  twitter: { card: 'summary_large_image' },
}

export const revalidate = 60

export default async function HomePage() {
  let recentPosts: Post[] = []
  try {
    const payload = await getPayload({ config })
    const result = await payload.find({
      collection: 'posts',
      where: { status: { equals: 'published' } },
      sort: '-publishedAt',
      limit: 3,
      depth: 1,
    })
    recentPosts = result.docs
  } catch {
    // DB unavailable at build time; will be populated at runtime via ISR
  }

  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(personSchema()) }}
      />
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(websiteSchema()) }}
      />

      <section className="hero">
        <p className="hero__eyebrow">Engineer · Builder · Thinker</p>
        <h1 className="hero__title">Steve Castro</h1>
        <p className="hero__sub">
          Software, hardware, and networking — writing about the intersection of technology and
          craft. Blog posts, videos, and a newsletter.
        </p>
        <Link href="/blog" className="hero__cta">
          Read the blog →
        </Link>
      </section>

      {recentPosts.length > 0 && (
        <section className="section">
          <h2 className="section-title">Recent posts</h2>
          <div className="post-grid">
            {recentPosts.map((post) => (
              <PostCard key={post.id} post={post} />
            ))}
          </div>
        </section>
      )}
    </>
  )
}

function PostCard({ post }: { post: Post }) {
  const coverImage = post.coverImage && typeof post.coverImage !== 'number' ? post.coverImage : null
  const cardImage = coverImage?.sizes?.card ?? coverImage

  const date = post.publishedAt
    ? new Date(post.publishedAt).toLocaleDateString('en-US', {
        year: 'numeric',
        month: 'long',
        day: 'numeric',
      })
    : null

  return (
    <Link href={`/blog/${post.slug ?? post.id}`} className="post-card">
      {cardImage?.url && (
        <div className="post-card__image">
          <img src={cardImage.url} alt={coverImage?.alt ?? ''} loading="lazy" />
        </div>
      )}
      <div className="post-card__body">
        {date && <p className="post-card__meta">{date}</p>}
        <h3 className="post-card__title">{post.title}</h3>
        {post.excerpt && <p className="post-card__excerpt">{post.excerpt}</p>}
        {post.tags && post.tags.length > 0 && (
          <div className="tags">
            {post.tags.map((t) => (
              <span key={t.id} className="tag">
                {t.tag}
              </span>
            ))}
          </div>
        )}
      </div>
    </Link>
  )
}
