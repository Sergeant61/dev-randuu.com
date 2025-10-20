import { Meteor } from 'meteor/meteor'
import loadingOverlay from '/imports/ui/stores/loading-overlay'
import ErrorHandler from '/lib/utils/error-handler/client/error-handler'
import { meteorErrorToFormErrors } from '/lib/utils/validation/zod-error-mapper'

Meteor.executeWithLoading = async function <T>(...args: Parameters<typeof Meteor.callAsync>): Promise<T> {
  const isLogOpen = args?.[1]?.isLogOpen
  const params = args[1]
  let isLoadingClose
  let onError: ((error: Error | Meteor.Error) => void) | undefined
  let onValidationError: ((formErrors: Record<string, string>) => void) | undefined

  if (params) {
    isLoadingClose = params.isLoadingClose
    onError = params.onError
    onValidationError = params.onValidationError
    delete params.isLogOpen
    delete params.isLoadingClose
    delete params.onError
    delete params.onValidationError
  }

  try {
    if (!isLoadingClose) {
      loadingOverlay.show()
    }

    if (isLogOpen) {
      console.log(`Request  : ${args[0]}`, args)
    }

    if (onValidationError && typeof onValidationError === 'function') {
      onValidationError({})
    }

    const result = (await Meteor.callAsync(...args)) as T
    if (isLogOpen) {
      console.log(`Response : ${args[0]}`, result)
    }
    return result
  } catch (error: any) {
    if (error?.error === 'zod-error' && onValidationError && typeof onValidationError === 'function') {
      onValidationError(meteorErrorToFormErrors(error))
    }

    if (onError && typeof onError === 'function') {
      onError(error)
    }
    ErrorHandler.show(error, args)
    throw error
  } finally {
    if (!isLoadingClose) {
      loadingOverlay.hide()
    }
  }
}
