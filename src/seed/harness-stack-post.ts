import { getPayload } from 'payload'
import sharp from 'sharp'
import config from '../payload.config'

// ─── Cover image SVG ────────────────────────────────────────────────────────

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

  <!-- Background + dot grid -->
  <rect width="1200" height="630" fill="#0B1220"/>
  <rect width="1200" height="630" fill="url(#grid)" opacity="0.6"/>

  <!-- Accent bar -->
  <rect width="1200" height="5" fill="url(#bar)"/>

  <!-- Logo -->
  <text x="64" y="90" font-family="'Helvetica Neue',Helvetica,Arial,sans-serif" font-size="24">
    <tspan font-weight="700" fill="#E6EBF3" letter-spacing="-0.5">Castro</tspan><tspan font-weight="500" fill="#FF7A45" dx="3">AI</tspan>
  </text>

  <!-- Column divider -->
  <line x1="640" y1="128" x2="640" y2="510" stroke="#22304A" stroke-width="1"/>

  <!-- Title (left column) -->
  <text x="64" y="268" font-family="'Helvetica Neue',Helvetica,Arial,sans-serif" font-weight="700" font-size="76" fill="#E6EBF3" letter-spacing="-2">The</text>
  <text x="64" y="352" font-family="'Helvetica Neue',Helvetica,Arial,sans-serif" font-weight="700" font-size="76" fill="#E6EBF3" letter-spacing="-2">Harness</text>
  <text x="64" y="436" font-family="'Helvetica Neue',Helvetica,Arial,sans-serif" font-weight="700" font-size="76" fill="#E6EBF3" letter-spacing="-2">Stack</text>

  <!-- Layer 1: Agent Loop -->
  <rect x="668" y="160" width="468" height="56" rx="10" fill="#16213A"/>
  <rect x="668" y="160" width="4"   height="56" rx="2"  fill="#FF7A45"/>
  <text x="690" y="195" font-family="'Helvetica Neue',Helvetica,Arial,sans-serif" font-weight="600" font-size="17" fill="#E6EBF3">Agent Loop</text>
  <line x1="902" y1="216" x2="902" y2="226" stroke="#22304A" stroke-width="1.5"/>

  <!-- Layer 2: Tool Registry -->
  <rect x="668" y="226" width="468" height="56" rx="10" fill="#16213A"/>
  <rect x="668" y="226" width="4"   height="56" rx="2"  fill="#6E9BFF"/>
  <text x="690" y="261" font-family="'Helvetica Neue',Helvetica,Arial,sans-serif" font-weight="600" font-size="17" fill="#E6EBF3">Tool Registry</text>
  <line x1="902" y1="282" x2="902" y2="292" stroke="#22304A" stroke-width="1.5"/>

  <!-- Layer 3: Permission System -->
  <rect x="668" y="292" width="468" height="56" rx="10" fill="#16213A"/>
  <rect x="668" y="292" width="4"   height="56" rx="2"  fill="#6E9BFF"/>
  <text x="690" y="327" font-family="'Helvetica Neue',Helvetica,Arial,sans-serif" font-weight="600" font-size="17" fill="#E6EBF3">Permission System</text>
  <line x1="902" y1="348" x2="902" y2="358" stroke="#22304A" stroke-width="1.5"/>

  <!-- Layer 4: Context Management -->
  <rect x="668" y="358" width="468" height="56" rx="10" fill="#16213A"/>
  <rect x="668" y="358" width="4"   height="56" rx="2"  fill="#6E9BFF"/>
  <text x="690" y="393" font-family="'Helvetica Neue',Helvetica,Arial,sans-serif" font-weight="600" font-size="17" fill="#E6EBF3">Context Management</text>
  <line x1="902" y1="414" x2="902" y2="424" stroke="#22304A" stroke-width="1.5"/>

  <!-- Layer 5: Hooks -->
  <rect x="668" y="424" width="468" height="56" rx="10" fill="#16213A"/>
  <rect x="668" y="424" width="4"   height="56" rx="2"  fill="#9AA6BC"/>
  <text x="690" y="459" font-family="'Helvetica Neue',Helvetica,Arial,sans-serif" font-weight="600" font-size="17" fill="#E6EBF3">Hooks</text>

  <!-- Footer -->
  <line x1="64" y1="547" x2="1136" y2="547" stroke="#22304A" stroke-width="1"/>
  <text x="64"   y="580" font-family="'Helvetica Neue',Helvetica,Arial,sans-serif" font-weight="500" font-size="18" fill="#9AA6BC">Steven Castro</text>
  <text x="1136" y="580" font-family="'Helvetica Neue',Helvetica,Arial,sans-serif" font-size="18" fill="#9AA6BC" text-anchor="end">castroai.com</text>
</svg>`

// ─── Lexical helpers ─────────────────────────────────────────────────────────

type LexicalFormat = 0 | 1 | 2 | 4 | 8 | 16 | 32 | 64

function t(str: string, format: LexicalFormat = 0) {
  return { detail: 0, format, mode: 'normal' as const, style: '', text: str, type: 'text' as const, version: 1 }
}

function p(...children: ReturnType<typeof t>[]) {
  return { children, direction: 'ltr' as const, format: '' as const, indent: 0, type: 'paragraph' as const, version: 1 }
}

function h2(...children: ReturnType<typeof t>[]) {
  return { children, direction: 'ltr' as const, format: '' as const, indent: 0, type: 'heading' as const, tag: 'h2' as const, version: 1 }
}

function h3(...children: ReturnType<typeof t>[]) {
  return { children, direction: 'ltr' as const, format: '' as const, indent: 0, type: 'heading' as const, tag: 'h3' as const, version: 1 }
}

const b = (str: string) => t(str, 1)

// ─── Post content ─────────────────────────────────────────────────────────────

const content = {
  root: {
    children: [
      p(t("Every AI coding tool — Claude Code, Cursor, Copilot — ships with an LLM at the center. But the LLM is only a small part of the picture. The part most engineers don't think about is the harness: the layer between the model and your machine that decides what tools exist, what the model is allowed to do, how context flows in, and what happens when the model calls a tool. That layer is a stack. And understanding it changes how you build on top of it.")),

      h2(t("What the harness is")),
      p(t("When you ask Claude Code to fix a bug, the model doesn't reach directly into your filesystem. It emits a structured tool call — something like "), b("Read({file_path: \"src/lib/auth.ts\"})"), t(" — and the harness intercepts that, checks permissions, executes the syscall, and feeds the result back as a tool result message. The model never touched your disk. The harness did.")),
      p(t("This distinction matters because the harness is where reliability, security, and extensibility actually live. The model is stateless and probabilistic. The harness is deterministic and owns the execution loop.")),

      h2(t("The core layers")),

      h3(t("1. The tool registry")),
      p(t("Tools are the vocabulary the model can speak. Each tool has a name, a JSON Schema describing its parameters, and a handler function. The harness validates every call against the schema before the handler runs — the model can't pass malformed input through to your filesystem.")),
      p(t("Claude Code ships with ~20 built-in tools: Read, Edit, Write, Bash, WebFetch, and others. MCP (Model Context Protocol) lets you register external tools the same way — your internal API, a database, a docs server. The model treats them identically.")),

      h3(t("2. The permission system")),
      p(t("Not every tool call gets executed automatically. The harness classifies operations by risk — file reads are low-risk, Bash commands that delete things are high-risk — and routes high-risk calls through a permission prompt before running. Users can pre-approve patterns in settings.json (\"allow all npm commands\"), and hooks can intercept calls before the prompt fires.")),
      p(t("The model has no visibility into this. It emits the call; the harness decides what happens next.")),

      h3(t("3. Context management and compression")),
      p(t("LLMs have fixed context windows. The harness manages what goes in and what gets summarized. Tool results are trimmed. Long files get chunked. When the conversation grows past a threshold, prior turns get compressed into a summary that preserves semantics without the token cost.")),
      p(t("This is the layer that makes long coding sessions feel coherent even though the model is stateless. The harness is doing the stateful bookkeeping.")),

      h3(t("4. The hooks system")),
      p(t("Hooks are shell commands that fire on harness events: before a tool call, after it completes, when a user message arrives. They run outside the model's loop — the model never sees them — and their output feeds back into context as a system-level message.")),
      p(t("Hooks are how you wire in custom behavior without modifying the model or the tool registry. Memory systems, logging, linting on save, automatic test runs after edits — all hooks. They make the harness composable.")),

      h3(t("5. The agent loop")),
      p(t("The harness runs the agentic loop: send message → receive response → if response has tool calls, run them → append results → send again. It manages turn structure, tracks which tool calls are in-flight, and handles errors (tool not found, timeout, permission denied) without crashing the session.")),
      p(t("This loop is what turns a single-shot API call into a multi-step agent. The model participates in each turn; the harness owns the loop.")),

      h2(t("Why this matters for builders")),
      p(t("If you're building on top of an AI coding tool — writing custom MCP servers, designing hooks, building plugins — you're building on the harness stack. The model's capabilities are fixed (until the next version ships). The harness is where you have leverage.")),
      p(t("A well-designed harness is:")),
      p(b("Observable. "), t("Every tool call, permission decision, and hook invocation is logged and attributable. You can reason about what the agent did and why.")),
      p(b("Composable. "), t("New tools, hooks, and permissions can be layered in without touching the core loop. The model picks up new tools automatically.")),
      p(b("Safe by default. "), t("Destructive operations require explicit confirmation. The blast radius of a bad model output is bounded by the permission system, not by hoping the model is careful.")),

      h2(t("What I'm building on this")),
      p(t("I've been running Claude Code as my primary coding environment for several months. The harness stack is what I spend most of my architectural attention on — not prompt engineering, not model selection. Hooks that keep memory across sessions. MCP servers that surface internal tooling directly in the agent loop. Permission configs tuned to the project's risk profile.")),
      p(t("I'll be writing more about specific patterns as I build them out. If you're doing similar work, reach out.")),
    ],
    direction: 'ltr' as const,
    format: '' as const,
    indent: 0,
    type: 'root' as const,
    version: 1,
  },
}

// ─── Seed ─────────────────────────────────────────────────────────────────────

async function uploadCover(payload: Awaited<ReturnType<typeof getPayload>>) {
  const existing = await payload.find({
    collection: 'media',
    where: { filename: { equals: 'harness-stack-cover.png' } },
    limit: 1,
    depth: 0,
  })

  if (existing.docs.length > 0) {
    const doc = existing.docs[0]
    // If the stored URL is a local-disk path the blob adapter was disabled during
    // the last seed run; delete and re-upload so the file lands in Vercel Blob.
    if (typeof doc.url === 'string' && doc.url.startsWith('/api/media/file/')) {
      console.log('Cover image has local-disk URL — deleting and re-uploading to Vercel Blob…')
      await payload.delete({ collection: 'media', id: doc.id })
    } else {
      console.log('Cover image already in Vercel Blob, reusing.')
      return doc
    }
  }

  console.log('Rasterizing cover SVG → PNG via sharp…')
  const pngBuffer = await sharp(Buffer.from(COVER_SVG, 'utf-8'))
    .png({ compressionLevel: 9 })
    .toBuffer()

  console.log(`PNG size: ${(pngBuffer.length / 1024).toFixed(1)} KB`)

  const media = await payload.create({
    collection: 'media',
    data: { alt: 'The Harness Stack — layered diagram of the five components of an AI coding agent harness' },
    file: {
      data: pngBuffer,
      mimetype: 'image/png',
      name: 'harness-stack-cover.png',
      size: pngBuffer.length,
    },
  })

  console.log(`Uploaded cover image (id: ${media.id})`)
  return media
}

async function seed() {
  const payload = await getPayload({ config })

  const cover = await uploadCover(payload)

  const existing = await payload.find({
    collection: 'posts',
    where: { slug: { equals: 'the-harness-stack' } },
    limit: 1,
    depth: 0,
  })

  if (existing.docs.length > 0) {
    const post = existing.docs[0]
    console.log(`Post already exists (id: ${post.id}), updating images…`)
    await payload.update({
      collection: 'posts',
      id: post.id,
      data: {
        coverImage: cover.id,
        seo: {
          metaTitle: 'The Harness Stack — Steven Castro',
          metaDescription:
            'Understanding the layer between the LLM and your machine: tool registry, permissions, context management, hooks, and the agent loop.',
          ogImage: cover.id,
        },
      },
    })
    console.log(`Updated post with cover image.`)
    console.log(`Edit at /admin/collections/posts/${post.id}`)
    process.exit(0)
  }

  const post = await payload.create({
    collection: 'posts',
    data: {
      title: 'The Harness Stack',
      slug: 'the-harness-stack',
      status: 'draft',
      coverImage: cover.id,
      excerpt:
        'Every AI coding tool ships with an LLM. The part most engineers overlook is the harness — the deterministic layer between the model and your machine that owns tools, permissions, context, hooks, and the agent loop.',
      content,
      tags: [
        { tag: 'AI Engineering' },
        { tag: 'Claude Code' },
        { tag: 'Agent Architecture' },
      ],
      seo: {
        metaTitle: 'The Harness Stack — Steven Castro',
        metaDescription:
          'Understanding the layer between the LLM and your machine: tool registry, permissions, context management, hooks, and the agent loop.',
        ogImage: cover.id,
      },
    },
  })

  console.log(`Created draft post: "${post.title}" (id: ${post.id})`)
  console.log(`Edit at /admin/collections/posts/${post.id}`)
  process.exit(0)
}

seed().catch((err) => {
  console.error(err)
  process.exit(1)
})
