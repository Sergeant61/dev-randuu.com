import { Notify, Confirm } from 'notiflix'
import { router } from 'tinro5'

const NotiflixUtil = {
  notify: {
    success: function (message = 'Başarılı!', options: Notiflix.INotifyOptions = {}) {
      Notify.success(message, options)
    },

    failure: function (message = 'Başarısız!', options: Notiflix.INotifyOptions = {}) {
      Notify.failure(message, options)
    },

    warning: function (message = 'Uyarı!', options: Notiflix.INotifyOptions = {}) {
      Notify.warning(message, options)
    },

    info: function (message = 'Bilgi!', options: Notiflix.INotifyOptions = {}) {
      Notify.info(message, options)
    },
  },
  prompt: {
    ctaUrl: function ({ title = 'Bilgi!', text = '', ok = 'Tamam', no = 'İptal', url = '' }: { title?: string; text?: string; ok?: string; no?: string; url?: string }) {
      Confirm.show(title, text, ok, no, () => {
        router.goto(url)
      })
    },
    areYouOk: function ({ title = 'Bilgi!', text = '', ok = 'Tamam', no = 'İptal', callbackOk, callbackFail, options = {} }: { title?: string; text?: string; ok?: string; no?: string; callbackOk?: () => void; callbackFail?: () => void; options?: any }) {
      Confirm.show(title, text, ok, no, callbackOk, callbackFail, options)
    },
  },
}

export default NotiflixUtil
