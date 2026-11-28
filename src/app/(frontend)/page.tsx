import React from 'react'
import Link from 'next/link'
import Image from 'next/image'
import { getPayload } from 'payload'
import type { Metadata } from 'next'

import config from '@payload-config'
import type { Post } from '@/payload-types'
import { personSchema, websiteSchema, organizationSchema } from '@/lib/jsonld'

const SITE_URL = process.env.NEXT_PUBLIC_SITE_URL ?? 'https://www.castroai.com'

export const metadata: Metadata = {
  title: 'Steven Castro — Software Engineer, AI Systems',
  description:
    'Full-stack engineer and AI systems builder based in New York. 10+ years building production systems at Cisco, Fox Corp, RVO Health, and more.',
  metadataBase: new URL(SITE_URL),
  alternates: { canonical: `${SITE_URL}/` },
  robots: 'index, follow, max-image-preview:large',
  openGraph: {
    type: 'website',
    url: `${SITE_URL}/`,
    title: 'Steven Castro — Software Engineer, AI Systems',
    description:
      'Full-stack engineer and AI systems builder based in New York. 10+ years building production systems at Cisco, Fox Corp, RVO Health, and more.',
    siteName: 'Steven Castro',
    images: [
      {
        url: `${SITE_URL}/og?title=Steven+Castro&tags=AI+Engineering%2CFull-Stack%2CNew+York`,
        width: 1200,
        height: 630,
        alt: 'Steven Castro — Software Engineer and AI Systems builder based in New York',
      },
    ],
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
    // DB unavailable at build time; populated at runtime via ISR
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
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(organizationSchema()) }}
      />

      {/* Hero */}
      <section className="lp-hero">
        <div className="lp-hero__content">
          <div>
            <h1 className="lp-hero__name">Steven Castro</h1>
            <p className="lp-hero__role">Full-stack engineer. AI systems. New York.</p>
            <p className="lp-hero__sub">
              I build AI pipelines, cloud infrastructure, and full-stack products end-to-end.
            </p>
            <div className="lp-hero__actions">
              <a href="mailto:castrostevenyc@gmail.com" className="btn btn-signal">
                Work with me
              </a>
              <Link href="/blog" className="btn btn-ghost">
                Read the blog
              </Link>
            </div>
          </div>
          <div className="lp-hero__photo-wrap">
            <Image
              src="/headshot.png"
              alt="Steven Castro"
              width={360}
              height={480}
              priority
            />
          </div>
        </div>
      </section>

      {/* Employer strip */}
      <div className="lp-employers">
        <p className="lp-employers__label">10+ years at</p>
        <ul className="lp-employers__list">
          <li>Cisco Systems</li>
          <li>Fox Corp</li>
          <li>RVO Health</li>
          <li>BNP Paribas</li>
          <li>Weill Cornell</li>
          <li>Mount Sinai</li>
        </ul>
      </div>

      {/* Services */}
      <section className="section">
        <h2 className="section-title">What I build</h2>
        <div className="lp-services__grid">
          <div className="lp-service-card">
            <h3 className="lp-service-card__heading">AI Engineering</h3>
            <p className="lp-service-card__body">
              Agent pipelines using Claude and OpenAI. MCP, RAG with vector search, tool calling,
              sandboxed code execution. Evals for accuracy, latency and cost.
            </p>
          </div>
          <div className="lp-service-card">
            <h3 className="lp-service-card__heading">Full-Stack Systems</h3>
            <p className="lp-service-card__body">
              TypeScript, Next.js, NestJS, GraphQL, PostgreSQL. Auth flows, data modeling, and
              APIs — built for Fox Corp streaming and RVO Health&apos;s patient platform.
            </p>
          </div>
          <div className="lp-service-card">
            <h3 className="lp-service-card__heading">Cloud &amp; Compliance</h3>
            <p className="lp-service-card__body">
              AWS, GCP, Azure, Docker, Kubernetes, Terraform. FedRAMP and HIPAA-compliant
              architectures for regulated industries.
            </p>
          </div>
        </div>
      </section>

      {/* Recent posts */}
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

      {/* Contact */}
      <section className="lp-contact">
        <h2 className="lp-contact__title">Let&rsquo;s build something.</h2>
        <p className="lp-contact__sub">
          Available for consulting. I&rsquo;ve shipped production AI pipelines, multi-cloud Kubernetes deployments, and full-stack products at scale.
        </p>
        <a href="mailto:castrostevenyc@gmail.com" className="btn btn-signal">
          Get in touch
        </a>
      </section>
    </>
  )
}

function PostCard({ post }: { post: Post }) {
  const coverImage =
    post.coverImage && typeof post.coverImage !== 'number' ? post.coverImage : null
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
