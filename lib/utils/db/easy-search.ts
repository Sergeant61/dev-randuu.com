import escapeStringRegexp from 'escape-string-regexp'
import { Mongo } from 'meteor/mongo'

const Index = class Index<T extends MongoDocument> {
  private collection: Mongo.Collection<T>
  private fields: string[]

  constructor(options: IIndexOptions<T>) {
    this.collection = options.collection
    this.fields = options.fields
  }

  prepareSelector(searchString = '') {
    const selector: any = { $or: [] }
    const escapedSearchString = escapeStringRegexp(searchString.trim().split(' ').join('.*'))

    for (const field of this.fields) {
      selector.$or.push({ [field]: { $regex: `.*${escapedSearchString}.*`, $options: 'i' } })
      selector.$or.push({ [field]: { $regex: `.*${escapeStringRegexp(searchString.trim())}.*`, $options: 'i' } })
    }

    return selector
  }

  search(searchString: string, mongoQuery: Mongo.Selector<T>, options?: Mongo.Options<T>) {
    return this.collection.find(Object.assign(this.prepareSelector(searchString), mongoQuery), options)
  }

  searchByAggregate(searchString: string, pipeline: object[]) {
    return this.collection.rawCollection().aggregate(Object.assign({ $match: this.prepareSelector(searchString) }, pipeline))
  }
}

export const EasySearch = {
  Index,
}
