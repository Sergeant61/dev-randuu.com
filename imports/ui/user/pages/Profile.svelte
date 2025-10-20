<script lang="ts">
  import { Input, Label } from 'flowbite-svelte'
  import { EnvelopeSolid, UserSolid } from 'flowbite-svelte-icons'
  import { Meteor } from 'meteor/meteor'
  import { Tracker } from 'meteor/tracker'

  // let userId = $state<string | null>(Meteor.userId())
  let user = $state<Meteor.User | null>(Meteor.user())
  let avatarUrl = $state<string | null>(null)
  let fileInput = $state<HTMLInputElement | null>(null)

  Tracker.autorun(() => {
    // userId = Meteor.userId()
    user = Meteor.user()
    avatarUrl = user?.profile?.avatarUrl || null
  })

  async function handleSubmit(event: SubmitEvent) {
    event.preventDefault()

    const form = event.target as HTMLFormElement

    const firstName = form.firstName.value
    const lastName = form.lastName.value

    // await Methods.auth.users.updateProfile({ firstName, lastName, avatarUrl: avatarUrl || undefined })
  }

  function handleChangePicture(event: MouseEvent) {
    event.preventDefault()

    if (fileInput) {
      fileInput.click()
    }
  }

  function handleDeletePicture(event: MouseEvent) {
    event.preventDefault()

    avatarUrl = null
  }

  function handleFileChange(event: Event) {
    event.preventDefault()

    const file = (event.target as HTMLInputElement).files?.[0]
    // todo: s3 upload

    if (file) {
      avatarUrl = URL.createObjectURL(file)
    }
  }
</script>

<form onsubmit={handleSubmit} class="flex flex-col gap-4">
  <div>
    <h2 class="text-lg font-medium text-gray-900 mb-4">Profile picture</h2>
    <div class="flex items-center gap-6">
      <!-- Profil Resmi -->
      <div class="relative">
        <div class="w-20 h-20 rounded-full border-2 border-gray-300 flex items-center justify-center overflow-hidden">
          <img src={avatarUrl || '/assets/images/no-image.svg'} alt="Profile" class="w-full h-full object-cover" />
        </div>
      </div>

      <!-- Butonlar -->
      <div class="flex gap-3">
        <input bind:this={fileInput} onchange={handleFileChange} type="file" name="avatarUrl" accept="image/*" class="hidden" />
        <button type="button" class="px-4 py-2 bg-blue-600 text-white rounded-lg hover:bg-blue-700 transition-colors" onclick={handleChangePicture}> Change picture </button>
        <button type="button" class="px-4 py-2 text-red-600 border border-red-600 rounded-lg hover:bg-red-50 transition-colors" onclick={handleDeletePicture}> Delete picture </button>
      </div>
    </div>
  </div>

  <div>
    <Label for="firstName" class="mb-2 block text-sm font-medium text-gray-900">Ad</Label>
    <div class="relative">
      <Input id="firstName" name="firstName" type="text" placeholder="Ad" required size="lg" class="pl-10" value={user?.profile?.firstName} />
      <div class="absolute inset-y-0 left-0 flex items-center pl-3">
        <UserSolid class="w-5 h-5 text-gray-400" />
      </div>
    </div>
  </div>

  <!-- Last Name Field -->
  <div>
    <Label for="lastName" class="mb-2 block text-sm font-medium text-gray-900">Soyad</Label>
    <div class="relative">
      <Input id="lastName" name="lastName" type="text" placeholder="Soyad" required size="lg" class="pl-10" value={user?.profile?.lastName} />
      <div class="absolute inset-y-0 left-0 flex items-center pl-3">
        <UserSolid class="w-5 h-5 text-gray-400" />
      </div>
    </div>
  </div>

  <!-- Email Field -->
  <div>
    <Label for="email" class="mb-2 block text-sm font-medium text-gray-900">E-posta Adresi</Label>
    <div class="relative">
      <Input id="email" name="email" type="email" placeholder="ornek@email.com" disabled size="lg" class="pl-10" value={user?.emails?.[0].address} />
      <div class="absolute inset-y-0 left-0 flex items-center pl-3">
        <EnvelopeSolid class="w-5 h-5 text-gray-400" />
      </div>
    </div>
  </div>

  <!-- Footer -->
  <div class="flex justify-end">
    <button type="submit" class="px-6 py-2 bg-blue-600 text-white rounded-lg hover:bg-blue-700 transition-colors"> Save changes </button>
  </div>
</form>
