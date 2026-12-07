import React from 'react'
import Link from 'next/link'
import Script from 'next/script'
import type { Metadata, Viewport } from 'next'
import { ThemeProvider } from 'next-themes'

import './globals.css'
import './styles.css'
import { fontVariables } from './fonts'
import { ThemeToggle } from './components/NavToggles'
import { WhatsAppIcon, SocialLinks } from './components/Icons'
import { WHATSAPP_HREF } from '@/lib/contact'

const SITE_URL = process.env.NEXT_PUBLIC_SITE_URL ?? 'https://www.castroai.com'

export const metadata: Metadata = {
  metadataBase: new URL(SITE_URL),
  title: {
    template: '%s | Steve Castro',
    default: 'Steve Castro',
  },
  description: 'Software, hardware, and networking engineer.',
  manifest: '/manifest.json',
  icons: {
    icon: [
      { url: '/favicon.ico', sizes: '32x32', type: 'image/x-icon' },
      { url: '/castro-ai-favicon.svg', type: 'image/svg+xml' },
    ],
    apple: '/apple-touch-icon.png',
  },
}

export const viewport: Viewport = {
  themeColor: '#0B1220',
}

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en" className={fontVariables} suppressHydrationWarning>
      <body>
        <ThemeProvider attribute="class" defaultTheme="system" enableSystem disableTransitionOnChange>
        <header className="site-nav">
          <div className="site-wrapper">
            <div className="site-nav__inner">
              <Link href="/" className="site-nav__brand" aria-label="Castro AI">
                <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 300 64" height="28" aria-hidden="true">
                  <path d="M44 20H28A8 8 0 0 0 20 28V36A8 8 0 0 0 28 44H39.5" fill="none" stroke="currentColor" strokeWidth="5.5"/>
                  <circle cx="44" cy="44" r="4.5" fill="none" stroke="currentColor" strokeWidth="2.5"/>
                  <circle cx="44" cy="20" r="5" style={{ fill: 'var(--signal)' }}/>
                  <text x="72" y="44" fontFamily="Space Grotesk, sans-serif" fontWeight={700} fontSize={44} letterSpacing="-1.5" fill="currentColor">
                    Castro
                    <tspan fontFamily="JetBrains Mono, monospace" fontWeight={500} style={{ fill: 'var(--signal)' }} dx={7}>AI</tspan>
                  </text>
                </svg>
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
              <div className="nav-toggles">
                <ThemeToggle />
              </div>
            </div>
          </div>
        </header>

        <main className="site-wrapper">{children}</main>

        <footer className="site-footer">
          <div className="site-wrapper">
            <div className="site-footer__inner">
              <span>© {new Date().getFullYear()} Steve Castro</span>
              <SocialLinks />
            </div>
          </div>
        </footer>

        <a
          href={WHATSAPP_HREF}
          className="wa-float"
          target="_blank"
          rel="noopener noreferrer"
          aria-label="Message Steven on WhatsApp"
        >
          <WhatsAppIcon size={28} />
          <span className="wa-float__label">Chat on WhatsApp</span>
        </a>
        </ThemeProvider>
        <Script
          src="https://www.googletagmanager.com/gtm.js?id=G-PW1V8WL4Y2"
          strategy="afterInteractive"
        />
        <Script id="gtag-init" strategy="afterInteractive">{`
          window.dataLayer = window.dataLayer || [];
          function gtag(){dataLayer.push(arguments);}
          gtag('js', new Date());
          gtag('config', 'G-PW1V8WL4Y2');
        `}</Script>
      </body>
    </html>
  )
}
