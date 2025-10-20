import { BusinessTypes as BusinessTypesDefinitions } from '../definitions'

export const BusinessTypes = BusinessTypesDefinitions.map((type) => type.value)

export const ServiceTypes = BusinessTypesDefinitions.flatMap((type) => type.services.map((service) => service.value))

export const DaysOfWeek = ['sunday', 'monday', 'tuesday', 'wednesday', 'thursday', 'friday', 'saturday'] as const

export const AppointmentCancellationReasons = ['customer-request', 'staff-unavailable', 'tenant-cancellation', 'system-cancellation', 'weather', 'other'] as const

export const UserDefaultFieldSelector = {
  password: 0,
  services: 0,
}
