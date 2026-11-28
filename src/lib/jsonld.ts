import type { Post, Media } from '@/payload-types'

const SITE_URL = process.env.NEXT_PUBLIC_SITE_URL ?? 'https://castroai.com'
const AUTHOR_NAME = 'Steve Castro'

export function personSchema() {
  return {
    '@context': 'https://schema.org',
    '@type': 'Person',
    name: AUTHOR_NAME,
    url: SITE_URL,
    sameAs: [],
  }
}

export function websiteSchema() {
  return {
    '@context': 'https://schema.org',
    '@type': 'WebSite',
    name: AUTHOR_NAME,
    url: SITE_URL,
    author: { '@type': 'Person', name: AUTHOR_NAME },
  }
}

export function blogPostingSchema(post: Post, slug: string) {
  const coverImage =
    post.coverImage && typeof post.coverImage !== 'number'
      ? (post.coverImage as Media)
      : null

  const schema: Record<string, unknown> = {
    '@context': 'https://schema.org',
    '@type': post.youtubeUrl ? 'Article' : 'BlogPosting',
    headline: post.title,
    description: post.excerpt ?? undefined,
    url: `${SITE_URL}/blog/${slug}`,
    datePublished: post.publishedAt ?? undefined,
    dateModified: post.updatedAt,
    author: { '@type': 'Person', name: AUTHOR_NAME },
  }

  if (coverImage?.url) {
    schema.image = {
      '@type': 'ImageObject',
      url: coverImage.url,
      width: coverImage.width ?? undefined,
      height: coverImage.height ?? undefined,
    }
  }

  return schema
}

export function videoObjectSchema(post: Post, youtubeId: string) {
  return {
    '@context': 'https://schema.org',
    '@type': 'VideoObject',
    name: post.title,
    description: post.excerpt ?? undefined,
    embedUrl: `https://www.youtube.com/embed/${youtubeId}`,
    url: post.youtubeUrl,
    uploadDate: post.publishedAt ?? undefined,
  }
}

export function breadcrumbSchema(items: { name: string; url: string }[]) {
  return {
    '@context': 'https://schema.org',
    '@type': 'BreadcrumbList',
    itemListElement: items.map((item, i) => ({
      '@type': 'ListItem',
      position: i + 1,
      name: item.name,
      item: item.url,
    })),
  }
}
