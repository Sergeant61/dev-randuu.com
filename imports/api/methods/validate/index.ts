import { Meteor } from 'meteor/meteor'
import z from 'zod'

function validate<T>(zodSchema: z.ZodSchema<T>) {
  return async function (args: T) {
    const result = await zodSchema.safeParseAsync(args)

    if (result.success) {
      return
    }

    const zodErrors = JSON.parse(result.error.message)
    throw new Meteor.Error('zod-error', 'Invalid arguments', zodErrors)
  }
}

export { validate }
