<script lang="ts">
  import { Card, P, A, Alert } from 'flowbite-svelte'
  import { CheckCircleSolid, ExclamationCircleSolid } from 'flowbite-svelte-icons'
  import { onMount } from 'svelte'
  import { Accounts } from 'meteor/accounts-base'

  let token = ''
  let hasError = false

  onMount(() => {
    // URL'den token'ı al
    const urlParams = new URLSearchParams(window.location.search)
    token = urlParams.get('token') || ''

    if (token) {
      Accounts.verifyEmail(token, (error) => {
        if (error) {
          hasError = true
          return
        }
      })
    } else {
      hasError = true
    }
  })
</script>

<div class="flex flex-1 items-center justify-center bg-gray-50 py-12 px-4 sm:px-6 lg:px-8">
  <div class="max-w-md w-full space-y-8">
    <Card size="xl" class="p-4">
      {#if !hasError}
        <!-- Success State -->
        <div class="text-center mb-8">
          <div class="flex justify-center mb-4">
            <CheckCircleSolid class="w-16 h-16 text-green-500" />
          </div>
          <h1 class="text-4xl font-bold text-gray-900 mb-4">E-posta Doğrulandı!</h1>
          <P class="text-lg text-gray-600">E-posta adresinizi doğrulamak için gelen linke tıkladınız. Hesabınız başarıyla doğrulandı.</P>
        </div>

        <Alert color="green" class="mb-6">
          <span class="font-medium">Tebrikler!</span> Hesabınız aktifleştirildi. Artık tüm özellikleri kullanabilirsiniz.
        </Alert>

        <div class="space-y-4">
          <A href="/auth/sign-in" class="block w-full text-center bg-blue-600 text-white font-medium rounded-lg text-lg px-6 py-3 hover:bg-blue-700">Giriş Yap</A>

          <div class="text-center">
            <A href="/" class="font-medium text-blue-600 hover:text-blue-500">Ana sayfaya dön</A>
          </div>
        </div>
      {:else}
        <!-- Error State -->
        <div class="text-center mb-8">
          <div class="flex justify-center mb-4">
            <ExclamationCircleSolid class="w-16 h-16 text-red-500" />
          </div>
          <h1 class="text-4xl font-bold text-gray-900 mb-4">Hata Oluştu</h1>
          <P class="text-lg text-gray-600">E-posta doğrulama işlemi tamamlanamadı</P>
        </div>

        <Alert color="red" class="mb-6">
          <span class="font-medium">Hata!</span> Geçersiz veya eksik doğrulama linki. Lütfen e-posta doğrulama linkini tekrar kontrol edin.
        </Alert>

        <div class="space-y-4">
          <A href="/auth/sign-up" class="block w-full text-center bg-blue-600 text-white font-medium rounded-lg text-lg px-6 py-3 hover:bg-blue-700">Yeni Hesap Oluştur</A>

          <div class="text-center">
            <A href="/auth/sign-in" class="font-medium text-blue-600 hover:text-blue-500">Giriş sayfasına dön</A>
          </div>
        </div>
      {/if}
    </Card>
  </div>
</div>
