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
import { EMAIL, EMAIL_HREF, WHATSAPP_HREF, BOOKING_URL, BOOKING_EMBED_URL } from '@/lib/contact'
import { FadeUp, StaggerList, StaggerItem } from './components/Animate'
import { WhatsAppIcon, SocialLinks } from './components/Icons'

const SITE_URL = process.env.NEXT_PUBLIC_SITE_URL ?? 'https://www.castroai.com'

const DATE_MODIFIED = '2026-12-07'

const TITLE = 'Steven Castro — Forward Deployed Engineer & Software Consultant, New York'
const DESCRIPTION =
  'Forward deployed engineer for AI companies selling into healthcare and finance, and for founders and sales, marketing, and operations leaders. I embed with your team and ship the software that moves your KPI, from getting AI deployments through security review to production, backed by 10+ years across frontend, backend, cloud, DevOps, and HIPAA and FedRAMP compliance.'

const OUTCOMES = [
  {
    team: 'Sales',
    kpis: ['Win rate', 'Sales cycle length', 'Pipeline velocity', 'Revenue per rep'],
    title: 'More closed deals, less admin',
    body: 'CRM automation and integrations, lead routing and scoring, quoting tools, and pipeline dashboards reps actually trust. Plus the security and compliance work (HIPAA, FedRAMP) that enterprise and government buyers ask for before they sign.',
  },
  {
    team: 'Marketing',
    kpis: ['Conversion rate', 'Cost per lead', 'Organic traffic', 'Attribution'],
    title: 'Campaigns you can measure',
    body: 'Fast landing pages, SEO and AI-search visibility, clean analytics and attribution tracking, A/B testing, and marketing automation, so you know which spend drives revenue and can do more of it.',
  },
  {
    team: 'Operations',
    kpis: ['Cycle time', 'Cost per transaction', 'Error rate', 'Hours saved'],
    title: 'Work that runs itself',
    body: 'Internal tools, workflow automation, system-to-system integrations, AI agents for repetitive work, and reporting that replaces the spreadsheet everyone copies by hand.',
  },
  {
    team: 'Engineering & IT',
    kpis: ['Uptime', 'Cloud spend', 'Deploy frequency', 'Audit readiness'],
    title: 'A platform the business can lean on',
    body: 'Frontend, backend, cloud, DevOps, and compliance across AWS, GCP, and Azure. Systems that are observable, right-sized, and ship weekly without breaking what sales, marketing, and operations depend on.',
  },
]

const ICPS = [
  {
    who: 'AI companies selling into healthcare & finance',
    title: "Your pilot works. Security review is why it isn't live.",
    body: "The hospital or bank wants to know where the data goes, who can see it, and how you'll prove it. I map the data flows, build the missing controls (SSO, audit logging, encryption, deploy-in-their-cloud), answer the questionnaire with evidence, and sit in the review as the engineer who built it.",
  },
  {
    who: 'Sales, marketing & ops leaders',
    title: 'Your request is always "next quarter"',
    body: 'You know software would fix it: lead routing, attribution, the workflow that runs on copy and paste. It just never makes the top of the engineering roadmap. I work for your team directly, so it ships.',
  },
  {
    who: 'Founders & CTOs',
    title: "You can't wait three months to hire",
    body: "The problem is urgent and a senior hire, or a full-time forward deployed engineer, is a quarter away. I start in days, work inside your repos and Slack, cover the deployments while you hire, and leave behind docs and a team that owns what we built.",
  },
  {
    who: 'Teams burned by agencies',
    title: "The project shipped. The number didn't move.",
    body: 'It matched the spec and changed nothing. I start from the metric, not the spec, and report against it every week until it moves.',
  },
]

const STEPS = [
  {
    title: 'Pick the number',
    body: 'We start with one KPI that matters to the business and agree on how it is measured today. No metric, no engagement.',
  },
  {
    title: 'Embed',
    body: 'I work inside your repos, your standups, and your Slack, alongside your engineers and close to your customers. Not from a distance.',
  },
  {
    title: 'Ship every week',
    body: 'Small, production-grade releases that you can see in the metric. Every week you get a short written update on what shipped and what moved.',
  },
  {
    title: 'Hand it off',
    body: 'Docs, runbooks, and a team that owns what we built. The goal is for you not to need me for that problem again.',
  },
]

const ENGAGEMENTS = [
  {
    label: 'Free · 30 minutes',
    title: 'Deployment teardown',
    body: 'Bring one stuck deployment or one number that will not move. We find the real constraint on a call, and you leave with a written plan to get it live, whether or not you hire me.',
  },
  {
    label: 'Fixed scope · 4–6 weeks',
    title: 'Pilot-to-production sprint',
    body: 'One deployment taken to go-live: integration, infrastructure, controls, and the security review package (data-flow map, architecture diagram, questionnaire answers backed by evidence).',
  },
  {
    label: 'Retainer · 2–3 days a week',
    title: 'Embedded forward deployed engineer',
    body: 'I act as your forward deployed engineer across several customer deployments or internal projects while you hire, reporting against the agreed KPI every week.',
  },
  {
    label: 'Fixed scope',
    title: 'Security review kit',
    body: 'A reusable pack for your sales and engineering teams: HIPAA and SOC 2 questionnaire answers, a data-flow and PHI map, a BAA and sub-processor checklist, and the audit-logging and access-control evidence reviewers ask for.',
  },
]

const FAQ_ITEMS = [
  {
    question: 'What is a forward deployed engineer?',
    answer:
      'A forward deployed engineer is a senior software engineer who embeds directly with a customer team to solve a specific business problem in production. Unlike a traditional consultant, the deliverable is working, deployed software tied to a measurable outcome, not a slide deck or a recommendations report.',
  },
  {
    question: 'Who do you work with?',
    answer:
      'AI companies selling into healthcare and finance, plus founders, CTOs, and the leaders of sales, marketing, and operations teams. Typical situations: an AI pilot at a hospital, payer, or bank stuck in security review, a team whose software needs keep losing to the engineering roadmap, an enterprise or government deal waiting on HIPAA or FedRAMP work, an urgent problem that cannot wait months for a senior hire, or a project an agency delivered to spec that did not move the number.',
  },
  {
    question: 'Do you work with AI companies selling into hospitals and banks?',
    answer:
      'Yes, and it is where my background fits best. Most enterprise AI pilots do not fail on model quality. They stall in the customer’s security review: where the data goes, who can see it, whether every access is logged, and whether it can run in the customer’s own cloud. I build those controls, document them as a data-flow map the reviewer can follow, and join the review calls as the engineer who built it. I have worked inside the kind of organizations that run these reviews, including Mount Sinai, Weill Cornell, and BNP Paribas.',
  },
  {
    question: 'Should we hire a full-time forward deployed engineer or a fractional one?',
    answer:
      'Hire full time when you have a steady stream of enterprise deployments and the budget for a senior hire. Go fractional when the need is urgent, the volume is still uneven, or a full-time search will take months. Many teams start fractional to cover the next few deployments and learn what the full-time role should look like.',
  },
  {
    question: 'Can you work with our customer’s IT and security team directly?',
    answer:
      'Yes, and that is a large part of the job. I can join customer calls as part of your team and work through their security review, network setup, identity provider, and integration requirements with them.',
  },
  {
    question: 'Which KPIs can you help move?',
    answer:
      'KPIs across the company, not just engineering. In sales: win rate, sales cycle length, and pipeline velocity. In marketing: conversion rate, cost per lead, organic traffic, and attribution. In operations: cycle time, cost per transaction, error rates, and hours saved through automation. In engineering and IT: uptime, cloud spend, deploy frequency, and audit readiness. We pick one or two at the start and report against them weekly.',
  },
  {
    question: 'How does an engagement work?',
    answer:
      'It starts with a 30-minute Google Meet call to find the metric and the constraint. I follow up with a short written proposal covering scope, timeline, and how success is measured. From there I embed with your team, ship weekly, and finish with a documented handoff. Project-based, retainer, and fractional arrangements are all available.',
  },
  {
    question: 'Can you get us HIPAA or FedRAMP ready?',
    answer:
      'Yes. I review the full stack (frontend, API, database, infrastructure, CI/CD, and access controls) against the relevant control set, produce a prioritized gap report, and then implement the fixes with your team. HIPAA is a legal standard with flexibility in how you meet it. FedRAMP is based on NIST 800-53 and is more prescriptive, with a heavier documentation burden. Both are engineering problems as much as paperwork problems.',
  },
  {
    question: 'What does it cost?',
    answer:
      'Scope drives cost more than hours. After a 30-minute call you get a written proposal with a fixed scope or a retainer option. I am online: message me on WhatsApp or book a Google Meet and we can talk today.',
  },
]

export const metadata: Metadata = {
  title: TITLE,
  description: DESCRIPTION,
  metadataBase: new URL(SITE_URL),
  alternates: { canonical: `${SITE_URL}/` },
  robots: 'index, follow, max-image-preview:large',
  openGraph: {
    type: 'website',
    url: `${SITE_URL}/`,
    title: TITLE,
    description: DESCRIPTION,
    siteName: 'Steven Castro',
    images: [
      {
        url: `${SITE_URL}/og?title=Steven+Castro&tags=Forward+Deployed+Engineer%2CConsulting%2CNew+York`,
        width: 1200,
        height: 630,
        alt: 'Steven Castro, forward deployed engineer and software consultant based in New York',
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
          __html: JSON.stringify(webPageSchema(TITLE, DATE_MODIFIED)),
        }}
      />

      {/* Hero */}
      <section className="lp-hero">
        <div className="lp-hero__content">
          <FadeUp>
            <p className="lp-eyebrow">Steven Castro · Forward deployed engineer · New York</p>
            <h1 className="lp-hero__headline">
              I embed with your team and ship the software that{' '}
              <span className="lp-hero__accent">moves your numbers.</span>
            </h1>
            <p className="lp-hero__sub">
              For AI companies whose healthcare and finance deployments are stuck in security
              review, and for founders and team leads whose sales, marketing, or operations
              problems keep losing to the engineering roadmap. I bring 10+ years of full-stack engineering
              (frontend, backend, cloud, DevOps, and compliance), join the team that owns the
              number, and ship against it every week.
            </p>
            <div className="lp-hero__actions">
              <a href="#contact" className="btn btn-signal">
                Let&apos;s talk
              </a>
              <Link href="/blog" className="btn btn-ghost">
                Read my technical blog
              </Link>
            </div>
            <SocialLinks className="lp-hero__socials" />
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

      {/* Who hires me */}
      <section className="section">
        <FadeUp>
          <h2 className="section-title">Who hires me</h2>
        </FadeUp>
        <StaggerList className="lp-services__grid">
          {ICPS.map((icp) => (
            <StaggerItem key={icp.who} className="lp-service-card">
              <p className="lp-service-card__kpi">{icp.who}</p>
              <h3 className="lp-service-card__heading">{icp.title}</h3>
              <p className="lp-service-card__body">{icp.body}</p>
            </StaggerItem>
          ))}
        </StaggerList>
        <FadeUp>
          <div className="lp-hero__actions lp-hero__actions--center lp-icp__cta">
            <a href="#contact" className="btn btn-signal">
              Sound like you? Let&apos;s talk
            </a>
            <Link href="/blog/what-is-a-forward-deployed-engineer" className="btn btn-ghost">
              What is a forward deployed engineer?
            </Link>
          </div>
        </FadeUp>
      </section>

      {/* Positioning */}
      <FadeUp>
        <section className="section lp-pitch">
          <h2 className="lp-pitch__title">
            Most consultants hand you a deck.
            <br />
            I hand you a deploy.
          </h2>
          <div className="lp-pitch__text">
            <p>
              Hiring is slow, and agencies rarely understand your business. A forward deployed
              engineer sits in between: one senior engineer who joins your team, learns how your
              business makes money, and ships against the metric that matters most right now,
              whether that belongs to sales, marketing, operations, or engineering.
            </p>
            <p>
              Because I have worked in every layer, from the UI your customers touch to the cloud
              bill and the compliance audit, I can find where the real constraint is and fix it
              there, instead of handing it off between specialists.
            </p>
          </div>
        </section>
      </FadeUp>

      {/* Outcomes */}
      <section className="section">
        <FadeUp>
          <h2 className="section-title">KPIs across your company</h2>
        </FadeUp>
        <StaggerList className="lp-services__grid">
          {OUTCOMES.map((o) => (
            <StaggerItem key={o.team} className="lp-service-card">
              <p className="lp-service-card__kpi">{o.team}</p>
              <h3 className="lp-service-card__heading">{o.title}</h3>
              <ul className="lp-service-card__kpis" aria-label={`${o.team} KPIs`}>
                {o.kpis.map((k) => (
                  <li key={k}>{k}</li>
                ))}
              </ul>
              <p className="lp-service-card__body">{o.body}</p>
            </StaggerItem>
          ))}
        </StaggerList>
      </section>

      {/* Process */}
      <section className="section" id="how-it-works">
        <FadeUp>
          <h2 className="section-title">How an engagement works</h2>
        </FadeUp>
        <StaggerList className="lp-steps">
          {STEPS.map((step, i) => (
            <StaggerItem key={step.title} className="lp-step">
              <span className="lp-step__num">{String(i + 1).padStart(2, '0')}</span>
              <h3 className="lp-step__title">{step.title}</h3>
              <p className="lp-step__body">{step.body}</p>
            </StaggerItem>
          ))}
        </StaggerList>
      </section>

      {/* Ways to work together */}
      <section className="section" id="engagements">
        <FadeUp>
          <h2 className="section-title">Ways to work together</h2>
        </FadeUp>
        <StaggerList className="lp-services__grid">
          {ENGAGEMENTS.map((e) => (
            <StaggerItem key={e.title} className="lp-service-card">
              <p className="lp-service-card__kpi">{e.label}</p>
              <h3 className="lp-service-card__heading">{e.title}</h3>
              <p className="lp-service-card__body">{e.body}</p>
            </StaggerItem>
          ))}
        </StaggerList>
        <FadeUp>
          <div className="lp-hero__actions lp-hero__actions--center lp-icp__cta">
            <a href="#book" className="btn btn-signal">
              Book a deployment teardown
            </a>
          </div>
        </FadeUp>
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
        <section className="lp-contact" id="contact">
          <h2 className="lp-contact__title">What number do you need to move?</h2>
          <p className="lp-contact__sub">
            Tell me the KPI and what&apos;s in the way. I&apos;m online now, so let&apos;s talk
            today.
          </p>
          <ContactActions centered />

          <div className="lp-book" id="book">
            <h3 className="lp-book__title">Book a 30-minute Google Meet</h3>
            <p className="lp-book__sub">Pick a time that works. You&apos;ll get a calendar invite with the Meet link.</p>
            <div className="lp-book__frame">
              <iframe
                src={BOOKING_EMBED_URL}
                title="Book a 30-minute Google Meet with Steven Castro"
                loading="lazy"
              />
            </div>
            <p className="lp-contact__alt">
              Calendar not loading?{' '}
              <a href={BOOKING_URL} target="_blank" rel="noopener noreferrer">
                Open it in Google Calendar
              </a>
              {' · '}Prefer email? <a href={EMAIL_HREF}>{EMAIL}</a>
            </p>
          </div>
        </section>
      </FadeUp>
    </>
  )
}

function ContactActions({ centered = false }: { centered?: boolean }) {
  return (
    <div className={`lp-hero__actions${centered ? ' lp-hero__actions--center' : ''}`}>
      <a href={WHATSAPP_HREF} className="btn btn-signal" target="_blank" rel="noopener noreferrer">
        <WhatsAppIcon />
        Message me on WhatsApp
      </a>
      <a href="#book" className="btn btn-ghost">
        Book a Google Meet
      </a>
    </div>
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
