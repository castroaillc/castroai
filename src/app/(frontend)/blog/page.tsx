import React from 'react'
import Link from 'next/link'
import { getPayload } from 'payload'
import type { Metadata } from 'next'

import config from '@payload-config'
import type { Post } from '@/payload-types'

export const metadata: Metadata = {
  title: 'Blog',
  description:
    'Writing from Steve Castro on software, hardware, networking, and the craft of building things.',
}

export const revalidate = 60

export default async function BlogPage() {
  let posts: Post[] = []
  try {
    const payload = await getPayload({ config })
    const result = await payload.find({
      collection: 'posts',
      where: { status: { equals: 'published' } },
      sort: '-publishedAt',
      limit: 50,
      depth: 0,
    })
    posts = result.docs
  } catch {
    // DB unavailable at build time
  }

  return (
    <>
      <div className="page-header">
        <h1 className="page-header__title">Blog</h1>
        <p className="page-header__sub">
          Writing on software, hardware, networking, and building things.
        </p>
      </div>

      {posts.length === 0 ? (
        <p className="empty-state">No posts yet. Check back soon.</p>
      ) : (
        <ul className="post-list">
          {posts.map((post) => {
            const date = post.publishedAt
              ? new Date(post.publishedAt).toLocaleDateString('en-US', {
                  year: 'numeric',
                  month: 'long',
                  day: 'numeric',
                })
              : null

            return (
              <li key={post.id} className="post-list__item">
                {date && <p className="post-list__date">{date}</p>}
                <h2 className="post-list__title">
                  <Link href={`/blog/${post.slug ?? post.id}`}>{post.title}</Link>
                </h2>
                {post.excerpt && <p className="post-list__excerpt">{post.excerpt}</p>}
                {post.tags && post.tags.length > 0 && (
                  <div className="tags" style={{ marginTop: '0.75rem' }}>
                    {post.tags.map((t) => (
                      <span key={t.id} className="tag">
                        {t.tag}
                      </span>
                    ))}
                  </div>
                )}
              </li>
            )
          })}
        </ul>
      )}
    </>
  )
}
