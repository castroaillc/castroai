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

const SITE_URL = process.env.NEXT_PUBLIC_SITE_URL ?? 'https://www.castroai.com'

const DATE_MODIFIED = '2026-11-28'

const FAQ_ITEMS = [
  {
    question: 'What is AI engineering and how is it different from machine learning?',
    answer:
      'Machine learning engineering focuses on training and improving models. AI engineering — my work — is about building production systems around those models: APIs, agent loops, tool execution environments, evaluation pipelines, and the infrastructure that keeps models behaving correctly at scale. You rarely need to train a model from scratch. You almost always need well-engineered systems wrapped around one that already exists.',
  },
  {
    question: 'How long does it take to build an AI agent pipeline?',
    answer:
      'A minimal pipeline — single agent, defined tool set, deterministic flow — takes 2–4 weeks to a reviewable demo. A production system with multiple agents, human-in-the-loop review, error recovery, and observability typically takes 8–16 weeks. The biggest time variable is how clearly defined the task boundary is. Vague requirements are expensive; well-scoped problems get shipped fast.',
  },
  {
    question: 'Do you work with companies in regulated industries like healthcare or finance?',
    answer:
      'Yes, and they make up most of my background. Healthcare (HIPAA) and finance (SOX, FedRAMP-moderate): RVO Health, Weill Cornell, Mount Sinai, and BNP Paribas. I understand data residency requirements, audit trail design, least-privilege access patterns, and the documentation regulated environments require. These constraints slow early decisions — that is the point; they prevent expensive compliance rewrites later.',
  },
  {
    question: 'Can you help a company starting with AI for the first time?',
    answer:
      'That is often the best time to engage. I help teams pick the right model for their use case, set up evaluation frameworks before writing a single prompt, and avoid architectural decisions that require a rewrite at scale. Early choices about context structure, logging, and failure handling compound fast. Getting them right in week two is significantly cheaper than fixing them in week twelve.',
  },
  {
    question: 'What does it cost to hire you for a consulting project?',
    answer:
      'Rates depend on project scope, duration, and complexity. Project-based work starts with a written proposal after a discovery call. Retainer and fractional arrangements are available for ongoing work. I do not publish rates because scope drives cost more than hours. Email me at castrostevenyc@gmail.com and I will respond within 24 hours with a quick estimate.',
  },
]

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

      {/* About */}
      <section className="section">
        <p className="lp-updated">Last updated: November 2026</p>
        <h2 className="section-title">About</h2>
        <div className="lp-about__text">
          <p>
            I am a New York-based software engineer who builds production AI systems, cloud
            infrastructure, and full-stack products for companies at every stage. Over the last
            decade I have shipped at Cisco (network security infrastructure), Fox Corp (streaming
            and content delivery at scale), RVO Health and Weill Cornell (HIPAA-compliant patient
            workflows), BNP Paribas (financial transaction APIs), and Mount Sinai
            (FedRAMP-moderate clinical systems).
          </p>
          <p>
            Most AI projects fail not in the prototype but in deployment. The gap between a working
            demo and a reliable production system is an engineering problem: evals that catch
            regressions, context management that keeps models on task, infrastructure that handles
            failures gracefully, and observability so you know when something goes wrong. That gap
            is where I work.
          </p>
          <p>
            According to McKinsey&rsquo;s 2023 economic potential report, generative AI could add
            $2.6 to $4.4 trillion annually to the global economy. GitHub research found developers
            complete tasks up to 55% faster with AI coding assistance. The bottleneck is not
            access to models&nbsp;&mdash; it is engineering teams who know how to build reliable
            systems around them.
          </p>
          <p>
            Available for project-based consulting, fractional engineering, and team augmentation.
            Response within 24 hours on weekdays.
          </p>
        </div>
      </section>

      {/* Stats */}
      <div className="lp-stats">
        <div>
          <span className="lp-stat__value">10+</span>
          <span className="lp-stat__label">Years in production engineering</span>
        </div>
        <div>
          <span className="lp-stat__value">6</span>
          <span className="lp-stat__label">Organizations across tech, media, health &amp; finance</span>
        </div>
        <div>
          <span className="lp-stat__value">3</span>
          <span className="lp-stat__label">Cloud providers (AWS, GCP, Azure)</span>
        </div>
        <div>
          <span className="lp-stat__value">5+</span>
          <span className="lp-stat__label">Production languages (TypeScript, Go, Python, SQL, Terraform)</span>
        </div>
      </div>

      {/* Services */}
      <section className="section">
        <h2 className="section-title">What I build</h2>
        <div className="lp-services__grid">
          <div className="lp-service-card">
            <h3 className="lp-service-card__heading">AI Engineering</h3>
            <p className="lp-service-card__body">
              I design and build agent pipelines using Claude and OpenAI APIs, retrieval-augmented
              generation with vector databases (pgvector, Pinecone), structured tool calling, and
              sandboxed code execution environments. Every project includes evaluation harnesses
              for accuracy, latency, and cost&nbsp;&mdash; evals that run before anything ships and
              catch regressions in CI.
            </p>
            <p className="lp-service-card__body" style={{ marginTop: '0.75rem' }}>
              The hardest part is not connecting to an API. It is the deterministic layer: routing
              logic, fallback handling, context window management, and the instrumentation that
              tells you exactly what the model saw when something went wrong.
            </p>
          </div>
          <div className="lp-service-card">
            <h3 className="lp-service-card__heading">Full-Stack Systems</h3>
            <p className="lp-service-card__body">
              TypeScript, Next.js, NestJS, GraphQL, PostgreSQL. I have built authentication systems
              at Fox Corp handling millions of concurrent streaming users, clinical data APIs at
              Weill Cornell and RVO Health serving patient workflows, and transaction-processing
              backends at BNP Paribas. Auth flows, data modeling, real-time systems, and
              APIs&nbsp;&mdash; built for Fox Corp streaming and RVO Health&rsquo;s patient
              platform.
            </p>
            <p className="lp-service-card__body" style={{ marginTop: '0.75rem' }}>
              Owning the full stack means no handoff problems. The same engineer who designs the
              schema reviews the API contract and deploys the UI. That continuity eliminates an
              entire class of integration bugs.
            </p>
          </div>
          <div className="lp-service-card">
            <h3 className="lp-service-card__heading">Cloud &amp; Compliance</h3>
            <p className="lp-service-card__body">
              AWS, GCP, Azure, Docker, Kubernetes, Terraform. I have architected FedRAMP-moderate
              deployments at Mount Sinai and HIPAA-compliant infrastructure across three healthcare
              organizations. Regulated environments require more than technical competence: they
              require documented decisions, audit trails, and infrastructure that survives security
              reviews.
            </p>
            <p className="lp-service-card__body" style={{ marginTop: '0.75rem' }}>
              Compliance constraints are expensive to retrofit. Getting access controls,
              encryption-at-rest, and audit logging right at the architecture stage&nbsp;&mdash;
              not at the compliance review&nbsp;&mdash; is what I help teams do.
            </p>
          </div>
        </div>
      </section>

      {/* Why AI Engineering */}
      <section className="section">
        <h2 className="section-title">Why AI engineering is an infrastructure problem</h2>
        <div className="lp-about__text">
          <p>
            Most teams approach AI as a prompt engineering problem. They connect a model to their
            app, write a system prompt, and ship. This works until it does not: a model returns
            something outside the expected format, a tool call times out, context grows past the
            window, or a subtle change in user phrasing breaks a workflow that worked perfectly in
            testing.
          </p>
          <p>
            Production AI systems need the same things production software has always needed:
            defined failure modes, retry logic, observability, and tests. The difference is that
            models are nondeterministic, so you cannot test by asserting exact outputs. You need
            evaluation harnesses that measure quality statistically, over datasets that represent
            real usage.
          </p>
          <p>
            The engineering work is unglamorous but high-value. Setting up structured output
            parsing with fallback, logging every model call with inputs and outputs, writing evals
            that run in CI, and designing a context pipeline that stays within budget&nbsp;&mdash;
            these decisions determine whether an AI feature is a liability or an asset six months
            after launch. Teams that skip them rebuild from scratch. Teams that get them right
            iterate on top of a stable foundation.
          </p>
          <p>
            This is the work I do. Not demos&nbsp;&mdash; infrastructure.
          </p>
        </div>
      </section>

      {/* How I work */}
      <section className="section">
        <h2 className="section-title">How a consulting engagement works</h2>
        <div className="lp-about__text">
          <p>
            Most engagements start with a 30-minute discovery call. I need to understand what you
            are building, what you have already tried, and where you are stuck. After that I write
            a scoping proposal: approach, timeline, and a fixed price or rate structure.
          </p>
          <p>
            For project-based work I deliver reviewable code on weekly cadences. Commits are
            well-documented, PRs are small, and I write the documentation your next engineer will
            need. I do not disappear for three weeks and surface with a finished system&nbsp;&mdash;
            I build incrementally so you can redirect early.
          </p>
          <p>
            For retainer and fractional work I am available for async questions, code reviews, and
            periodic implementation sprints. Some clients use this for sustained velocity on a
            platform they own but need ongoing expertise for. Some use it for second opinions on
            architecture decisions before they build.
          </p>
          <p>
            Most projects run 4&ndash;12 weeks. Some clients book recurring hours monthly for
            ongoing work. Either structure works. The goal is always the same: a system you can
            maintain, extend, and trust in production.
          </p>
        </div>
      </section>

      {/* FAQ */}
      <section className="section">
        <h2 className="section-title">Frequently asked questions</h2>
        <div className="lp-faq">
          {FAQ_ITEMS.map((item) => (
            <div key={item.question}>
              <h3 className="lp-faq__q">{item.question}</h3>
              <p className="lp-faq__a">{item.answer}</p>
            </div>
          ))}
        </div>
      </section>

      {/* Expert quote */}
      <section className="section">
        <blockquote className="lp-quote">
          <p className="lp-quote__text">
            &ldquo;AI is the new electricity. Just as electricity transformed almost every major
            industry a hundred years ago, AI will now do the same thing.&rdquo;
          </p>
          <cite className="lp-quote__cite">
            Andrew Ng, Co-founder of Coursera, former Chief Scientist at Baidu and Google Brain
          </cite>
        </blockquote>
        <p className="lp-about__text" style={{ marginTop: '1.5rem', maxWidth: '68ch' }}>
          The comparison is apt because electricity did not replace industries&nbsp;&mdash; it
          rewired how they operated. The companies that adapted fastest were not necessarily
          the largest. They were the ones that treated electrification as an engineering problem
          rather than a strategy problem. AI adoption is following the same pattern. The barrier
          is not access to models; it is engineering fluency with the new toolchain.
        </p>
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
          Available for consulting. I&rsquo;ve shipped production AI pipelines, multi-cloud
          Kubernetes deployments, and full-stack products at scale.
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
