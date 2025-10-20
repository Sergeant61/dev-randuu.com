import { Meteor } from 'meteor/meteor'
import { ActionUpsertPermission } from '../actions'
import '../publications/globals'
import './00001-roles-create'
import './00002-admin-create'

Meteor.startup(async function () {
  await ActionUpsertPermission()
})
