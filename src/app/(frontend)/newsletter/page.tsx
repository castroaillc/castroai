import React from 'react'
import type { Metadata } from 'next'

export const metadata: Metadata = {
  title: 'Newsletter',
  description:
    "Subscribe to Steve Castro's newsletter — writing on software, hardware, networking, and building things.",
}

export default function NewsletterPage() {
  return (
    <div style={{ padding: 'var(--space-12) 0' }}>
      <div className="page-header" style={{ paddingBottom: 'var(--space-8)', borderBottom: 'none' }}>
        <h1 className="page-header__title">Newsletter</h1>
        <p className="page-header__sub">
          Occasional writing on software, hardware, networking, and building things.
        </p>
      </div>

      <div className="newsletter-box">
        <h2 className="newsletter-box__title">Stay in the loop</h2>
        <p className="newsletter-box__sub">
          Sign up to get new posts and newsletter issues delivered to your inbox. No spam — I
          publish when I have something worth saying.
        </p>
        <p style={{ color: 'var(--color-muted)', fontSize: '0.9rem', margin: 0 }}>
          <em>
            Newsletter signup coming soon. Provider selection in progress — check back shortly.
          </em>
        </p>
      </div>
    </div>
  )
}
