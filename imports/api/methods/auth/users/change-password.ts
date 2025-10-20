import { Accounts } from 'meteor/accounts-base'
import { createMethod } from 'meteor/jam:method'
import { Meteor } from 'meteor/meteor'
import { z } from 'zod'
import { validate } from '../../validate'

export const changePassword = createMethod({
  name: 'auth.users.changePassword',
  validate: validate(
    z.object({
      oldPassword: z.string(),
      newPassword: z.string().min(6),
    })
  ),
  serverOnly: true,
  async run(data) {
    const userId = Meteor.userId()

    if (!userId) {
      throw new Meteor.Error('error', 'Kullanıcı bulunamadı')
    }

    if (data.oldPassword === data.newPassword) {
      throw new Meteor.Error('error', 'Yeni şifre eski şifre ile aynı olamaz')
    }

    try {
      // Verify old password
      const user = (await Meteor.users.findOneAsync(userId))!
      const result = await Accounts._checkPasswordAsync(user, data.oldPassword)

      if (!result || result.error) {
        throw new Meteor.Error('error', 'Mevcut şifre yanlış')
      }

      // Set new password
      await Accounts.setPasswordAsync(userId, data.newPassword, { logout: false })
    } catch (error) {
      if (error instanceof Meteor.Error) {
        throw error
      }

      throw new Meteor.Error('error', 'Şifre değiştirilemedi')
    }
  },
})
