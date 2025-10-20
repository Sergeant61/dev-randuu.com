<script lang="ts">
  import Icon from '../atoms/Icon.svelte'
  import { Meteor } from 'meteor/meteor'
  import { Tracker } from 'meteor/tracker'
  import { router } from 'tinro5'

  let userId = $state<string | null>(Meteor.userId())
  let user = $state<Meteor.User | null>(Meteor.user())
  let mobileMenuOpen = $state(false)
  let userDropdownOpen = $state(false)

  Tracker.autorun(() => {
    userId = Meteor.userId()
    user = Meteor.user()
  })

  let activeUrl = $state(window.location.pathname)

  window.addEventListener('popstate', () => {
    activeUrl = window.location.pathname
    mobileMenuOpen = false
  })

  function logout() {
    Meteor.logout()
    router.goto('/mobile/auth/login')
    userDropdownOpen = false
  }

  function isActive(path: string) {
    return activeUrl === path
  }

  function toggleMobileMenu() {
    mobileMenuOpen = !mobileMenuOpen
  }

  function toggleUserDropdown() {
    userDropdownOpen = !userDropdownOpen
  }

  // Close dropdowns when clicking outside
  function handleClickOutside(event: MouseEvent) {
    const target = event.target as HTMLElement
    if (!target.closest('.user-dropdown-container')) {
      userDropdownOpen = false
    }
  }
</script>

<svelte:window onclick={handleClickOutside} />

<nav class="bg-white/80 backdrop-blur-md border-b border-gray-200 sticky top-0 z-50">
  <div class="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
    <div class="flex justify-between items-center h-16">
      <!-- Logo -->
      <a href="/" class="flex items-center gap-3 group">
        <img src="/logo.svg" alt="Logo" class="h-12 w-auto transition-transform group-hover:scale-110" />
        <span class="text-xl font-bold bg-gradient-to-r from-emerald-500 to-teal-500 bg-clip-text text-transparent"> Randuu </span>
      </a>

      <!-- Desktop Navigation -->
      <div class="hidden md:flex items-center gap-1">
        <a href="/" class="px-4 py-2 rounded-lg font-medium transition-all {isActive('/') ? 'bg-gradient-to-r from-emerald-500 to-teal-500 text-white' : 'text-gray-700 hover:bg-gray-100'}"> Ana Sayfa </a>
        <a href="/about" class="px-4 py-2 rounded-lg font-medium transition-all {isActive('/about') ? 'bg-gradient-to-r from-emerald-500 to-teal-500 text-white' : 'text-gray-700 hover:bg-gray-100'}"> Hakkımızda </a>
        <a href="/mobile" class="px-4 py-2 rounded-lg font-medium transition-all {isActive('/mobile') ? 'bg-gradient-to-r from-emerald-500 to-teal-500 text-white' : 'text-gray-700 hover:bg-gray-100'}"> Keşfet </a>
      </div>

      <!-- Right Side Actions -->
      <div class="flex items-center gap-3">
        {#if userId}
          <!-- User Dropdown -->
          <div class="user-dropdown-container relative hidden md:block">
            <button onclick={toggleUserDropdown} class="flex items-center gap-2 px-3 py-2 rounded-lg hover:bg-gray-100 transition-all">
              <div class="w-8 h-8 bg-gradient-to-br from-emerald-400 to-teal-500 rounded-full flex items-center justify-center">
                <Icon name="user" size={18} class="text-white" />
              </div>
              <span class="font-medium text-gray-700">{user?.profile?.firstName || 'Kullanıcı'}</span>
              <Icon name={userDropdownOpen ? 'chevron-up' : 'chevron-down'} size={16} class="text-gray-500" />
            </button>

            {#if userDropdownOpen}
              <div class="absolute right-0 mt-2 w-56 bg-white rounded-xl shadow-xl border border-gray-200 py-2 animate-fadeIn">
                <div class="px-4 py-3 border-b border-gray-100">
                  <p class="text-sm font-semibold text-gray-900">{user?.profile?.firstName} {user?.profile?.lastName}</p>
                  <p class="text-xs text-gray-500 truncate">{user?.emails?.[0].address}</p>
                </div>
                <a href="/mobile/profile" class="flex items-center gap-3 px-4 py-2 text-sm text-gray-700 hover:bg-gray-50 transition-colors" onclick={() => (userDropdownOpen = false)}>
                  <Icon name="user-2" size={16} />
                  <span>Profil</span>
                </a>
                {#if (user as any)?.roles?.includes('admin')}
                  <a href="/admin/dashboard" class="flex items-center gap-3 px-4 py-2 text-sm text-gray-700 hover:bg-gray-50 transition-colors" onclick={() => (userDropdownOpen = false)}>
                    <Icon name="settings" size={16} />
                    <span>Admin Panel</span>
                  </a>
                {/if}
                <div class="border-t border-gray-100 mt-2 pt-2">
                  <button onclick={logout} class="flex items-center gap-3 px-4 py-2 text-sm text-red-600 hover:bg-red-50 transition-colors w-full">
                    <Icon name="log-out" size={16} />
                    <span>Çıkış Yap</span>
                  </button>
                </div>
              </div>
            {/if}
          </div>
        {:else}
          <!-- Auth Buttons -->
          <div class="hidden md:flex items-center gap-2">
            <a href="/mobile/auth/login" class="px-4 py-2 rounded-lg font-medium text-gray-700 hover:bg-gray-100 transition-all"> Giriş Yap </a>
            <a href="/mobile/auth/signup" class="px-4 py-2 bg-gradient-to-r from-emerald-500 to-teal-500 text-white rounded-lg font-medium hover:shadow-lg transition-all flex items-center gap-2">
              <Icon name="user-plus" size={18} />
              <span>Kayıt Ol</span>
            </a>
          </div>
        {/if}

        <!-- Mobile Menu Button -->
        <button onclick={toggleMobileMenu} class="md:hidden p-2 rounded-lg hover:bg-gray-100 transition-all" aria-label="Menu">
          <Icon name={mobileMenuOpen ? 'x' : 'menu'} size={24} class="text-gray-700" />
        </button>
      </div>
    </div>

    <!-- Mobile Menu -->
    {#if mobileMenuOpen}
      <div class="md:hidden py-4 border-t border-gray-200 animate-fadeIn">
        <div class="flex flex-col gap-2">
          <a href="/" class="px-4 py-2 rounded-lg font-medium transition-all {isActive('/') ? 'bg-gradient-to-r from-emerald-500 to-teal-500 text-white' : 'text-gray-700 hover:bg-gray-100'}" onclick={() => (mobileMenuOpen = false)}> Ana Sayfa </a>
          <a href="/about" class="px-4 py-2 rounded-lg font-medium transition-all {isActive('/about') ? 'bg-gradient-to-r from-emerald-500 to-teal-500 text-white' : 'text-gray-700 hover:bg-gray-100'}" onclick={() => (mobileMenuOpen = false)}> Hakkımızda </a>
          <a href="/mobile" class="px-4 py-2 rounded-lg font-medium transition-all {isActive('/mobile') ? 'bg-gradient-to-r from-emerald-500 to-teal-500 text-white' : 'text-gray-700 hover:bg-gray-100'}" onclick={() => (mobileMenuOpen = false)}> Keşfet </a>

          {#if userId}
            <div class="border-t border-gray-200 mt-2 pt-2">
              <div class="px-4 py-2 text-sm font-semibold text-gray-900">
                {user?.profile?.firstName}
                {user?.profile?.lastName}
              </div>
              <a href="/mobile/profile" class="px-4 py-2 rounded-lg font-medium text-gray-700 hover:bg-gray-100 flex items-center gap-2" onclick={() => (mobileMenuOpen = false)}>
                <Icon name="user-2" size={18} />
                <span>Profil</span>
              </a>
              {#if (user as any)?.roles?.includes('admin')}
                <a href="/admin/dashboard" class="px-4 py-2 rounded-lg font-medium text-gray-700 hover:bg-gray-100 flex items-center gap-2" onclick={() => (mobileMenuOpen = false)}>
                  <Icon name="settings" size={18} />
                  <span>Admin Panel</span>
                </a>
              {/if}
              <button
                onclick={() => {
                  logout()
                  mobileMenuOpen = false
                }}
                class="w-full px-4 py-2 rounded-lg font-medium text-red-600 hover:bg-red-50 flex items-center gap-2 mt-2"
              >
                <Icon name="log-out" size={18} />
                <span>Çıkış Yap</span>
              </button>
            </div>
          {:else}
            <div class="border-t border-gray-200 mt-2 pt-2 flex flex-col gap-2">
              <a href="/mobile/auth/login" class="px-4 py-2 rounded-lg font-medium text-gray-700 hover:bg-gray-100 transition-all" onclick={() => (mobileMenuOpen = false)}> Giriş Yap </a>
              <a href="/mobile/auth/signup" class="px-4 py-2 bg-gradient-to-r from-emerald-500 to-teal-500 text-white rounded-lg font-medium hover:shadow-lg transition-all flex items-center justify-center gap-2" onclick={() => (mobileMenuOpen = false)}>
                <Icon name="user-plus" size={18} />
                <span>Kayıt Ol</span>
              </a>
            </div>
          {/if}
        </div>
      </div>
    {/if}
  </div>
</nav>

<style>
  @keyframes fadeIn {
    from {
      opacity: 0;
      transform: translateY(-10px);
    }
    to {
      opacity: 1;
      transform: translateY(0);
    }
  }

  .animate-fadeIn {
    animation: fadeIn 0.2s ease-out;
  }
</style>
