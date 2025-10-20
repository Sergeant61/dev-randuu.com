import { z } from 'zod'

export const collectionBase = z.object({
  _id: z.string(),
  createdAt: z.date(),
  updatedAt: z.date(),
  deletedAt: z.date().optional(),
})
