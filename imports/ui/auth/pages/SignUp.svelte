<script lang="ts">
  import { Card, Label, Input, Button, P, A } from 'flowbite-svelte'
  import { EnvelopeSolid, EyeSlashSolid, EyeSolid, UserSolid } from 'flowbite-svelte-icons'
  import { Accounts } from 'meteor/accounts-base'
  import NotiflixUtil from '/lib/utils/notiflix-util/client/notiflix-util'
  import { router } from 'tinro5'

  let showPassword = false
  let isLoading = false

  async function handleSubmit(event: SubmitEvent) {
    event.preventDefault()
    isLoading = true

    const form = event.target as HTMLFormElement

    const firstName = form.firstName.value
    const lastName = form.lastName.value
    const email = form.email.value
    const password = form.password.value
    const confirmPassword = form.confirmPassword.value
    const acceptTerms = form.acceptTerms.checked

    // Şifre doğrulama
    if (password !== confirmPassword) {
      NotiflixUtil.notify.failure('Şifreler eşleşmiyor!')
      isLoading = false
      return
    }

    if (!acceptTerms) {
      NotiflixUtil.notify.failure('Kullanım şartlarını kabul etmelisiniz!')
      isLoading = false
      return
    }

    try {
      await Accounts.createUserAsync({
        email,
        password,
        profile: {
          firstName,
          lastName,
          status: 'active',
          fullName: `${firstName} ${lastName}`,
        },
      })

      // await Methods.auth.users.resendVerification()

      router.goto('/')
      NotiflixUtil.notify.success('Kullanıcı başarıyla oluşturuldu!')
    } catch (error) {
      console.error(error)
      NotiflixUtil.notify.failure('Kullanıcı oluşturulamadı!')
    } finally {
      isLoading = false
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
        <h2 class="text-3xl font-bold text-gray-900 mb-2">Kayıt Ol</h2>
        <P class="text-gray-600">Yeni hesap oluşturun</P>
      </div>

      <form onsubmit={handleSubmit} class="space-y-6">
        <!-- First Name Field -->
        <div>
          <Label for="firstName" class="mb-2 block text-sm font-medium text-gray-900">Ad</Label>
          <div class="relative">
            <Input id="firstName" name="firstName" type="text" placeholder="Ad" required size="lg" class="pl-10" />
            <div class="absolute inset-y-0 left-0 flex items-center pl-3">
              <UserSolid class="w-5 h-5 text-gray-400" />
            </div>
          </div>
        </div>

        <!-- Last Name Field -->
        <div>
          <Label for="lastName" class="mb-2 block text-sm font-medium text-gray-900">Soyad</Label>
          <div class="relative">
            <Input id="lastName" name="lastName" type="text" placeholder="Soyad" required size="lg" class="pl-10" />
            <div class="absolute inset-y-0 left-0 flex items-center pl-3">
              <UserSolid class="w-5 h-5 text-gray-400" />
            </div>
          </div>
        </div>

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

        <!-- Password Field -->
        <div>
          <Label for="password" class="mb-2 block text-sm font-medium text-gray-900">Şifre</Label>
          <div class="relative">
            <Input id="password" name="password" type={showPassword ? 'text' : 'password'} placeholder="••••••••" required size="lg" class="pr-10" />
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
            <Input id="confirmPassword" name="confirmPassword" type={showPassword ? 'text' : 'password'} placeholder="••••••••" required size="lg" class="pr-10" />
            <button type="button" class="absolute inset-y-0 right-0 flex items-center pr-3" onclick={togglePassword}>
              {#if showPassword}
                <EyeSlashSolid class="w-5 h-5 text-gray-400 hover:text-gray-600" />
              {:else}
                <EyeSolid class="w-5 h-5 text-gray-400 hover:text-gray-600" />
              {/if}
            </button>
          </div>
        </div>

        <!-- Terms and Conditions -->
        <div class="flex items-center">
          <input id="acceptTerms" name="acceptTerms" type="checkbox" class="h-4 w-4 text-blue-600 focus:ring-blue-500 border-gray-300 rounded" required />
          <label for="acceptTerms" class="ml-2 block text-sm text-gray-900">
            <A href="/terms" class="font-medium text-blue-600 hover:text-blue-500">Kullanım şartlarını</A> ve
            <A href="/privacy" class="font-medium text-blue-600 hover:text-blue-500">gizlilik politikasını</A> kabul ediyorum
          </label>
        </div>

        <!-- Submit Button -->
        <Button type="submit" size="lg" class="w-full" disabled={isLoading} color="blue">
          {#if isLoading}
            <svg class="animate-spin -ml-1 mr-3 h-5 w-5 text-white" xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24">
              <circle class="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" stroke-width="4"></circle>
              <path class="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4zm2 5.291A7.962 7.962 0 014 12H0c0 3.042 1.135 5.824 3 7.938l3-2.647z"></path>
            </svg>
            Kayıt oluşturuluyor...
          {:else}
            Kayıt Ol
          {/if}
        </Button>
      </form>

      <!-- Sign In Link -->
      <div class="text-center mt-6">
        <P class="text-sm text-gray-600">
          Zaten hesabınız var mı?
          <A href="/auth/sign-in" class="font-medium text-blue-600 hover:text-blue-500">Giriş yapın</A>
        </P>
      </div>
    </Card>
  </div>
</div>
