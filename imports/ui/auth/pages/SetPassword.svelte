<script lang="ts">
  import { Card, Label, Input, Button, P, A, Alert } from 'flowbite-svelte'
  import { EyeSlashSolid, EyeSolid, CheckCircleSolid, ExclamationCircleSolid } from 'flowbite-svelte-icons'
  import { Accounts } from 'meteor/accounts-base'
  import { onMount } from 'svelte'
  import NotiflixUtil from '/lib/utils/notiflix-util/client/notiflix-util'

  let showPassword = $state(false)
  let isLoading = $state(false)
  let token = $state('')
  let hasError = $state(false)
  let errorMessage = $state('')
  let setPasswordComplete = $state(false)

  onMount(() => {
    // URL'den token parametresini al
    const params = new URLSearchParams(window.location.search)
    token = params.get('token') || ''

    if (!token) {
      hasError = true
      errorMessage = 'Geçersiz veya eksik token. Lütfen şifre belirleme linkini tekrar kontrol edin.'
    }
  })

  function handleSubmit(event: SubmitEvent) {
    event.preventDefault()

    if (!token) {
      hasError = true
      errorMessage = 'Şifre belirleme anahtarı bulunamadı.'
      return
    }

    const form = event.target as HTMLFormElement
    const password = form.password.value
    const confirmPassword = form.confirmPassword.value

    if (password !== confirmPassword) {
      NotiflixUtil.notify.failure('Girdiğiniz şifreler aynı değil.')
      return
    }

    isLoading = true
    Accounts.resetPassword(token, password, (error) => {
      isLoading = false

      if (error) {
        console.error(error)
        NotiflixUtil.notify.failure(error.message)
        return
      }

      setPasswordComplete = true
    })
  }

  function togglePassword() {
    showPassword = !showPassword
  }
</script>

<div class="flex flex-1 items-center justify-center bg-gray-50 py-12 px-4 sm:px-6 lg:px-8">
  <div class="max-w-md w-full space-y-8">
    <Card size="xl" class="p-4">
      {#if !setPasswordComplete && !hasError}
        <div class="text-center mb-8">
          <h2 class="text-3xl font-bold text-gray-900 mb-2">Şifre Belirle</h2>
          <P class="text-gray-600">Hesabınız için yeni şifre belirleyin</P>
        </div>

        <form onsubmit={handleSubmit} class="space-y-6">
          <!-- Password Field -->
          <div>
            <Label for="password" class="mb-2 block text-sm font-medium text-gray-900">Şifre</Label>
            <div class="relative">
              <Input id="password" name="password" type={showPassword ? 'text' : 'password'} placeholder="••••••••" required size="lg" class="pr-10" autocomplete="new-password" />
              <button type="button" class="absolute inset-y-0 right-0 flex items-center pr-3" onclick={togglePassword}>
                {#if showPassword}
                  <EyeSlashSolid class="w-5 h-5 text-gray-400 hover:text-gray-600" />
                {:else}
                  <EyeSolid class="w-5 h-5 text-gray-400 hover:text-gray-600" />
                {/if}
              </button>
            </div>
          </div>

          <!-- Confirm Password Field -->
          <div>
            <Label for="confirmPassword" class="mb-2 block text-sm font-medium text-gray-900">Şifre Tekrarı</Label>
            <div class="relative">
              <Input id="confirmPassword" name="confirmPassword" type={showPassword ? 'text' : 'password'} placeholder="••••••••" required size="lg" class="pr-10" autocomplete="new-password" />
              <button type="button" class="absolute inset-y-0 right-0 flex items-center pr-3" onclick={togglePassword}>
                {#if showPassword}
                  <EyeSlashSolid class="w-5 h-5 text-gray-400 hover:text-gray-600" />
                {:else}
                  <EyeSolid class="w-5 h-5 text-gray-400 hover:text-gray-600" />
                {/if}
              </button>
            </div>
          </div>

          <!-- Password Requirements -->
          <div class="text-sm text-gray-600">
            <P>Şifre gereksinimleri:</P>
            <ul class="list-disc list-inside mt-1 space-y-1">
              <li>En az 6 karakter</li>
              <li>Büyük ve küçük harf içermeli</li>
              <li>En az bir rakam içermeli</li>
            </ul>
          </div>

          <!-- Submit Button -->
          <Button type="submit" size="lg" class="w-full" disabled={isLoading} color="blue">
            {#if isLoading}
              <svg class="animate-spin -ml-1 mr-3 h-5 w-5 text-white" xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24">
                <circle class="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" stroke-width="4"></circle>
                <path class="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4zm2 5.291A7.962 7.962 0 014 12H0c0 3.042 1.135 5.824 3 7.938l3-2.647z"></path>
              </svg>
              Şifre belirleniyor...
            {:else}
              Şifreyi Belirle
            {/if}
          </Button>
        </form>

        <!-- Navigation Links -->
        <div class="flex justify-between mt-6">
          <A href="/auth/sign-in" class="text-sm font-medium text-blue-600 hover:text-blue-500">Giriş Yap</A>
          <A href="/auth/sign-up" class="text-sm font-medium text-blue-600 hover:text-blue-500">Kayıt Ol</A>
        </div>
      {:else if hasError}
        <!-- Error State -->
        <div class="text-center mb-8">
          <div class="flex justify-center mb-4">
            <ExclamationCircleSolid class="w-16 h-16 text-red-500" />
          </div>
          <h2 class="text-3xl font-bold text-gray-900 mb-2">Hata Oluştu</h2>
          <P class="text-gray-600">Şifre belirleme işlemi tamamlanamadı</P>
        </div>

        <Alert color="red" class="mb-6">
          <span class="font-medium">Hata!</span>
          {errorMessage}
        </Alert>

        <div class="space-y-4">
          <A href="/auth/sign-up" class="block w-full text-center bg-blue-600 text-white font-medium rounded-lg text-sm px-5 py-2.5 hover:bg-blue-700">Yeni Hesap Oluştur</A>

          <div class="text-center">
            <A href="/auth/sign-in" class="font-medium text-blue-600 hover:text-blue-500">Giriş sayfasına dön</A>
          </div>
        </div>
      {:else}
        <!-- Success State -->
        <div class="text-center mb-8">
          <div class="flex justify-center mb-4">
            <CheckCircleSolid class="w-16 h-16 text-green-500" />
          </div>
          <h2 class="text-3xl font-bold text-gray-900 mb-2">Şifre Belirlendi!</h2>
          <P class="text-gray-600">Şifreniz başarıyla belirlendi</P>
        </div>

        <Alert color="green" class="mb-6">
          <span class="font-medium">Başarılı!</span> Artık hesabınıza giriş yapabilirsiniz.
        </Alert>

        <div class="space-y-4">
          <A href="/auth/sign-in" class="block w-full text-center bg-blue-600 text-white font-medium rounded-lg text-sm px-5 py-2.5 hover:bg-blue-700">Giriş Yap</A>
        </div>
      {/if}
    </Card>
  </div>
</div>
