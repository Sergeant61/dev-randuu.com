import { Meteor } from 'meteor/meteor'
import './config'
import './migrations'
import '/imports/api/methods'

Meteor.startup(() => {
  console.log('Meteor is running')

  // @ts-ignore
  Migrations.migrateTo('latest')
})
