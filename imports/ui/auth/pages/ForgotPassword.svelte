<script lang="ts">
  import { Card, Label, Input, Button, P, A, Alert } from 'flowbite-svelte'
  import { EnvelopeSolid, CheckCircleSolid } from 'flowbite-svelte-icons'
  import { Accounts } from 'meteor/accounts-base'
  import NotiflixUtil from '/lib/utils/notiflix-util/client/notiflix-util'

  let isLoading = $state(false)
  let emailSent = $state(false)
  let email = $state('')

  function handleSubmit(event: SubmitEvent) {
    event.preventDefault()
    isLoading = true

    const form = event.target as HTMLFormElement
    const email = form.email.value!

    Accounts.forgotPassword({ email }, (error) => {
      isLoading = false
      if (error) {
        console.error(error)
        NotiflixUtil.notify.failure(error.message)
        return
      }

      emailSent = true
    })
  }

  function resetForm() {
    emailSent = false
    email = ''
  }
</script>

<div class="flex flex-1 items-center justify-center bg-gray-50 py-12 px-4 sm:px-6 lg:px-8">
  <div class="max-w-md w-full space-y-8">
    <Card size="xl" class="p-4">
      {#if !emailSent}
        <div class="text-center mb-8">
          <h2 class="text-3xl font-bold text-gray-900 mb-2">Şifremi Unuttum</h2>
          <P class="text-gray-600">E-posta adresinizi girin, size şifre sıfırlama bağlantısı gönderelim</P>
        </div>

        <form onsubmit={handleSubmit} class="space-y-6">
          <!-- Email Field -->
          <div>
            <Label for="email" class="mb-2 block text-sm font-medium text-gray-900">E-posta Adresi</Label>
            <div class="relative">
              <Input id="email" name="email" type="email" placeholder="ornek@email.com" required size="lg" class="pl-10" />
              <div class="absolute inset-y-0 left-0 flex items-center pl-3">
                <EnvelopeSolid class="w-5 h-5 text-gray-400" />
              </div>
            </div>
          </div>

          <!-- Submit Button -->
          <Button type="submit" size="lg" class="w-full" disabled={isLoading} color="blue">
            {#if isLoading}
              <svg class="animate-spin -ml-1 mr-3 h-5 w-5 text-white" xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24">
                <circle class="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" stroke-width="4"></circle>
                <path class="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4zm2 5.291A7.962 7.962 0 014 12H0c0 3.042 1.135 5.824 3 7.938l3-2.647z"></path>
              </svg>
              Gönderiliyor...
            {:else}
              Sıfırlama Bağlantısı Gönder
            {/if}
          </Button>
        </form>

        <!-- Back to Sign In -->
        <div class="text-center mt-6">
          <P class="text-sm text-gray-600">
            Şifrenizi hatırladınız mı?
            <A href="/auth/sign-in" class="font-medium text-blue-600 hover:text-blue-500">Giriş yapın</A>
          </P>
        </div>
      {:else}
        <!-- Success Message -->
        <div class="text-center mb-8">
          <div class="flex justify-center mb-4">
            <CheckCircleSolid class="w-16 h-16 text-green-500" />
          </div>
          <h2 class="text-3xl font-bold text-gray-900 mb-2">E-posta Gönderildi!</h2>
          <P class="text-gray-600">Şifre sıfırlama bağlantısı <strong>{email}</strong> adresine gönderildi</P>
        </div>

        <Alert color="green" class="mb-6">
          <span class="font-medium">Başarılı!</span> E-posta kutunuzu kontrol edin. Eğer e-posta gelmezse spam klasörünü de kontrol etmeyi unutmayın.
        </Alert>

        <div class="space-y-4">
          <!-- Resend Button -->
          <button type="button" onclick={resetForm} class="w-full text-gray-900 bg-white border border-gray-300 focus:outline-none hover:bg-gray-100 focus:ring-4 focus:ring-gray-200 font-medium rounded-lg text-sm px-5 py-2.5"> Tekrar Gönder </button>

          <!-- Back to Sign In -->
          <div class="text-center">
            <A href="/auth/sign-in" class="font-medium text-blue-600 hover:text-blue-500">Giriş sayfasına dön</A>
          </div>
        </div>
      {/if}
    </Card>
  </div>
</div>
