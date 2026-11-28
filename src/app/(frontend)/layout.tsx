import React from 'react'
import Link from 'next/link'
import type { Metadata } from 'next'
import { ThemeProvider } from 'next-themes'

import './globals.css'
import './styles.css'
import { fontVariables } from './fonts'

const SITE_URL = process.env.NEXT_PUBLIC_SITE_URL ?? 'https://castroai.com'

export const metadata: Metadata = {
  metadataBase: new URL(SITE_URL),
  title: {
    template: '%s | Steve Castro',
    default: 'Steve Castro',
  },
  description: 'Software, hardware, and networking engineer.',
}

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en" className={fontVariables} suppressHydrationWarning>
      <body>
        <ThemeProvider attribute="class" defaultTheme="system" enableSystem disableTransitionOnChange>
        <header className="site-nav">
          <div className="site-wrapper">
            <div className="site-nav__inner">
              <Link href="/" className="site-nav__brand">
                Steve Castro
              </Link>
              <nav aria-label="Main navigation">
                <ul className="site-nav__links">
                  <li>
                    <Link href="/blog">Blog</Link>
                  </li>
                  <li>
                    <Link href="/about">About</Link>
                  </li>
                  <li>
                    <Link href="/newsletter">Newsletter</Link>
                  </li>
                </ul>
              </nav>
            </div>
          </div>
        </header>

        <main className="site-wrapper">{children}</main>

        <footer className="site-footer">
          <div className="site-wrapper">
            <div className="site-footer__inner">
              <span>© {new Date().getFullYear()} Steve Castro</span>
              <Link href="/admin" aria-label="Admin panel">
                Admin
              </Link>
            </div>
          </div>
        </footer>
        </ThemeProvider>
      </body>
    </html>
  )
}
