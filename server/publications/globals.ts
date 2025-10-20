import { Meteor } from 'meteor/meteor'
import { UserDefaultFieldSelector } from '/imports/api/common-schemas/definitions'

Meteor.publish(null, function () {
  if (this.userId) {
    return Meteor.roleAssignment.find({ 'user._id': this.userId })
  } else {
    this.ready()
  }
})

Meteor.publish(null, function () {
  this.unblock()

  if (!this.userId) {
    this.ready()
    return
  }

  return Meteor.users.find({ _id: this.userId }, { fields: UserDefaultFieldSelector })
})
