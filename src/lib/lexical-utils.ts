type LexicalNode = {
  type: string
  tag?: string
  text?: string
  children?: LexicalNode[]
  [k: string]: unknown
}

export type TocItem = { id: string; text: string; level: 2 | 3 }

function slugify(text: string): string {
  return text
    .toLowerCase()
    .replace(/[^\w\s-]/g, '')
    .replace(/\s+/g, '-')
    .replace(/-+/g, '-')
    .trim()
}

function extractText(nodes: LexicalNode[]): string {
  return nodes
    .map((n) => (n.text ? n.text : n.children ? extractText(n.children) : ''))
    .join('')
}

export function extractHeadings(nodes: LexicalNode[]): TocItem[] {
  const items: TocItem[] = []
  for (const node of nodes) {
    if (node.type === 'heading' && (node.tag === 'h2' || node.tag === 'h3')) {
      const text = extractText(node.children ?? [])
      if (text) items.push({ id: slugify(text), text, level: node.tag === 'h2' ? 2 : 3 })
    }
    if (node.children) {
      items.push(...extractHeadings(node.children))
    }
  }
  return items
}

export function readingTime(nodes: LexicalNode[]): number {
  const text = extractText(nodes)
  const words = text.trim().split(/\s+/).filter(Boolean).length
  return Math.max(1, Math.ceil(words / 200))
}
