import React from 'react'
import Link from 'next/link'
import { getPayload } from 'payload'
import { notFound } from 'next/navigation'
import {
  RichText,
  defaultJSXConverters,
  type JSXConvertersFunction,
} from '@payloadcms/richtext-lexical/react'
import type { Metadata } from 'next'

import config from '@payload-config'
import type { Media } from '@/payload-types'
import { blogPostingSchema, breadcrumbSchema, videoObjectSchema } from '@/lib/jsonld'
import { extractHeadings, readingTime } from '@/lib/lexical-utils'
import { ScrollProgress } from '../../components/ScrollProgress'
import { TableOfContents } from '../../components/TableOfContents'
import { CopyLink } from '../../components/ShareLinks'

const SITE_URL = process.env.NEXT_PUBLIC_SITE_URL ?? 'https://castroai.com'

export const revalidate = 60

type Params = Promise<{ slug: string }>

const PLATFORM_LABELS: Record<string, string> = {
  devto: 'Dev.to',
  medium: 'Medium',
  hashnode: 'Hashnode',
  linkedin: 'LinkedIn',
  twitter: 'X / Twitter',
  substack: 'Substack',
  other: 'Read more',
}

function slugifyHeading(text: string) {
  return text
    .toLowerCase()
    .replace(/[^\w\s-]/g, '')
    .replace(/\s+/g, '-')
    .replace(/-+/g, '-')
    .trim()
}

function getHeadingText(node: { children?: { text?: string; children?: unknown[] }[] }): string {
  return (node.children ?? [])
    .map((c) =>
      c.text
        ? c.text
        : c.children
          ? getHeadingText(c as { children?: { text?: string; children?: unknown[] }[] })
          : '',
    )
    .join('')
}

const HEADING_TAGS = new Set(['h1', 'h2', 'h3', 'h4', 'h5', 'h6'])

const converters: JSXConvertersFunction = ({ defaultConverters }) => ({
  ...defaultConverters,
  heading: ({ node, nodesToJSX }) => {
    const tag = HEADING_TAGS.has(node.tag) ? node.tag : 'h2'
    const Tag = tag as 'h1' | 'h2' | 'h3' | 'h4' | 'h5' | 'h6'
    const text = getHeadingText(node as Parameters<typeof getHeadingText>[0])
    const id = slugifyHeading(text)
    return <Tag id={id}>{nodesToJSX({ nodes: node.children ?? [] })}</Tag>
  },
})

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

  const contentNodes = (post.content?.root?.children ?? []) as Parameters<typeof extractHeadings>[0]
  const tocItems = extractHeadings(contentNodes)
  const mins = readingTime(contentNodes)

  const articleSchema = blogPostingSchema(post, slug)
  const breadcrumb = breadcrumbSchema([
    { name: 'Home', url: SITE_URL },
    { name: 'Blog', url: `${SITE_URL}/blog` },
    { name: post.title, url: `${SITE_URL}/blog/${slug}` },
  ])
  const videoSchema = youtubeId ? videoObjectSchema(post, youtubeId) : null

  const postUrl = `${SITE_URL}/blog/${slug}`

  return (
    <>
      <ScrollProgress />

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
          <nav aria-label="Breadcrumb" className="article-breadcrumb">
            <Link href="/blog">← Blog</Link>
          </nav>

          <h1 className="article-header__title">{post.title}</h1>

          <div className="article-header__meta">
            {date && <span>{date}</span>}
            <span>{mins} min read</span>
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

          <div className="article-header__actions">
            <CopyLink url={postUrl} />
          </div>
        </div>

        {post.excerpt && <blockquote className="article-excerpt">{post.excerpt}</blockquote>}

        {/* Mobile TOC */}
        {tocItems.length > 0 && (
          <details className="toc-mobile">
            <summary className="toc-mobile__toggle">On this page</summary>
            <ol className="toc__list">
              {tocItems.map((item) => (
                <li key={item.id} className={item.level === 3 ? 'toc__item toc__item--sub' : 'toc__item'}>
                  <a href={`#${item.id}`} className="toc__link">{item.text}</a>
                </li>
              ))}
            </ol>
          </details>
        )}

        <div className={tocItems.length > 0 ? 'article-layout article-layout--with-toc' : 'article-layout'}>
          <div className="article-main">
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
              <RichText data={post.content} converters={converters} />
            </div>

            {/* Post footer */}
            <footer className="article-footer">
              {post.crossPosts && post.crossPosts.length > 0 && (
                <div className="article-cross-posts">
                  <p className="article-cross-posts__label">Also published on</p>
                  <ul className="article-cross-posts__list">
                    {post.crossPosts.map((cp) => (
                      <li key={cp.id}>
                        <a
                          href={cp.url}
                          target="_blank"
                          rel="noopener noreferrer"
                          className="article-cross-posts__link"
                        >
                          {PLATFORM_LABELS[cp.platform] ?? cp.platform}
                          <svg width="12" height="12" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true" style={{ marginLeft: '0.3em' }}><path d="M18 13v6a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2V8a2 2 0 0 1 2-2h6"/><polyline points="15 3 21 3 21 9"/><line x1="10" y1="14" x2="21" y2="3"/></svg>
                        </a>
                      </li>
                    ))}
                  </ul>
                </div>
              )}

              <div className="article-footer__share">
                <CopyLink url={postUrl} />
              </div>
            </footer>
          </div>

          {tocItems.length > 0 && (
            <aside className="article-toc">
              <TableOfContents items={tocItems} />
            </aside>
          )}
        </div>
      </article>
    </>
  )
}

function getYouTubeId(url: string): string | null {
  const match = url.match(/(?:youtube\.com\/watch\?v=|youtu\.be\/)([^&\n?#]+)/)
  return match?.[1] ?? null
}
