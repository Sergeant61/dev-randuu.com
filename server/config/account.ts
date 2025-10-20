import { Accounts } from 'meteor/accounts-base'
import { Meteor } from 'meteor/meteor'
import { Users } from '/imports/api/collections/users'
import { logger } from '/lib/utils/logger/server'

Accounts.config({
  // @ts-ignore
  argon2Enabled: true,
})

Accounts.onCreateUser((options, user) => {
  user.profile = {
    firstName: (options.profile as IUserProfile)?.firstName || '',
    lastName: (options.profile as IUserProfile)?.lastName || '',
    fullName: `${(options.profile as IUserProfile)?.firstName} ${(options.profile as IUserProfile)?.lastName}`,
    status: 'active',
    otpVerify: false,
  }

  return user
})

Accounts.validateLoginAttempt(async function (options: any) {
  const { type, allowed, error, user, connection } = options

  if (!allowed && error) {
    logger.error('validateLoginAttempt', error)
    throw error
  } else if (!user) {
    throw new Meteor.Error('error', 'Kullanıcı bulunamadı veya şifre yanlış!')
  } else if (user.profile.status == 'inactive') {
    throw new Meteor.Error(403, 'Hesabınız aktif değil!')
  }

  return true
})

