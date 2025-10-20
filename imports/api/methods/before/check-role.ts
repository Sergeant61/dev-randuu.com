import { Roles } from 'meteor/alanning:roles'
import { Meteor } from 'meteor/meteor'

export const checkRole = (roles: string[]) => {
  return async function (data: any) {
    const slug = data.slug
    const userId = Meteor.userId()

    if (!userId) {
      throw new Meteor.Error('unauthorized', 'Erişim reddedildi. Bu işlemi gerçekleştirmek için giriş yapmanız gerekiyor.')
    }

    // OTP doğrulama kontrolü
    const user = await Meteor.users.findOneAsync({ _id: userId }, { fields: { 'profile.otpVerify': 1 } })

    if (!user?.profile?.otpVerify) {
      throw new Meteor.Error('otp-required', 'Bu işlemi gerçekleştirmek için OTP doğrulaması yapmanız gerekiyor.')
    }

    const isInRole = await Roles.userIsInRoleAsync(userId, roles, slug)

    if (!isInRole) {
      throw new Meteor.Error('role-error', 'Bu işlemi gerçekleştirmek için gerekli yetkiye sahip değilsiniz.')
    }

    return true
  }
}
