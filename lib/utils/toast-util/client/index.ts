import Toastify from 'toastify-js'
import 'toastify-js/src/toastify.css'
import DrawerUtil from '/imports/ui/stores/drawer'

let isOpenDrawer = false
DrawerUtil.subscribe((value) => {
  isOpenDrawer = value.component !== null
})

const getToastify = (message: string, type: 'info' | 'success' | 'warning' | 'error', callback?: () => void) => {
  let styleMaps = {
    info: {
      background: 'linear-gradient(to right, #3b82f6, #1d4ed8)',
    },
    success: {
      background: 'linear-gradient(to right, #10b981, #059669)',
    },
    warning: {
      background: 'linear-gradient(to right, #f59e0b, #d97706)',
    },
    error: {
      background: 'linear-gradient(to right, #ef4444, #dc2626)',
    },
  }

  return Toastify({
    text: message,
    duration: 3000,
    gravity: 'top', // `top` or `bottom`
    position: 'center', // `left`, `center` or `right`
    selector: isOpenDrawer ? document.getElementsByTagName('dialog')[0] : undefined,
    style: {
      'max-height': '100px',
      overflow: 'hidden',
      top: '55px',
      right: ' 20px',
      left: '20px',
      'border-radius': '10px',
      background: styleMaps[type].background,
    },
    onClick: callback,
  })
}

export const ToastUtil = {
  info: function (message: string, callback?: () => void) {
    getToastify(message, 'info', callback).showToast()
  },
  success: function (message: string, callback?: () => void) {
    getToastify(message, 'success', callback).showToast()
  },
  warning: function (message: string, callback?: () => void) {
    getToastify(message, 'warning', callback).showToast()
  },
  error: function (message: string, callback?: () => void) {
    getToastify(message, 'error', callback).showToast()
  },
}
