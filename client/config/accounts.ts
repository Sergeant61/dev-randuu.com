import { Accounts } from 'meteor/accounts-base'
import { router } from 'tinro5'

Accounts.onResetPasswordLink(function (token: string, _done: () => void) {
  console.log('onResetPasswordLink', token)
  router.goto(`/auth/reset-password?token=${token}`)
})

Accounts.onEnrollmentLink(function (token: string, _done: () => void) {
  router.goto(`/auth/set-password?token=${token}`)
})

Accounts.onEmailVerificationLink(function (token: string, _done: () => void) {
  router.goto(`/auth/verify-email?token=${token}`)
})
