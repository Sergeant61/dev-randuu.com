declare global {
  type MongoDocument = import('meteor/npm-mongo').NpmModuleMongodb.Document

  // Drawer types

  type DrawerSize = 'sm' | 'md' | 'lg' | 'xl' | 'full'
  interface DrawerComponent {
    component: any | null
    props?: Record<string, any>
    options?: {
      placement?: 'left' | 'right' | 'top' | 'bottom'
      size?: DrawerSize
      closeOnOverlay?: boolean
      closeOnEscape?: boolean
    } | null
    onClose?: (data: any) => void
  }
}

declare module 'meteor/meteor' {
  module Meteor {
    function pMap<T, R>(input: Iterable<T> | AsyncIterable<T>, mapper: (element: T, index: number) => Promise<R> | R, options?: import('p-map').Options): Promise<R[]>
    interface User extends IUser {}
    interface UserProfile extends IUserProfile {}

    // Typed version of executeWithLoading
    function executeWithLoading<T extends MethodName>(method: T, ...args: MethodRequest<T> extends undefined ? [undefined?] : [MethodRequest<T>]): Promise<MethodResponse<T>>
  }
}

export {}
