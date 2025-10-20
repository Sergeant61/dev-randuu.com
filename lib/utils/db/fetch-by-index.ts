import { Mongo } from 'meteor/mongo'
import { EasySearch } from './easy-search'

export const FetchByIndex = class FetchByIndex<T extends MongoDocument> {
  private collection: Mongo.Collection<T>
  private selector: Mongo.Selector<T>
  private options: IFetchByIndexOptions<T>['options']
  private index: InstanceType<typeof EasySearch.Index<T>>
  private keyword: string | undefined
  private showDeleted: boolean

  constructor(options: IFetchByIndexOptions<T>) {
    this.collection = options.collection
    this.selector = options.selector || {}
    this.options = options.options
    this.index = options.index
    this.showDeleted = options.showDeleted || false
  }

  static find<T extends MongoDocument>(options: IFetchByIndexOptions<T>) {
    return new this(options)
  }

  cursor() {
    let cursor: Mongo.Cursor<T> | null = null

    const filtering = this.options?.filtering
    if (filtering) {
      this.keyword = filtering.keyword

      const filterQuery = Object.keys(filtering).reduce((obj, key) => {
        if (key === 'keyword') return obj
        const value = filtering[key as keyof Mongo.Selector<T>]
        if (!value) return obj

        obj[key as keyof Mongo.Selector<T>] = value
        return obj
      }, {} as Mongo.Selector<T>)

      this.selector = { ...filterQuery, ...this.selector }
    }

    const searching = this.options?.searching
    if (searching) {
      const searchingQuery = Object.keys(searching).reduce(
        (obj, key) => {
          const value = searching[key]
          if (!value || typeof value !== 'string') return obj

          obj.push({
            [key]: {
              $regex: value,
              $options: 'i',
            },
          })
          return obj
        },
        [] as Array<Record<string, { $regex: string; $options: string }>>
      )

      if (searchingQuery.length > 0) {
        this.selector = { $or: searchingQuery, ...this.selector }
      }
    }

    if (!this.showDeleted) {
      this.selector = { ...this.selector, deletedAt: { $exists: false } }
    }

    if (this.keyword && this.index) {
      cursor = this.index.search(this.keyword, this.selector)
    } else {
      cursor = this.collection.find(this.selector)
    }

    return cursor
  }

  async fetchAsync() {
    const cursor = this.cursor()

    //TODO: showDeleted
    const result: {
      options: {
        pagination: {
          currentPage: number
          pageItems: number
          totalCount: number
          totalPages: number
        }
        sorting: Record<string, 1 | -1>
        fields: Record<string, 1 | 0>
      }
      datas: T[]
    } = {
      options: {
        pagination: {
          currentPage: 1,
          pageItems: 0,
          totalCount: 0,
          totalPages: 0,
        },
        sorting: {},
        fields: {},
      },
      datas: [],
    }

    if (!cursor) {
      return result
    }

    const mongoOptions: Mongo.Options<T> = {}
    const totalCount = await cursor.countAsync()

    const sorting = this.options?.sorting
    if (sorting) {
      result.options.sorting = sorting as Record<string, 1 | -1>
      mongoOptions.sort = sorting
    }

    result.options.pagination.pageItems = totalCount
    result.options.pagination.totalCount = totalCount
    result.options.pagination.totalPages = 0

    const pagination = this.options?.pagination || {}
    const currentPage = pagination.currentPage || result.options.pagination.currentPage
    let pageItems = pagination.pageItems || result.options.pagination.totalCount
    pageItems = pageItems > 100 ? 100 : pageItems

    mongoOptions.skip = (currentPage - 1) * pageItems
    mongoOptions.limit = pageItems
    result.options.pagination.currentPage = currentPage
    result.options.pagination.pageItems = pageItems
    result.options.pagination.totalPages = totalCount ? Math.ceil(totalCount / pageItems) : 0

    const fields = this.options?.fields
    if (fields) {
      result.options.fields = fields as Record<string, 0 | 1>
      mongoOptions.projection = fields
    }

    if (this.keyword && this.index) {
      result.datas = await this.index.search(this.keyword, this.selector, mongoOptions).fetchAsync()
    } else {
      result.datas = await this.collection.find(this.selector, mongoOptions).fetchAsync()
    }

    return result
  }
}
