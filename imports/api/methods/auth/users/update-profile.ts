import { createMethod } from 'meteor/jam:method'
import { Meteor } from 'meteor/meteor'
import { z } from 'zod'
import { validate } from '../../validate'

export const updateProfile = createMethod({
  name: 'auth.users.updateProfile',
  validate: validate(
    z.object({
      firstName: z.string().min(2).optional(),
      lastName: z.string().min(2).optional(),
      avatarUrl: z.string().url().optional(),
      birthDate: z.string().optional(),
      address: z.string().optional(),
    })
  ),
  serverOnly: true,
  async run(data) {
    const userId = Meteor.userId()

    if (!userId) {
      // * tip için eklendi. Method ayarından dolayı user her zaman var.
      return
    }

    const updateFields: any = {}

    if (data.firstName) {
      updateFields['profile.firstName'] = data.firstName
      updateFields['profile.fullName'] = `${data.firstName} ${data.lastName || ''}`
    }
    if (data.lastName) {
      updateFields['profile.lastName'] = data.lastName
      updateFields['profile.fullName'] = `${data.firstName || ''} ${data.lastName}`
    }
    if (data.avatarUrl !== undefined) {
      updateFields['profile.avatarUrl'] = data.avatarUrl || null
    }
    if (data.birthDate !== undefined) {
      updateFields['profile.birthDate'] = data.birthDate
    }
    if (data.address !== undefined) {
      updateFields['profile.address'] = data.address
    }

    await Meteor.users.updateAsync(userId, {
      $set: updateFields,
    })
  },
})
