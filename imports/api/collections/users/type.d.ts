type IUser = import('zod').z.infer<typeof import('./schema').UserSchema> & ICollectionBase
type IUserProfile = IUser['profile']
type IUserPreferences = IUser['preferences']
type INotificationPreferences = IUserPreferences['notifications']
type IInsertUser = TMongoI<IUser>
