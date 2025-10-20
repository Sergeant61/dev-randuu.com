import { createMethod } from 'meteor/jam:method'
import { checkRole } from '../../before/check-role'
import { UserIndex, Users } from '/imports/api/collections/users'
import { listMethodSchema } from '/imports/api/common-schemas/options'
import { FetchByIndex } from '/lib/utils/db/fetch-by-index'

export const list = createMethod({
  name: 'admin.users.list',
  before: [checkRole(['permissions.auth.users.read'])],
  schema: listMethodSchema,
  async run(data) {
    const { options } = data

    options.fields = {
      _id: 1,
      createdAt: 1,
      updatedAt: 1,
      profile: 1,
      emails: 1,
    }

    const result = await FetchByIndex.find({
      collection: Users,
      selector: {
        // _id: { $ne: Meteor.userId() as string },
      },
      options,
      index: UserIndex,
    }).fetchAsync()

    return result
  },
})
