import { Users } from './collection'
import { EasySearch } from '/lib/utils/db/easy-search'

export const UserIndex = new EasySearch.Index({
  collection: Users,
  fields: ['profile.firstName', 'profile.lastName', 'profile.fullName', 'emails.address'],
})
