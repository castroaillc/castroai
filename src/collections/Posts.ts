import type { CollectionConfig } from 'payload'
import { revalidatePath } from 'next/cache'

import { slugify } from '../utilities/slugify'

export const Posts: CollectionConfig = {
  slug: 'posts',
  admin: {
    useAsTitle: 'title',
    defaultColumns: ['title', 'status', 'publishedAt', 'updatedAt'],
  },
  versions: {
    drafts: true,
  },
  hooks: {
    beforeChange: [
      async ({ data, operation }) => {
        if (operation === 'create' && data.title && !data.slug) {
          data.slug = slugify(data.title as string)
        }
        return data
      },
    ],
    afterChange: [
      async ({ doc }) => {
        if (doc.status === 'published' && doc.slug) {
          try {
            revalidatePath('/blog')
            revalidatePath(`/blog/${doc.slug}`)
            revalidatePath('/')
          } catch {
            // revalidatePath requires a Next.js request context; safe to skip outside it
          }
        }
      },
    ],
  },
  fields: [
    {
      name: 'title',
      type: 'text',
      required: true,
    },
    {
      name: 'slug',
      type: 'text',
      unique: true,
      index: true,
      admin: {
        position: 'sidebar',
        description: 'Auto-generated from title on creation. Edit to customize.',
      },
    },
    {
      name: 'status',
      type: 'select',
      options: [
        { label: 'Draft', value: 'draft' },
        { label: 'Published', value: 'published' },
      ],
      defaultValue: 'draft',
      required: true,
      admin: {
        position: 'sidebar',
      },
    },
    {
      name: 'publishedAt',
      type: 'date',
      admin: {
        position: 'sidebar',
        date: {
          pickerAppearance: 'dayAndTime',
        },
      },
    },
    {
      name: 'excerpt',
      type: 'textarea',
      admin: {
        description:
          'Short direct-answer summary shown at the top of the post. Optimized for AEO/featured snippets.',
      },
    },
    {
      name: 'coverImage',
      type: 'upload',
      relationTo: 'media',
    },
    {
      name: 'content',
      type: 'richText',
      required: true,
    },
    {
      name: 'tags',
      type: 'array',
      fields: [
        {
          name: 'tag',
          type: 'text',
          required: true,
        },
      ],
    },
    {
      name: 'crossPosts',
      label: 'Also published on',
      type: 'array',
      admin: {
        description: 'Links to where this post also lives (Dev.to, Medium, etc.)',
      },
      fields: [
        {
          name: 'platform',
          type: 'select',
          required: true,
          options: [
            { label: 'Dev.to', value: 'devto' },
            { label: 'Medium', value: 'medium' },
            { label: 'Hashnode', value: 'hashnode' },
            { label: 'LinkedIn', value: 'linkedin' },
            { label: 'X / Twitter', value: 'twitter' },
            { label: 'Substack', value: 'substack' },
            { label: 'Other', value: 'other' },
          ],
        },
        {
          name: 'url',
          type: 'text',
          required: true,
        },
      ],
    },
    {
      name: 'youtubeUrl',
      label: 'YouTube Video URL',
      type: 'text',
      admin: {
        description: 'Optional. Full YouTube URL for video posts (e.g. https://youtube.com/watch?v=…).',
      },
    },
    {
      name: 'episodeLink',
      label: 'Episode Link',
      type: 'text',
      admin: {
        description: 'Optional. URL to a companion video series episode.',
      },
    },
    {
      name: 'seo',
      type: 'group',
      label: 'SEO',
      fields: [
        {
          name: 'metaTitle',
          type: 'text',
          label: 'Meta Title',
        },
        {
          name: 'metaDescription',
          type: 'textarea',
          label: 'Meta Description',
        },
        {
          name: 'ogImage',
          type: 'upload',
          relationTo: 'media',
          label: 'OG Image',
        },
      ],
    },
  ],
  timestamps: true,
}
