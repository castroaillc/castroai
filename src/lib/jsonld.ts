import type { Post, Media } from '@/payload-types'
import { LINKEDIN_URL, X_URL } from '@/lib/contact'

const SITE_URL = process.env.NEXT_PUBLIC_SITE_URL ?? 'https://www.castroai.com'
const AUTHOR_NAME = 'Steven Castro'

export function personSchema() {
  return {
    '@context': 'https://schema.org',
    '@type': 'Person',
    '@id': `${SITE_URL}/#person`,
    name: AUTHOR_NAME,
    url: SITE_URL,
    sameAs: [LINKEDIN_URL, X_URL],
  }
}

export function websiteSchema() {
  return {
    '@context': 'https://schema.org',
    '@type': 'WebSite',
    '@id': `${SITE_URL}/#website`,
    name: AUTHOR_NAME,
    alternateName: ['Steve Castro'],
    url: SITE_URL,
    inLanguage: 'en',
    author: { '@type': 'Person', '@id': `${SITE_URL}/#person`, name: AUTHOR_NAME },
  }
}

export function organizationSchema() {
  return {
    '@context': 'https://schema.org',
    '@type': 'Person',
    '@id': `${SITE_URL}/#organization`,
    name: AUTHOR_NAME,
    url: SITE_URL,
    logo: `${SITE_URL}/castro-ai-logo-primary.svg`,
    sameAs: [LINKEDIN_URL, X_URL],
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

export interface FaqItem {
  question: string
  answer: string
}

export function faqPageSchema(items: FaqItem[]) {
  return {
    '@context': 'https://schema.org',
    '@type': 'FAQPage',
    mainEntity: items.map((item) => ({
      '@type': 'Question',
      name: item.question,
      acceptedAnswer: { '@type': 'Answer', text: item.answer },
    })),
  }
}

export function webPageSchema(title: string, dateModified: string) {
  return {
    '@context': 'https://schema.org',
    '@type': 'WebPage',
    '@id': `${SITE_URL}/#webpage`,
    url: `${SITE_URL}/`,
    name: title,
    dateModified,
    isPartOf: { '@id': `${SITE_URL}/#website` },
    about: { '@id': `${SITE_URL}/#person` },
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
