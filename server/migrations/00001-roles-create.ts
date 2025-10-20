// @ts-nocheck
import { Roles } from 'meteor/alanning:roles'
import { Migrations } from 'meteor/percolate:migrations'

Migrations.add({
  version: 1,
  name: 'Roles created',
  up: async () => {
    await Roles.createRoleAsync('roles.admin')
    await Roles.createRoleAsync('roles.owner')

    await Roles.addRolesToParentAsync(['permissions.tenants', 'permissions.auth'], 'roles.admin')
    await Roles.addRolesToParentAsync(['permissions.tenants'], 'roles.owner')
  },
})
