interface IQueryOptions<T extends MongoDocument> {
  filtering?: import('meteor/mongo').Mongo.Selector<T> & { keyword?: string }
  searching?: Record<string, string>
  pagination?: {
    currentPage?: number
    pageItems?: number
  }
  sorting?: import('meteor/mongo').Mongo.Options<T>['sort']
  fields?: import('meteor/mongo').Mongo.Options<T>['fields']
  mongoOptions?: import('meteor/mongo').Mongo.Options<T>
}

interface IFetchByIndexOptions<T extends MongoDocument> {
  collection: import('meteor/mongo').Mongo.Collection<T, T>
  selector?: import('meteor/mongo').Mongo.Selector<T>
  options?: IQueryOptions<T>
  index?: any
  showDeleted?: boolean
}

interface IIndexOptions<T extends MongoDocument> {
  collection: import('meteor/mongo').Mongo.Collection<T, T>
  fields: string[]
}
