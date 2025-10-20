interface TAppUtilTemp {}

interface TAppUtilRefreshTokens {}

interface TAppUtil {
  _version: string
  timeZone: string
  temp: import('meteor/reactive-dict').ReactiveDict<TAppUtilTemp>
  refreshTokens: import('meteor/reactive-dict').ReactiveDict<TAppUtilRefreshTokens>
  connection: import('meteor/reactive-var').ReactiveVar<boolean>
  localStorage: import('../utils/app-util/client/local-storage-util').default
  iconMap: Record<string, import('lucide-svelte').ComponentType> | null

  logOut: () => void
}
