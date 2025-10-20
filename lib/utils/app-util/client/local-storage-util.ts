import { EJSON } from 'meteor/ejson'

class LocalStorageUtil {
  storage: Storage
  constructor() {
    this.storage = window.localStorage
  }

  get(key: string) {
    const value = this.storage.getItem(key)
    if (value) {
      try {
        return EJSON.parse(value)
      } catch (error) {
        return value
      }
    }
    return null
  }

  set(key: string, value: any) {
    this.storage.setItem(key, typeof value === 'object' ? EJSON.stringify(value) : value)
  }

  remove(key: string) {
    this.storage.removeItem(key)
  }

  clear() {
    this.storage.clear()
  }
}

export default LocalStorageUtil
