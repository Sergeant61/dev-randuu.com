import { Meteor } from 'meteor/meteor'
import { logger } from '/lib/utils/logger/server'

process.on(
  'unhandledRejection',
  Meteor.bindEnvironment((err) => {
    logger.error({ message: 'unhandledRejection', error: err })
  })
)

process.on(
  'uncaughtException',
  Meteor.bindEnvironment((err) => {
    logger.error({ message: 'uncaughtException', error: err })
  })
)
