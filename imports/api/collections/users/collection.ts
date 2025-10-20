import { Meteor } from 'meteor/meteor'
import { Mongo } from 'meteor/mongo'
import { UserSchema } from './schema'

if (Meteor.isServer) {
  Meteor.users.withSchema(UserSchema)
  Meteor.users.withSoftDelete()
  Meteor.users.withDates()
  // Meteor.users.withUser()
}

export const Users = Meteor.users as Mongo.Collection<IInsertUser, IUser>
