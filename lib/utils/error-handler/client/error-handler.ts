import AppUtil from '../../app-util/client/app-util'
import { ToastUtil } from '../../toast-util/client'

const ErrorHandler = {
  show(error: any, args?: any) {
    console.error(error, args)
    const message = typeof error === 'string' ? error : error.reason

    if (error.error === 'info') {
      ToastUtil.info(message)
    } else if (error.error === 'unauthorized') {
      ToastUtil.info(message)
      AppUtil.logOut()
    } else if (error.error === 'forbidden') {
      ToastUtil.info(message)
      AppUtil.logOut()
    } else {
      ToastUtil.error(message)
    }
  },
}

export default ErrorHandler
