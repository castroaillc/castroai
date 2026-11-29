import React from 'react'
import Link from 'next/link'
import Image from 'next/image'
import { getPayload } from 'payload'
import type { Metadata } from 'next'

import config from '@payload-config'
import type { Post } from '@/payload-types'
import {
  personSchema,
  websiteSchema,
  organizationSchema,
  faqPageSchema,
  webPageSchema,
} from '@/lib/jsonld'
import { FadeUp, StaggerList, StaggerItem } from './components/Animate'

const SITE_URL = process.env.NEXT_PUBLIC_SITE_URL ?? 'https://www.castroai.com'

const DATE_MODIFIED = '2026-11-28'

const FAQ_ITEMS = [
  {
    question: 'What does HIPAA compliance actually require from engineering?',
    answer:
      'More than most teams expect. The technical safeguards cover encryption in transit and at rest, access controls with unique user IDs, automatic logoff, audit logs for every PHI access, and integrity controls. That touches the frontend (session handling, display rules), the backend (data access patterns, logging), the database (column-level encryption, row-level security), and the infrastructure (network segmentation, key management). A partial implementation in one layer does not cover the gaps in another.',
  },
  {
    question: 'How is FedRAMP different from HIPAA?',
    answer:
      'FedRAMP is a government authorization framework based on NIST 800-53 controls. It requires a formal System Security Plan, continuous monitoring, and a third-party assessment before you can sell to federal agencies. HIPAA is a legal standard with more flexibility in how you meet it. Both require serious engineering discipline, but FedRAMP is more prescriptive and the documentation burden is significantly higher.',
  },
  {
    question: 'Can you audit an existing system for compliance gaps?',
    answer:
      'Yes. I review the full stack — frontend, API, database, infrastructure, CI/CD, and access controls — and produce a gap report against the relevant control set. Most teams find issues they did not know existed. The report includes severity, remediation steps, and a rough effort estimate for each finding.',
  },
  {
    question: 'What does it cost to hire you?',
    answer:
      'Scope drives cost more than hours. Project-based work starts with a written proposal after a 30-minute call. Retainer and fractional arrangements are available for ongoing work. Email me and I will respond within 24 hours with a quick estimate.',
  },
]

export const metadata: Metadata = {
  title: 'Steven Castro — Product Architect & Engineer, New York',
  description:
    'Team leader and product architect. Full-stack engineering, cloud, DevOps, and HIPAA/FedRAMP compliance. 10+ years at Cisco, Fox Corp, RVO Health, and more.',
  metadataBase: new URL(SITE_URL),
  alternates: { canonical: `${SITE_URL}/` },
  robots: 'index, follow, max-image-preview:large',
  openGraph: {
    type: 'website',
    url: `${SITE_URL}/`,
    title: 'Steven Castro — Product Architect & Engineer, New York',
    description:
      'Team leader and product architect. Full-stack engineering, cloud, DevOps, and HIPAA/FedRAMP compliance. 10+ years at Cisco, Fox Corp, RVO Health, and more.',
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
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(faqPageSchema(FAQ_ITEMS)) }}
      />
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{
          __html: JSON.stringify(
            webPageSchema('Steven Castro — Software Engineer, AI Systems', DATE_MODIFIED),
          ),
        }}
      />

      {/* Hero */}
      <section className="lp-hero">
        <div className="lp-hero__content">
          <FadeUp>
            <h1 className="lp-hero__name">Steven Castro</h1>
            <p className="lp-hero__role">Team leader. Product architect. Solution finder. New York.</p>
            <p className="lp-hero__sub">
              I turn complex problems into working software&nbsp;&mdash; frontend, backend, cloud,
              DevOps, and compliance.
            </p>
            <div className="lp-hero__actions">
              <a href="mailto:castrostevenyc@gmail.com" className="btn btn-signal">
                Work with me
              </a>
              <Link href="/blog" className="btn btn-ghost">
                Read the blog
              </Link>
            </div>
          </FadeUp>
          <FadeUp delay={0.15} className="lp-hero__photo-wrap">
            <Image
              src="/headshot.png"
              alt="Steven Castro"
              width={360}
              height={480}
              priority
            />
          </FadeUp>
        </div>
      </section>

      {/* Employer strip */}
      <FadeUp>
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
      </FadeUp>

      {/* About */}
      <FadeUp>
        <section className="section">
          <h2 className="section-title">About</h2>
          <div className="lp-about__text">
            <p>
              Problem solver, lifelong learner, team player. New York-based engineer with a passion
              for 3D printing, electronics, and AI. I sit at the intersection of product and
              engineering&nbsp;&mdash; translating ambiguous problems into clear technical direction,
              then building it.
            </p>
          </div>
        </section>
      </FadeUp>

      {/* Services */}
      <section className="section">
        <FadeUp><h2 className="section-title">What I do</h2></FadeUp>
        <StaggerList className="lp-services__grid">
          <StaggerItem className="lp-service-card">
            <h3 className="lp-service-card__heading">Frontend</h3>
            <p className="lp-service-card__body">
              React, Next.js, TypeScript. Accessible, performant UIs from design to deploy.
            </p>
          </StaggerItem>
          <StaggerItem className="lp-service-card">
            <h3 className="lp-service-card__heading">Backend</h3>
            <p className="lp-service-card__body">
              Node, Go, PostgreSQL. APIs, data modeling, auth, and real-time systems built to
              scale.
            </p>
          </StaggerItem>
          <StaggerItem className="lp-service-card">
            <h3 className="lp-service-card__heading">Cloud</h3>
            <p className="lp-service-card__body">
              AWS, GCP, Azure. Infrastructure that is observable, recoverable, and cost-aware
              from day one.
            </p>
          </StaggerItem>
          <StaggerItem className="lp-service-card">
            <h3 className="lp-service-card__heading">DevOps</h3>
            <p className="lp-service-card__body">
              Terraform, Docker, Kubernetes, CI/CD. Ship confidently with automated testing,
              security scanning, and reproducible deployments.
            </p>
          </StaggerItem>
          <StaggerItem className="lp-service-card">
            <h3 className="lp-service-card__heading">Security &amp; Compliance</h3>
            <p className="lp-service-card__body">
              HIPAA and FedRAMP-moderate across the full stack&nbsp;&mdash; access controls,
              audit logging, encryption, gap analysis, and the documentation auditors actually
              check.
            </p>
          </StaggerItem>
        </StaggerList>
      </section>

      {/* FAQ */}
      <FadeUp>
        <section className="section">
          <h2 className="section-title">Frequently asked questions</h2>
          <div className="lp-faq">
            {FAQ_ITEMS.map((item) => (
              <details key={item.question} className="lp-faq__item">
                <summary className="lp-faq__q">{item.question}</summary>
                <p className="lp-faq__a">{item.answer}</p>
              </details>
            ))}
          </div>
        </section>
      </FadeUp>

      {/* Recent posts */}
      {recentPosts.length > 0 && (
        <FadeUp>
          <section className="section">
            <h2 className="section-title">Recent posts</h2>
            <div className="post-grid">
              {recentPosts.map((post) => (
                <PostCard key={post.id} post={post} />
              ))}
            </div>
          </section>
        </FadeUp>
      )}

      {/* Contact */}
      <FadeUp>
      <section className="lp-contact">
        <h2 className="lp-contact__title">Need to pass a HIPAA or FedRAMP audit?</h2>
        <p className="lp-contact__sub">
          Available for consulting, gap audits, and full-stack compliance engineering.
          Response within 24 hours.
        </p>
        <a href="mailto:castrostevenyc@gmail.com" className="btn btn-signal">
          Get in touch
        </a>
      </section>
      </FadeUp>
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
