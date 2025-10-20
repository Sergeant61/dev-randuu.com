<script lang="ts">
  import { Input, Label } from 'flowbite-svelte'
  import { EyeSlashSolid, EyeSolid } from 'flowbite-svelte-icons'
  import NotiflixUtil from '/lib/utils/notiflix-util/client/notiflix-util'
  import { Accounts } from 'meteor/accounts-base'
  import { Modal } from 'flowbite-svelte'
  import { onMount } from 'svelte'

  let defaultModal = $state(false)
  let showCurrentPassword = $state(false)
  let showNewPassword = $state(false)
  let showConfirmPassword = $state(false)

  let formEl: HTMLFormElement | null = null
  let qrCode = $state('')
  let secret = $state('')
  let uri = $state('')
  let code = $state('')
  let has2faEnabled = $state(false)

  onMount(() => {
    // @ts-ignore
    Accounts.has2faEnabled((err, result) => {
      if (err) {
        NotiflixUtil.notify.failure(err.message)
        return
      }

      has2faEnabled = result
    })
  })

  async function handleSubmit(event: SubmitEvent) {
    event.preventDefault()

    const form = event.target as HTMLFormElement

    const currentPassword = form.currentPassword.value
    const newPassword = form.newPassword.value
    const confirmPassword = form.confirmPassword.value

    if (newPassword !== confirmPassword) {
      NotiflixUtil.notify.failure('Şifreler eşleşmiyor')
      return
    }

    Accounts.changePassword(currentPassword, newPassword, (error) => {
      if (error) {
        NotiflixUtil.notify.failure(error.message)
        return
      }

      NotiflixUtil.notify.success('Şifre başarıyla değiştirildi')
      formEl?.reset()
    })
  }

  function toggleCurrentPassword() {
    showCurrentPassword = !showCurrentPassword
  }

  function toggleNewPassword() {
    showNewPassword = !showNewPassword
  }

  function toggleConfirmPassword() {
    showConfirmPassword = !showConfirmPassword
  }

  function handle2fa() {
    // @ts-ignore
    Accounts.generate2faActivationQrCode('My app name', (err, result) => {
      if (err) {
        NotiflixUtil.notify.failure(err.message)
        return
      }
      const { svg, secret: secretResult, uri: uriResult } = result

      qrCode = btoa(unescape(encodeURIComponent(svg)))
      secret = secretResult
      uri = uriResult

      defaultModal = true
    })
  }

  function handle2faActivation() {
    // @ts-ignore
    Accounts.enableUser2fa(code, (err) => {
      if (err) {
        NotiflixUtil.notify.failure(err.message)
        return
      }

      defaultModal = false
      code = ''
      qrCode = ''
      secret = ''
      uri = ''

      NotiflixUtil.notify.success('2FA başarıyla aktif edildi')
      has2faEnabled = true
    })
  }

  function handle2faDeactivation() {
    // @ts-ignore
    Accounts.disableUser2fa((err) => {
      if (err) {
        NotiflixUtil.notify.failure(err.message)
        return
      }

      NotiflixUtil.notify.success('2FA başarıyla devre dışı bırakıldı')
      has2faEnabled = false
    })
  }
</script>

<form bind:this={formEl} onsubmit={handleSubmit} class="flex flex-col gap-4">
  <div>
    <Label for="currentPassword" class="mb-2 block text-sm font-medium text-gray-900">Mevcut Şifre</Label>
    <div class="relative">
      <Input id="currentPassword" name="currentPassword" type={showCurrentPassword ? 'text' : 'password'} placeholder="Mevcut Şifre" required size="lg" class="pr-10" />

      <button type="button" class="absolute inset-y-0 right-0 flex items-center pr-3" onclick={toggleCurrentPassword}>
        {#if showCurrentPassword}
          <EyeSlashSolid class="w-5 h-5 text-gray-400 hover:text-gray-600" />
        {:else}
          <EyeSolid class="w-5 h-5 text-gray-400 hover:text-gray-600" />
        {/if}
      </button>
    </div>
  </div>

  <!-- New Password Field -->
  <div>
    <Label for="newPassword" class="mb-2 block text-sm font-medium text-gray-900">Yeni Şifre</Label>
    <div class="relative">
      <Input id="newPassword" name="newPassword" type={showNewPassword ? 'text' : 'password'} placeholder="Yeni Şifre" required size="lg" class="pr-10" />

      <button type="button" class="absolute inset-y-0 right-0 flex items-center pr-3" onclick={toggleNewPassword}>
        {#if showNewPassword}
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
      <Input id="confirmPassword" name="confirmPassword" type={showConfirmPassword ? 'text' : 'password'} placeholder="Şifre Tekrarı" required size="lg" class="pr-10" />

      <button type="button" class="absolute inset-y-0 right-0 flex items-center pr-3" onclick={toggleConfirmPassword}>
        {#if showConfirmPassword}
          <EyeSlashSolid class="w-5 h-5 text-gray-400 hover:text-gray-600" />
        {:else}
          <EyeSolid class="w-5 h-5 text-gray-400 hover:text-gray-600" />
        {/if}
      </button>
    </div>
  </div>

  <!-- Footer -->
  <div class="flex justify-between">
    {#if !has2faEnabled}
      <button type="button" onclick={handle2fa} class="px-6 py-2 bg-amber-600 text-white rounded-lg hover:bg-amber-700 transition-colors"> 2FA Aktif Et </button>
    {:else}
      <button type="button" onclick={handle2faDeactivation} class="px-6 py-2 bg-red-600 text-white rounded-lg hover:bg-red-700 transition-colors"> 2FA Devre Dışı Bırak </button>
    {/if}

    <button type="submit" class="px-6 py-2 bg-blue-600 text-white rounded-lg hover:bg-blue-700 transition-colors"> Save changes </button>
  </div>
</form>

<Modal title="2FA Aktivasyon" bind:open={defaultModal} autoclose>
  <p class="text-base leading-relaxed text-gray-500 dark:text-gray-400">
    <img width="200" src={`data:image/svg+xml;base64,${qrCode}`} alt="QR Code" />
  </p>

  <p class="text-base leading-relaxed text-gray-500 dark:text-gray-400">
    <span class="font-bold">Secret:</span>
    {secret}
  </p>

  <p class="text-base leading-relaxed text-gray-500 dark:text-gray-400">
    <span class="font-bold">URI:</span>
    <a href={uri} target="_blank" class="text-blue-500"> Activation App </a>
  </p>

  <div>
    <Label for="code" class="mb-2 block text-sm font-medium text-gray-900">Kod</Label>
    <div class="relative">
      <Input id="code" name="code" bind:value={code} type="text" placeholder="Kod" required size="lg" class="pr-10" />
    </div>
  </div>

  <div class="flex justify-end">
    <button type="button" onclick={handle2faActivation} class="px-6 py-2 bg-blue-600 text-white rounded-lg hover:bg-blue-700 transition-colors"> Aktif Et </button>
  </div>
</Modal>
