<script lang="ts">
  import { Card, Label, Input, Button, P, A } from 'flowbite-svelte'
  import { EnvelopeSolid, EyeSlashSolid, EyeSolid } from 'flowbite-svelte-icons'
  import { Meteor } from 'meteor/meteor'
  import { onMount } from 'svelte'
  import { router } from 'tinro5'
  import NotiflixUtil from '/lib/utils/notiflix-util/client/notiflix-util'

  let showPassword = $state(false)
  let isLoading = $state(false)
  let email = $state(localStorage.getItem('email') || '')
  let has2faEnabled = $state(false)

  onMount(() => {
    console.log('onMount')

    email = localStorage.getItem('email') || ''
  })

  function handleSubmit(event: SubmitEvent) {
    event.preventDefault()
    isLoading = true

    const form = event.target as HTMLFormElement

    const email = form.email.value
    const password = form.password.value
    const remember = form.remember.checked
    const code = form.code?.value

    if (remember) {
      localStorage.setItem('email', email)
    } else {
      localStorage.removeItem('email')
    }

    if (has2faEnabled) {
      // @ts-ignore
      Meteor.loginWithPasswordAnd2faCode(email, password, code, (error) => {
        isLoading = false
        if (error) {
          console.error(error)
          // TODO: i18n and error handling
          NotiflixUtil.notify.failure(error.message)
          return
        }

        router.goto('/')
      })
    } else {
      Meteor.loginWithPassword(email, password, (error) => {
        isLoading = false
        if (error) {
          console.error(error)

          // @ts-ignore
          if (error.error === 'no-2fa-code') {
            has2faEnabled = true
            return
          }
          // TODO: i18n and error handling
          NotiflixUtil.notify.failure(error.message)
          return
        }

        router.goto('/')
      })
    }
  }

  function togglePassword() {
    showPassword = !showPassword
  }
</script>

<div class="flex flex-1 items-center justify-center bg-gray-50 py-12 px-4 sm:px-6 lg:px-8">
  <div class="max-w-md w-full space-y-8">
    <Card size="xl" class="p-4">
      <div class="text-center mb-8">
        <h2 class="text-3xl font-bold text-gray-900 mb-2">Giriş Yap</h2>
        <P class="text-gray-600">Hesabınıza erişim sağlayın</P>
      </div>

      <form onsubmit={handleSubmit} class="space-y-6">
        <!-- Email Field -->
        <div>
          <Label for="email" class="mb-2 block text-sm font-medium text-gray-900">E-posta Adresi</Label>
          <div class="relative">
            <Input id="email" type="email" value={email} placeholder="ornek@email.com" required size="lg" class="pl-10" />
            <div class="absolute inset-y-0 left-0 flex items-center pl-3">
              <EnvelopeSolid class="w-5 h-5 text-gray-400" />
            </div>
          </div>
        </div>

        <!-- Password Field -->
        <div>
          <Label for="password" class="mb-2 block text-sm font-medium text-gray-900">Şifre</Label>
          <div class="relative">
            <Input id="password" type={showPassword ? 'text' : 'password'} placeholder="••••••••" required size="lg" class="pr-10" />
            <button type="button" class="absolute inset-y-0 right-0 flex items-center pr-3" onclick={togglePassword}>
              {#if showPassword}
                <EyeSlashSolid class="w-5 h-5 text-gray-400 hover:text-gray-600" />
              {:else}
                <EyeSolid class="w-5 h-5 text-gray-400 hover:text-gray-600" />
              {/if}
            </button>
          </div>
        </div>

        <!-- 2FA Code Field -->
        {#if has2faEnabled}
          <div>
            <Label for="code" class="mb-2 block text-sm font-medium text-gray-900">2FA Kodu</Label>
            <div class="relative">
              <Input id="code" type="text" placeholder="Kod" required size="lg" class="pr-10" />
            </div>
          </div>
        {/if}

        <!-- Remember Me & Forgot Password -->
        <div class="flex items-center justify-between">
          <div class="flex items-center">
            <input id="remember" name="remember" type="checkbox" class="h-4 w-4 text-blue-600 focus:ring-blue-500 border-gray-300 rounded" checked={!!email} />
            <label for="remember" class="ml-2 block text-sm text-gray-900"> Beni hatırla </label>
          </div>

          <div class="text-sm">
            <A href="/auth/forgot-password" class="font-medium text-blue-600 hover:text-blue-500">Şifremi unuttum</A>
          </div>
        </div>

        <!-- Submit Button -->
        <Button type="submit" size="lg" class="w-full" disabled={isLoading} color="blue">
          {#if isLoading}
            <svg class="animate-spin -ml-1 mr-3 h-5 w-5 text-white" xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24">
              <circle class="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" stroke-width="4"></circle>
              <path class="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4zm2 5.291A7.962 7.962 0 014 12H0c0 3.042 1.135 5.824 3 7.938l3-2.647z"></path>
            </svg>
            Giriş yapılıyor...
          {:else}
            Giriş Yap
          {/if}
        </Button>
      </form>

      <!-- Sign Up Link -->
      <div class="text-center mt-6">
        <P class="text-sm text-gray-600">
          Hesabınız yok mu?
          <A href="/auth/sign-up" class="font-medium text-blue-600 hover:text-blue-500">Kayıt olun</A>
        </P>
      </div>
    </Card>
  </div>
</div>
