// Zod validation error mapping utilities

export interface ValidationError {
  origin?: string
  code: string
  message: string
  path: string[]
  [key: string]: any
}

export interface FormErrors {
  [path: string]: string
}

/**
 * Zod hatalarını form path'lerine göre map eder
 * Örnek: [{path: ["tenant", "name"], message: "Too small"}] -> {"tenant.name": "Too small"}
 */
export function mapZodErrorsToFormErrors(errors: ValidationError[]): FormErrors {
  const formErrors: FormErrors = {}

  errors.forEach((error) => {
    const path = error.path.join('.')
    formErrors[path] = error.message
  })

  return formErrors
}

/**
 * Meteor error'dan zod hatalarını extract eder
 */
export function extractZodErrors(meteorError: any): ValidationError[] {
  if (meteorError?.error === 'zod-error' && meteorError?.details) {
    return meteorError.details
  }
  return []
}

/**
 * Meteor error'ı form errors'a dönüştürür
 */
export function meteorErrorToFormErrors(meteorError: any): FormErrors {
  return mapZodErrorsToFormErrors(extractZodErrors(meteorError))
}
