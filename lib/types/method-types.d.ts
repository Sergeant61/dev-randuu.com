type TListMethodSchema = import('/imports/api/common-schemas/options').listMethodSchema

// Method request types
interface AppListRequest {
  options?: import('zod').z.infer<typeof TListMethodSchema>['options']
  isLogOpen?: boolean
  isLoadingClose?: boolean
}

interface AppListWithSlugRequest {
  slug: string
  options?: import('zod').z.infer<typeof TListMethodSchema>['options']
  isLogOpen?: boolean
  isLoadingClose?: boolean
}

// Method response types
interface AppListResponse<T extends MongoDocument> {
  datas: T[]
  options: {
    pagination: {
      currentPage: number
      pageItems: number
      totalCount: number
      totalPages: number
    }
    sorting: Record<string, 1 | -1>
    fields: Record<string, 0 | 1>
  }
}

// Method type map
interface MethodTypeMap {
  // Tenants
  'app.tenants.list': {
    request: AppListRequest
    response: AppListResponse<ITenant>
  }
  'app.tenants.create': {
    request: { tenant: Pick<ITenant, 'name' | 'businessType' | 'description'> }
    response: AppListResponse<{ tenant: ITenant }>
  }
  'app.tenants.remove': {
    request: { _id: string; slug: string }
    response: void
  }
  'app.tenants.update': {
    request: { slug: string; _id: string; tenant: Pick<ITenant, 'name' | 'businessType' | 'description'> }
    response: { tenant: ITenant }
  }
  'app.tenants.show': {
    request: { slug: string }
    response: { tenant: ITenant }
  }
  'app.tenants.explore': {
    request: AppListRequest & {
      location?: {
        lat: number
        lng: number
        radius?: number
      }
    }
    response: AppListResponse<ITenant>
  }

  // Appointment Subjects
  'app.tenants.appointmentSubjects.list': {
    request: AppListWithSlugRequest
    response: AppListResponse<IAppointmentSubject>
  }
  'app.tenants.appointmentSubjects.listPublic': {
    request: AppListWithSlugRequest
    response: AppListResponse<IAppointmentSubject>
  }
  'app.tenants.appointmentSubjects.create': {
    request: { slug: string; appointmentSubject: Omit<IInsertAppointmentSubject, 'slug', 'addressInfo'> }
    response: { appointmentSubject: IAppointmentSubject }
  }
  'app.tenants.appointmentSubjects.remove': {
    request: { _id: string; slug: string }
    response: void
  }
  'app.tenants.appointmentSubjects.update': {
    request: { slug: string; _id: string; appointmentSubject: Omit<IInsertAppointmentSubject, 'slug'> }
    response: { appointmentSubject: IAppointmentSubject }
  }
  'app.tenants.appointmentSubjects.show': {
    request: { slug: string; _id: string }
    response: { appointmentSubject: IAppointmentSubject }
  }
  'app.tenants.appointmentSubjects.showPublic': {
    request: { slug: string; _id: string }
    response: { appointmentSubject: IAppointmentSubject }
  }
  'app.tenants.appointmentSubjects.explore': {
    request: AppListRequest & {
      location?: {
        lat: number
        lng: number
        radius?: number
      }
    }
    response: AppListResponse<IAppointmentSubject>
  }

  // Appointment Slots
  'app.tenants.appointmentSubjects.appointmentSlots.list': {
    request: AppListWithSlugRequest
    response: AppListResponse<IAppointmentSlot & { hasAppointment: boolean }>
  }
  'app.tenants.appointmentSubjects.appointmentSlots.listPublic': {
    request: AppListWithSlugRequest
    response: AppListResponse<IAppointmentSlot & { hasAppointment: boolean; appointmentStatus?: IAppointment['status'] }>
  }
  'app.tenants.appointmentSubjects.appointmentSlots.create': {
    request: { slug: string; appointmentSlot: Omit<IInsertAppointmentSlot, 'slug' | 'dayOfWeek'> }
    response: { appointmentSlot: IAppointmentSlot }
  }
  'app.tenants.appointmentSubjects.appointmentSlots.createBulk': {
    request: {
      slug: string
      appointmentSubjectId: string
      startDate: string
      endDate: string
      startTime: string
      endTime: string
      slotDurationMinutes: number
      breakDurationMinutes?: number
    }
    response: {
      message: string
      count: number
      appointmentSlotIds: string[]
      settings: {
        slotDurationMinutes: number
        breakDurationMinutes: number
        dateRange: string
        timeRange: string
      }
    }
  }
  'app.tenants.appointmentSubjects.appointmentSlots.remove': {
    request: { _id: string; slug: string }
    response: void
  }
  'app.tenants.appointmentSubjects.appointmentSlots.update': {
    request: { slug: string; _id: string; appointmentSlot: Omit<IInsertAppointmentSlot, 'slug' | 'dayOfWeek'> }
    response: { appointmentSlot: IAppointmentSlot }
  }
  'app.tenants.appointmentSubjects.appointmentSlots.show': {
    request: { slug: string; _id: string }
    response: { appointmentSlot: IAppointmentSlot }
  }
  'app.tenants.appointmentSubjects.appointmentSlots.showPublic': {
    request: { slug: string; _id: string }
    response: { appointmentSlot: IAppointmentSlot }
  }
  'app.tenants.appointmentSubjects.appointmentSlots.toggleStatus': {
    request: { slug: string; ids: string[]; active: boolean }
    response: { updatedCount: number }
  }
  // Appointments
  'app.tenants.appointmentSubjects.appointments.list': {
    request: AppListWithSlugRequest
    response: AppListResponse<IAppointment & { appointmentSlot: IAppointmentSlot | null; subject: IAppointmentSubject | null }>
  }
  'app.tenants.appointmentSubjects.appointments.listOwned': {
    request: AppListRequest
    response: AppListResponse<IAppointment & { appointmentSlot: IAppointmentSlot | null; subject: IAppointmentSubject | null; tenant: ITenant | null }>
  }
  'app.tenants.appointmentSubjects.appointments.create': {
    request: {
      slug: string
      appointment: Omit<
        {
          appointmentSlotId: string
          customer?: IAppointment['customer']
          notes: IAppointment['notes']
          reminders: IAppointment['reminders']
        },
        'slug'
      >
    }
    response: { appointment: IAppointment }
  }
  'app.tenants.appointmentSubjects.appointments.cancel': {
    request: { _id: string; slug: string; cancellation: Omit<IAppointmentCancellation, 'canceledUserId'> }
    response: void
  }
  'app.tenants.appointmentSubjects.appointments.cancelOwned': {
    request: { _id: string; cancellation: Omit<IAppointmentCancellation, 'canceledUserId'> }
    response: { appointment: IAppointment; message: string }
  }
  'app.tenants.appointmentSubjects.appointments.confirm': {
    request: { _id: string; slug: string }
    response: { appointment: IAppointment; message: string }
  }
  'app.tenants.appointmentSubjects.appointments.checkIn': {
    request: { _id: string; slug: string }
    response: { appointment: IAppointment; message: string }
  }
  'app.tenants.appointmentSubjects.appointments.complete': {
    request: { _id: string; slug: string }
    response: { appointment: IAppointment; message: string }
  }
  'app.tenants.appointmentSubjects.appointments.update': {
    request: { slug: string; _id: string; appointment: Omit<IInsertAppointment, 'slug'> }
    response: { appointment: IAppointment }
  }
  'app.tenants.appointmentSubjects.appointments.show': {
    request: { slug: string; _id: string }
    response: { appointment: IAppointment & { appointmentSlot: IAppointmentSlot | null; subject: IAppointmentSubject | null; tenant: ITenant | null } }
  }
  'app.tenants.appointmentSubjects.appointments.showOwned': {
    request: { _id: string }
    response: { appointment: IAppointment & { appointmentSlot: IAppointmentSlot | null } }
  }
  'app.tenants.appointmentSubjects.appointments.searchByConfirmationCode': {
    request: { slug: string; confirmationCode: string }
    response: { appointment: IAppointment; appointmentSubject: IAppointmentSubject; tenant: ITenant }
  }

  // Auth
  'auth.users.updateProfile': {
    request: { firstName?: string; lastName?: string; birthDate?: string; address?: string }
    response: { user: IUser }
  }
  'auth.users.changePassword': {
    request: { oldPassword: string; newPassword: string }
    response: { user: IUser }
  }
  'auth.users.updateNotificationPreferences': {
    request: {
      notifications: {
        appointmentReminders?: {
          push: boolean
          email: boolean
          sms: boolean
        }
        promotionalOffers?: {
          push: boolean
          email: boolean
          sms: boolean
        }
        newsUpdates?: {
          push: boolean
          email: boolean
          sms: boolean
        }
      }
    }
    response: void
  }
  'auth.users.updateAppSettings': {
    request: {
      language?: 'tr-TR' | 'en-US' | 'de-DE'
      theme?: 'light' | 'dark' | 'auto'
      locationServices?: boolean
      analytics?: boolean
    }
    response: void
  }

  // Favorites
  'app.favorites.toggle': {
    request: {
      type: 'appointment-subject'
      payload: {
        slug: string
        referenceId: string
      }
    }
    response: {
      isFavorite: boolean
      favoriteId?: string
      message: string
    }
  }
  'app.favorites.list': {
    request: AppListRequest
    response: AppListResponse<IFavorite & { appointmentSubject?: IAppointmentSubject }>
  }
  'app.favorites.show': {
    request: {
      type: 'appointment-subject'
      payload: {
        slug: string
        referenceId: string
      }
    }
    response: {
      isFavorite: boolean
      favorite: IFavorite | null
    }
  }
}

// Utility types
type MethodName = keyof MethodTypeMap
type MethodRequest<T extends MethodName> = MethodTypeMap[T]['request'] & {
  onValidationError?: (errors: Record<string, string>) => void
  onError?: (error: Error | Meteor.Error) => void
  isLogOpen?: boolean
  isLoadingClose?: boolean
}
type MethodResponse<T extends MethodName> = MethodTypeMap[T]['response']
