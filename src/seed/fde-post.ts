import { getPayload } from 'payload'
import sharp from 'sharp'
import config from '../payload.config'

const SLUG = 'what-is-a-forward-deployed-engineer'
const TITLE = 'What Is a Forward Deployed Engineer?'
const COVER_FILENAME = 'forward-deployed-engineer-cover.png'

const EXCERPT =
  'A forward deployed engineer is a senior software engineer who embeds with your team and ships production software tied to one business metric. Not a deck, not a recommendations report: deployed code, measured against a number you already care about.'

const SEO = {
  metaTitle: 'What Is a Forward Deployed Engineer?',
  metaDescription:
    'A forward deployed engineer embeds with your team and ships working software tied to a KPI. How the role works, how it compares to consultants, and when to hire one.',
}

// ─── Cover image SVG ────────────────────────────────────────────────────────

const FONT = `'Helvetica Neue',Helvetica,Arial,sans-serif`

function layer(y: number, label: string, accent: string, connector: boolean) {
  return `
  <rect x="668" y="${y}" width="468" height="64" rx="10" fill="#16213A"/>
  <rect x="668" y="${y}" width="4" height="64" rx="2" fill="${accent}"/>
  <text x="690" y="${y + 39}" font-family="${FONT}" font-weight="600" font-size="19" fill="#E6EBF3">${label}</text>
  ${connector ? `<line x1="902" y1="${y + 64}" x2="902" y2="${y + 80}" stroke="#22304A" stroke-width="1.5"/>` : ''}`
}

const COVER_SVG = `<svg xmlns="http://www.w3.org/2000/svg" width="1200" height="630">
  <defs>
    <pattern id="grid" x="0" y="0" width="36" height="36" patternUnits="userSpaceOnUse">
      <circle cx="1" cy="1" r="1.2" fill="#22304A"/>
    </pattern>
    <linearGradient id="bar" x1="0" y1="0" x2="1200" y2="0" gradientUnits="userSpaceOnUse">
      <stop offset="0%" stop-color="#FF7A45"/>
      <stop offset="100%" stop-color="#6E9BFF"/>
    </linearGradient>
  </defs>
  <rect width="1200" height="630" fill="#0B1220"/>
  <rect width="1200" height="630" fill="url(#grid)" opacity="0.6"/>
  <rect width="1200" height="5" fill="url(#bar)"/>
  <text x="64" y="90" font-family="${FONT}" font-size="24">
    <tspan font-weight="700" fill="#E6EBF3" letter-spacing="-0.5">Castro</tspan><tspan font-weight="500" fill="#FF7A45" dx="3">AI</tspan>
  </text>
  <line x1="640" y1="128" x2="640" y2="510" stroke="#22304A" stroke-width="1"/>
  <text x="64" y="220" font-family="${FONT}" font-weight="700" font-size="68" fill="#E6EBF3" letter-spacing="-2">What Is a</text>
  <text x="64" y="300" font-family="${FONT}" font-weight="700" font-size="68" fill="#FF7A45" letter-spacing="-2">Forward</text>
  <text x="64" y="380" font-family="${FONT}" font-weight="700" font-size="68" fill="#FF7A45" letter-spacing="-2">Deployed</text>
  <text x="64" y="460" font-family="${FONT}" font-weight="700" font-size="68" fill="#E6EBF3" letter-spacing="-2">Engineer?</text>
  ${layer(160, '01  Pick the number', '#FF7A45', true)}
  ${layer(240, '02  Embed with the team', '#6E9BFF', true)}
  ${layer(320, '03  Ship every week', '#6E9BFF', true)}
  ${layer(400, '04  Hand it off', '#9AA6BC', false)}
  <line x1="64" y1="547" x2="1136" y2="547" stroke="#22304A" stroke-width="1"/>
  <text x="64" y="580" font-family="${FONT}" font-weight="500" font-size="18" fill="#9AA6BC">Steven Castro</text>
  <text x="1136" y="580" font-family="${FONT}" font-size="18" fill="#9AA6BC" text-anchor="end">castroai.com</text>
</svg>`

// ─── Lexical helpers ─────────────────────────────────────────────────────────

type Inline = Record<string, unknown>

const base = { direction: 'ltr' as const, format: '' as const, indent: 0, version: 1 }

function t(text: string, format = 0): Inline {
  return { detail: 0, format, mode: 'normal', style: '', text, type: 'text', version: 1 }
}
const b = (text: string) => t(text, 1)

function a(text: string, url: string): Inline {
  return {
    ...base,
    type: 'link',
    version: 3,
    fields: { url, newTab: false, linkType: 'custom' },
    children: [t(text)],
  }
}

const p = (...children: Inline[]) => ({ ...base, type: 'paragraph', textFormat: 0, children })
const h2 = (text: string) => ({ ...base, type: 'heading', tag: 'h2', children: [t(text)] })

function list(kind: 'bullet' | 'number', items: Inline[][]) {
  return {
    ...base,
    type: 'list',
    listType: kind,
    tag: kind === 'bullet' ? 'ul' : 'ol',
    start: 1,
    children: items.map((children, i) => ({ ...base, type: 'listitem', value: i + 1, children })),
  }
}

// ─── Post content ────────────────────────────────────────────────────────────

const content = {
  root: {
    ...base,
    type: 'root',
    children: [
      h2('The short answer'),
      p(
        t('A forward deployed engineer (FDE) is a senior software engineer who works inside a customer’s team, close to the people with the problem, and ships production software that solves it. The deliverable is not a report or a recommendation. It is deployed code, tied to a number the business already cares about.'),
      ),
      p(
        t('“Forward deployed” is the important part. Most engineers sit behind a product, a ticket queue, and two layers of managers. An FDE sits at the front: in your standups, your Slack, your repos, and often on calls with your customers. They hear the problem first-hand and fix it where it lives.'),
      ),

      h2('Where the term comes from'),
      p(
        t('The title was popularized by Palantir, which sent engineers to work on-site with customers and turn a general platform into something that solved one organization’s specific problem. More recently, AI companies have adopted the role for the same reason: a powerful general tool only creates value once someone wires it into a real workflow, with real data, under real constraints.'),
      ),
      p(
        t('The pattern applies well beyond those companies. Any business with a problem that is part technical and part operational can use someone who understands both and can ship.'),
      ),

      h2('What a forward deployed engineer actually does'),
      p(t('The day-to-day varies, but the shape of the work is consistent.')),
      list('number', [
        [b('Pick the number. '), t('The work starts with one metric: win rate, cost per lead, cycle time, uptime, cloud spend. If nobody can say how it is measured today, that is the first thing to fix.')],
        [b('Find the real constraint. '), t('The stated problem (“we need a new CRM”) is often not the actual problem (“leads sit unassigned for two days”). The first week goes to talking with the people doing the work and reading the systems they use.')],
        [b('Ship small and often. '), t('Production-grade releases every week, each one small enough to measure. No six-month build followed by a big reveal.')],
        [b('Report against the metric. '), t('A short written update each week: what shipped, what moved, and what is next.')],
        [b('Hand it off. '), t('Documentation, runbooks, and a team that owns the result. A good FDE is trying to make themselves unnecessary for that problem.')],
      ]),

      h2('How it compares to the alternatives'),
      p(
        b('Traditional consultant. '),
        t('Delivers recommendations and slide decks, usually through periodic workshops, and is measured by whether the report was delivered. Useful for strategy; someone else still has to build it.'),
      ),
      p(
        b('Agency. '),
        t('Delivers a scoped project at arm’s length, usually through a project manager, and is measured by whether the spec was met. A good fit when the spec is clear and stable.'),
      ),
      p(
        b('Full-time hire. '),
        t('Owns the work for the long term, but takes months to recruit and usually covers one specialty. The right answer for work you will need forever.'),
      ),
      p(
        b('Forward deployed engineer. '),
        t('Delivers working software in production, embedded with your team daily, and is measured by a business KPI. Starts in days and covers the full stack plus the business context.'),
      ),
      p(
        t('None of these is wrong. An FDE fits best in between: the problem is important, a little ambiguous, and you need it solved in production now.'),
      ),

      h2('What makes a good one'),
      p(t('The title matters less than the traits.')),
      list('bullet', [
        [b('Breadth. '), t('The constraint might be in the UI, the API, the database, the cloud bill, or the compliance audit. Someone who has worked in every layer can fix it where it is instead of passing it between specialists.')],
        [b('Business fluency. '), t('They can talk to a VP of Sales about pipeline velocity and to an engineer about query plans, and translate between the two.')],
        [b('Comfort with ambiguity. '), t('The first week rarely matches the brief. Good FDEs treat that as information, not scope creep.')],
        [b('Clear writing. '), t('Weekly updates, decision records, and handoff docs are as much a part of the job as the code.')],
        [b('Judgment about what not to build. '), t('Sometimes the highest-leverage fix is a config change, a deleted process, or an off-the-shelf tool.')],
      ]),

      h2('When you need one, and when you don’t'),
      p(b('You probably need one if:')),
      list('bullet', [
        [t('A team outside engineering (sales, marketing, operations) has a problem software could fix, but it never makes it to the top of the engineering roadmap.')],
        [t('You are about to sign an enterprise or government deal that depends on security or compliance work (HIPAA, FedRAMP) you have not done yet.')],
        [t('Hiring would take months and the problem cannot wait.')],
        [t('You tried an agency and got something that matched the spec but did not move the number.')],
      ]),
      p(b('You probably don’t if:')),
      list('bullet', [
        [t('The work is well defined, stable, and could be written up as a fixed spec.')],
        [t('You need permanent, long-term ownership of a system. Hire for that.')],
        [t('Nobody can name the metric that would tell you it worked.')],
      ]),

      h2('How I work as a forward deployed engineer'),
      p(
        t('I have spent 10+ years building across frontend, backend, cloud, DevOps, and compliance, at companies including Cisco, Fox, RVO Health, BNP Paribas, Weill Cornell, and Mount Sinai. As an FDE, I embed with whichever team owns the KPI that matters most right now (sales, marketing, operations, or engineering) and tie every week of work to it.'),
      ),
      p(
        t('Engagements follow the steps above: pick the number, embed, ship every week, hand it off. They can be project-based, retainer, or fractional.'),
      ),
      p(
        t('If you have a number that needs to move, tell me what it is and what is in the way. '),
        a('Let’s talk', '/#contact'),
        t(': message me on WhatsApp or book a 30-minute Google Meet.'),
      ),
    ],
  },
}

// ─── Seed ────────────────────────────────────────────────────────────────────

async function uploadCover(payload: Awaited<ReturnType<typeof getPayload>>) {
  const existing = await payload.find({
    collection: 'media',
    where: { filename: { equals: COVER_FILENAME } },
    limit: 1,
    depth: 0,
  })
  if (existing.docs.length > 0) {
    console.log('Cover image already uploaded, reusing.')
    return existing.docs[0]
  }

  const png = await sharp(Buffer.from(COVER_SVG, 'utf-8')).png({ compressionLevel: 9 }).toBuffer()
  const media = await payload.create({
    collection: 'media',
    data: { alt: 'What Is a Forward Deployed Engineer? Pick the number, embed, ship every week, hand it off.' },
    file: { data: png, mimetype: 'image/png', name: COVER_FILENAME, size: png.length },
  })
  console.log(`Uploaded cover image (id: ${media.id}, ${(png.length / 1024).toFixed(1)} KB)`)
  return media
}

async function seed() {
  if (process.argv.includes('--cover-only')) {
    await sharp(Buffer.from(COVER_SVG, 'utf-8')).png().toFile(process.argv.at(-1)!)
    console.log('Wrote cover preview')
    process.exit(0)
  }

  const payload = await getPayload({ config })
  const cover = await uploadCover(payload)

  const data = {
    title: TITLE,
    slug: SLUG,
    status: 'published' as const,
    _status: 'published' as const,
    publishedAt: new Date().toISOString(),
    excerpt: EXCERPT,
    coverImage: cover.id,
    content: content as never,
    tags: [
      { tag: 'Forward Deployed Engineering' },
      { tag: 'Consulting' },
      { tag: 'Engineering Leadership' },
    ],
    seo: { ...SEO, ogImage: cover.id },
  }

  const existing = await payload.find({
    collection: 'posts',
    where: { slug: { equals: SLUG } },
    limit: 1,
    depth: 0,
  })

  const post =
    existing.docs.length > 0
      ? await payload.update({ collection: 'posts', id: existing.docs[0].id, data })
      : await payload.create({ collection: 'posts', data })

  console.log(`${existing.docs.length > 0 ? 'Updated' : 'Published'} post "${post.title}" (id: ${post.id})`)
  console.log(`Live at /blog/${SLUG} within ~60s (ISR)`)
  process.exit(0)
}

seed().catch((err) => {
  console.error(err)
  process.exit(1)
})
