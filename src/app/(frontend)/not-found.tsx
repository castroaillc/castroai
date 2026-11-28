import React from 'react'
import Link from 'next/link'
import type { Metadata } from 'next'

export const metadata: Metadata = {
  title: 'Page not found',
}

export default function NotFound() {
  return (
    <div className="page-header" style={{ textAlign: 'center', padding: '4rem 1rem' }}>
      <h1 className="page-header__title">404</h1>
      <p className="page-header__sub">That page doesn&rsquo;t exist.</p>
      <Link href="/" className="btn btn-ghost" style={{ marginTop: '1.5rem', display: 'inline-block' }}>
        Back to home
      </Link>
    </div>
  )
}
