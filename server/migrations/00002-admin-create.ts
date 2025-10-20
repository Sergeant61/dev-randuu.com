// @ts-nocheck
import { Accounts } from 'meteor/accounts-base'
import { Roles } from 'meteor/alanning:roles'
import { Migrations } from 'meteor/percolate:migrations'

Migrations.add({
  version: 2,
  name: 'Admin user created',
  up: async () => {
    const adminUserId = await Accounts.createUserAsync({
      email: 'admin@example.com',
      username: 'admin',
      password: '123',
      profile: {
        firstName: 'Admin',
        lastName: 'Admin',
        fullName: 'Admin Admin',
        status: 'active',
      },
    })

    await Roles.addUsersToRolesAsync(adminUserId, ['roles.admin'])
  },
})
