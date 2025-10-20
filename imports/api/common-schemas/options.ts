import { z } from 'zod'

const paginationSchema = z.object({
  currentPage: z.number().optional(),
  pageItems: z.number().optional(),
  totalCount: z.number().optional(),
  totalPages: z.number().optional(),
})

const optionsSchema = z.object({
  filtering: z.any().optional(),
  searching: z.record(z.string(), z.string()).optional(),
  sorting: z.record(z.string(), z.union([z.literal(1), z.literal(-1)])).optional(),
  fields: z.record(z.string(), z.union([z.literal(1), z.literal(0)])).optional(),
  pagination: paginationSchema.optional(),
})

const listMethodSchema = z.object({
  options: optionsSchema.optional(),
})

const listWithSlugMethodSchema = z.object({
  slug: z.string().min(1),
  options: optionsSchema.optional(),
})

export { listMethodSchema, listWithSlugMethodSchema, optionsSchema, paginationSchema }
