import React from 'react'
import Link from 'next/link'
import { getPayload } from 'payload'
import { notFound } from 'next/navigation'
import { RichText } from '@payloadcms/richtext-lexical/react'
import type { Metadata } from 'next'

import config from '@payload-config'
import type { Media } from '@/payload-types'
import { blogPostingSchema, breadcrumbSchema, videoObjectSchema } from '@/lib/jsonld'

const SITE_URL = process.env.NEXT_PUBLIC_SITE_URL ?? 'https://castroai.com'

export const revalidate = 60

type Params = Promise<{ slug: string }>

export async function generateStaticParams() {
  try {
    const payload = await getPayload({ config })
    const { docs } = await payload.find({
      collection: 'posts',
      where: { status: { equals: 'published' } },
      select: { slug: true },
      limit: 1000,
      depth: 0,
    })
    return docs
      .filter((p) => p.slug)
      .map((p) => ({ slug: p.slug as string }))
  } catch {
    return []
  }
}

export async function generateMetadata({ params }: { params: Params }): Promise<Metadata> {
  const { slug } = await params
  try {
    const payload = await getPayload({ config })
    const { docs } = await payload.find({
      collection: 'posts',
      where: {
        and: [{ slug: { equals: slug } }, { status: { equals: 'published' } }],
      },
      depth: 1,
      limit: 1,
    })
    const post = docs[0]
    if (!post) return { title: 'Post not found' }

    const ogImage =
      post.seo?.ogImage && typeof post.seo.ogImage !== 'number'
        ? (post.seo.ogImage as Media)
        : post.coverImage && typeof post.coverImage !== 'number'
          ? (post.coverImage as Media)
          : null

    const ogTitle = post.seo?.metaTitle ?? post.title
    const ogDesc = post.seo?.metaDescription ?? post.excerpt ?? undefined
    const tagList = (post.tags ?? []).map((t) => t.tag).join(',')
    const dynamicOgUrl = `${SITE_URL}/og?title=${encodeURIComponent(ogTitle)}&tags=${encodeURIComponent(tagList)}`
    const ogImageUrl = ogImage?.url ?? dynamicOgUrl

    return {
      title: ogTitle,
      description: ogDesc,
      openGraph: {
        title: ogTitle,
        description: ogDesc,
        type: 'article',
        publishedTime: post.publishedAt ?? undefined,
        images: [{ url: ogImageUrl, width: 1200, height: 630 }],
      },
      twitter: {
        card: 'summary_large_image',
        title: ogTitle,
        description: ogDesc,
        images: [ogImageUrl],
      },
    }
  } catch {
    return { title: 'Post not found' }
  }
}

export default async function BlogPostPage({ params }: { params: Params }) {
  const { slug } = await params
  const payload = await getPayload({ config })

  const { docs } = await payload.find({
    collection: 'posts',
    where: {
      and: [{ slug: { equals: slug } }, { status: { equals: 'published' } }],
    },
    depth: 1,
    limit: 1,
  })
  const post = docs[0]
  if (!post) notFound()

  const coverImage =
    post.coverImage && typeof post.coverImage !== 'number'
      ? (post.coverImage as Media)
      : null

  const date = post.publishedAt
    ? new Date(post.publishedAt).toLocaleDateString('en-US', {
        year: 'numeric',
        month: 'long',
        day: 'numeric',
      })
    : null

  const youtubeId = post.youtubeUrl ? getYouTubeId(post.youtubeUrl) : null

  const articleSchema = blogPostingSchema(post, slug)
  const breadcrumb = breadcrumbSchema([
    { name: 'Home', url: SITE_URL },
    { name: 'Blog', url: `${SITE_URL}/blog` },
    { name: post.title, url: `${SITE_URL}/blog/${slug}` },
  ])
  const videoSchema = youtubeId ? videoObjectSchema(post, youtubeId) : null

  return (
    <article>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(articleSchema) }}
      />
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(breadcrumb) }}
      />
      {videoSchema && (
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(videoSchema) }}
        />
      )}

      <div className="article-header">
        <nav aria-label="Breadcrumb" style={{ marginBottom: '1.5rem', fontSize: '0.875rem', color: 'var(--color-muted)' }}>
          <Link href="/blog" style={{ color: 'var(--color-muted)', textDecoration: 'none' }}>
            ← Blog
          </Link>
        </nav>

        <h1 className="article-header__title">{post.title}</h1>

        <div className="article-header__meta">
          {date && <span>{date}</span>}
          {post.tags && post.tags.length > 0 && (
            <div className="tags" style={{ margin: 0 }}>
              {post.tags.map((t) => (
                <span key={t.id} className="tag">
                  {t.tag}
                </span>
              ))}
            </div>
          )}
        </div>
      </div>

      {post.excerpt && <blockquote className="article-excerpt">{post.excerpt}</blockquote>}

      {youtubeId && (
        <div className="video-embed">
          <p className="video-embed__label">Watch</p>
          <div className="video-embed__wrapper">
            <iframe
              src={`https://www.youtube-nocookie.com/embed/${youtubeId}`}
              title={post.title}
              allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
              allowFullScreen
            />
          </div>
        </div>
      )}

      {coverImage?.url && (
        <div className="article-cover">
          <img
            src={coverImage.url}
            alt={coverImage.alt}
            width={coverImage.width ?? 1200}
            height={coverImage.height ?? 630}
          />
        </div>
      )}

      <div className="article-body">
        <RichText data={post.content} />
      </div>
    </article>
  )
}

function getYouTubeId(url: string): string | null {
  const match = url.match(/(?:youtube\.com\/watch\?v=|youtu\.be\/)([^&\n?#]+)/)
  return match?.[1] ?? null
}
