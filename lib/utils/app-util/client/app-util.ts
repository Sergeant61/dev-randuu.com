import { ReactiveDict } from 'meteor/reactive-dict'
import { ReactiveVar } from 'meteor/reactive-var'
import LocalStorageUtil from './local-storage-util'

const AppUtil: TAppUtil = {
  _version: '0.0.1',
  timeZone: Intl.DateTimeFormat().resolvedOptions().timeZone,
  temp: new ReactiveDict(),
  refreshTokens: new ReactiveDict(),
  connection: new ReactiveVar(window.navigator.onLine),
  localStorage: new LocalStorageUtil(),
  iconMap: null,

  logOut: () => {},
}

// @ts-ignore
window.AppUtil = AppUtil
export default AppUtil
