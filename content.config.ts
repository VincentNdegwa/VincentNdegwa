import { defineCollection, defineContentConfig, z } from '@nuxt/content'
import { asSitemapCollection } from '@nuxtjs/sitemap/content'

const createBaseSchema = () => z.object({
  title: z.string(),
  description: z.string()
})

const createButtonSchema = () => z.object({
  label: z.string(),
  icon: z.string().optional(),
  to: z.string().optional(),
  color: z.enum(['primary', 'neutral', 'success', 'warning', 'error', 'info']).optional(),
  size: z.enum(['xs', 'sm', 'md', 'lg', 'xl']).optional(),
  variant: z.enum(['solid', 'outline', 'subtle', 'soft', 'ghost', 'link']).optional(),
  target: z.enum(['_blank', '_self']).optional()
})

const createImageSchema = () => z.object({
  src: z.string().editor({ input: 'media' }),
  alt: z.string()
})

const createAuthorSchema = () => z.object({
  name: z.string(),
  description: z.string().optional(),
  username: z.string().optional(),
  twitter: z.string().optional(),
  to: z.string().optional(),
  avatar: createImageSchema().optional()
})

const createMetricSchema = () => z.object({
  value: z.string(),
  label: z.string()
})

export default defineContentConfig({
  collections: {
    index: defineCollection({
      type: 'page',
      source: 'index.yml',
      schema: z.object({
        hero: z.object({
          status: z.string(),
          unavailableStatus: z.string(),
          headline: z.string(),
          intro: z.string(),
          image: createImageSchema(),
          portrait: createImageSchema()
        }),
        work: createBaseSchema(),
        platform: createBaseSchema().extend({
          facts: z.array(createMetricSchema()),
          link: z.object({
            label: z.string(),
            to: z.string()
          }),
          // A diagram spec for public/assets/diagrams/diagram.js
          diagram: z.record(z.string(), z.any())
        }),
        experience: z.object({
          title: z.string(),
          items: z.array(z.object({
            date: z.string(),
            position: z.string(),
            summary: z.string(),
            company: z.object({
              name: z.string()
            })
          }))
        }),
        tools: z.object({
          title: z.string(),
          items: z.array(z.object({
            name: z.string(),
            // File name in public/assets/icons
            icon: z.string(),
            shape: z.enum(['land', 'tall']).optional()
          }))
        }),
        method: z.object({
          title: z.string(),
          statement: z.string(),
          highlight: z.string(),
          steps: z.array(createBaseSchema())
        }),
        notes: z.object({
          title: z.string(),
          github: z.object({
            label: z.string(),
            username: z.string(),
            url: z.string()
          })
        }),
        contact: createBaseSchema()
      })
    }),
    projects: defineCollection({
      type: 'data',
      source: 'projects/*.yml',
      schema: z.object({
        title: z.string().nonempty(),
        summary: z.string().nonempty(),
        description: z.string().nonempty(),
        image: z.string().editor({ input: 'media' }).optional(),
        // What the product is, beside its name on the home page
        category: z.string().optional(),
        // Screenshot for the home page; a project needs this and a url to appear there
        cover: z.string().editor({ input: 'media' }).optional(),
        url: z.string().optional(),
        repository: z.string().optional(),
        confidential: z.boolean().optional(),
        featured: z.boolean().optional(),
        order: z.number().optional(),
        metrics: z.array(createMetricSchema()).optional(),
        tags: z.array(z.string()),
        date: z.date()
      })
    }),
    blog: defineCollection(asSitemapCollection({
      type: 'page',
      source: 'blog/*.md',
      schema: z.object({
        minRead: z.number(),
        date: z.date(),
        image: z.string().nonempty().editor({ input: 'media' }),
        author: createAuthorSchema()
      })
    })),
    pages: defineCollection({
      type: 'page',
      source: [
        { include: 'projects.yml' },
        { include: 'blog.yml' }
      ],
      schema: z.object({
        links: z.array(createButtonSchema())
      })
    }),
    speaking: defineCollection({
      type: 'page',
      source: 'speaking.yml',
      schema: z.object({
        links: z.array(createButtonSchema()),
        events: z.array(z.object({
          category: z.enum(['Live talk', 'Podcast', 'Conference']),
          title: z.string(),
          date: z.date(),
          location: z.string(),
          url: z.string().optional()
        }))
      })
    }),
    about: defineCollection({
      type: 'page',
      source: 'about.yml',
      schema: z.object({
        content: z.object({}),
        images: z.array(createImageSchema())
      })
    })
  }
})
