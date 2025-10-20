import { z } from 'zod'

export const NotificationPreferencesSchema = z.object({
  push: z.boolean().default(true),
  email: z.boolean().default(false),
  sms: z.boolean().default(true),
})

export const UserSchema = z.object({
  emails: z.array(z.object({ address: z.string().email(), verified: z.boolean() })).optional(),

  // todo: add phone number validation
  username: z.string().min(5).max(25),
  // password: z.string(),
  profile: z.object({
    firstName: z.string().min(2),
    lastName: z.string().min(2),
    fullName: z.string().min(2),
    avatarUrl: z.string().url().optional(),
    status: z.enum(['active', 'inactive']).optional().default('active'),
    phoneNumber: z.string().optional(),
    birthDate: z.string().optional(),
    address: z.string().optional(),
    otpLogId: z.string().optional(),
    otpVerify: z.boolean().optional(),
    otpVerifiedAt: z.date().optional(),
    passwordResetLogId: z.string().optional(),
  }),
  preferences: z
    .object({
      notifications: z
        .object({
          appointmentReminders: NotificationPreferencesSchema.optional(),
          promotionalOffers: NotificationPreferencesSchema.optional(),
          newsUpdates: NotificationPreferencesSchema.optional(),
        })
        .optional(),
      settings: z
        .object({
          language: z.enum(['tr-TR', 'en-US', 'de-DE']).default('tr-TR'),
          theme: z.enum(['light', 'dark', 'auto']).default('light'),
          autoSync: z.boolean().default(true),
          locationServices: z.boolean().default(true),
          analytics: z.boolean().default(true),
        })
        .optional(),
    })
    .optional(),
  services: z.any(),
})
