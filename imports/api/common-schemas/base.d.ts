type ICollectionBase = import('zod').z.infer<typeof import('./collection-base').collectionBase>

type TMongoI<T> = Omit<T, '_id' | 'createdAt' | 'updatedAt' | 'isDeleted'> & Partial<ICollectionBase>

type IPagination = import('zod').z.infer<typeof import('./options').paginationSchema>
