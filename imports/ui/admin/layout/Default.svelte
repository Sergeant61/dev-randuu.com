<script lang="ts">
  import { Sidebar, SidebarGroup, SidebarWrapper, Avatar, Dropdown, DropdownItem, DropdownDivider, Button } from 'flowbite-svelte'
  import { GridSolid, UsersSolid, BellSolid, CogSolid, ArrowRightToBracketOutline } from 'flowbite-svelte-icons'
  import { router } from 'tinro5'
  import { adminSidebarState } from '../store/admin-dashboard-sidebar-state'
  import type { Snippet } from 'svelte'

  function toggleSidebar() {
    adminSidebarState.toggle()
  }

  const menuItems = [
    { icon: GridSolid, label: 'Dashboard', href: '/admin/dashboard' },
    { icon: UsersSolid, label: 'Users', href: '/admin/users' },
  ]

  interface IProps {
    children: Snippet
  }

  let { children }: IProps = $props()

  // Aktif menü öğesini dinamik olarak hesapla
  let currentPath = $state('')

  // Sayfa yüklendiğinde ve URL değiştiğinde path'i güncelle
  function updateCurrentPath() {
    currentPath = window.location.pathname
  }

  // Sayfa yüklendiğinde path'i güncelle
  if (typeof window !== 'undefined') {
    updateCurrentPath()
    // URL değişikliklerini dinle
    window.addEventListener('popstate', updateCurrentPath)
  }

  function navigateTo(href: string) {
    router.goto(href)
    updateCurrentPath()
  }
</script>

<div class="flex min-h-screen bg-gray-50">
  <!-- Sidebar -->
  <div class={`fixed inset-y-0 left-0 z-50 transition-transform duration-300 ease-in-out ${$adminSidebarState ? 'translate-x-0' : '-translate-x-full'} w-64`}>
    <Sidebar class="h-full bg-white border-r border-gray-200 shadow-sm" divClass="h-full">
      <SidebarWrapper class="h-full px-3 py-4">
        <!-- Logo/Brand -->
        <div class="flex items-center justify-between mb-6 px-3">
          <div class="flex items-center space-x-3">
            <div class="w-8 h-8 bg-blue-600 rounded-lg flex items-center justify-center">
              <GridSolid class="w-5 h-5 text-white" />
            </div>
            <span class="text-xl font-bold text-gray-900">Admin Panel</span>
          </div>
        </div>

        <!-- Navigation -->
        <SidebarGroup>
          {#each menuItems as item}
            <button onclick={() => navigateTo(item.href)} class={`w-full flex items-center p-2 text-gray-900 rounded-lg hover:bg-gray-100 group transition-colors ${currentPath === item.href ? 'bg-blue-50 text-blue-700' : ''}`}>
              <item.icon class={`w-5 h-5 transition duration-75 ${currentPath === item.href ? 'text-blue-700' : 'text-gray-500 group-hover:text-gray-900'}`} />
              <span class="ml-3 text-sm text-gray-900 font-medium">{item.label}</span>
            </button>
          {/each}
        </SidebarGroup>

        <!-- User Profile Section -->
        <div class="absolute bottom-4 left-3 right-3">
          <div class="flex items-center p-3 bg-gray-50 rounded-lg">
            <Avatar src="" alt="User avatar" class="w-8 h-8" />
            <div class="ml-3 flex-1 min-w-0">
              <p class="text-sm font-medium text-gray-900 truncate">Kenneth Osborne</p>
              <p class="text-xs text-gray-500 truncate">Admin</p>
            </div>
          </div>
        </div>
      </SidebarWrapper>
    </Sidebar>
  </div>

  <!-- Main Content Area -->
  <div class={`flex flex-col flex-1 transition-all duration-300 ease-in-out ${$adminSidebarState ? 'ml-64' : 'ml-0'}`}>
    <!-- Header -->
    <header class="bg-white border-b border-gray-200 shadow-sm">
      <div class="flex items-center justify-between h-16 px-4 sm:px-6 lg:px-8">
        <!-- Left side -->
        <div class="flex items-center space-x-4">
          <Button onclick={toggleSidebar} class="p-2 text-gray-600 hover:text-gray-900 hover:bg-gray-100 rounded-lg transition-colors lg:hidden" color="alternative" size="sm">
            <svg class="w-5 h-5" fill="currentColor" viewBox="0 0 20 20" xmlns="http://www.w3.org/2000/svg">
              <path fill-rule="evenodd" d="M3 5a1 1 0 011-1h12a1 1 0 110 2H4a1 1 0 01-1-1zM3 10a1 1 0 011-1h12a1 1 0 110 2H4a1 1 0 01-1-1zM3 15a1 1 0 011-1h12a1 1 0 110 2H4a1 1 0 01-1-1z" clip-rule="evenodd"></path>
            </svg>
          </Button>

          <!-- Desktop toggle button -->
          <Button onclick={toggleSidebar} class="hidden lg:flex p-2 text-gray-600 hover:text-gray-900 hover:bg-gray-100 rounded-lg transition-colors" color="alternative" size="sm">
            <svg class="w-5 h-5" fill="currentColor" viewBox="0 0 20 20" xmlns="http://www.w3.org/2000/svg">
              <path fill-rule="evenodd" d="M3 5a1 1 0 011-1h12a1 1 0 110 2H4a1 1 0 01-1-1zM3 10a1 1 0 011-1h12a1 1 0 110 2H4a1 1 0 01-1-1zM3 15a1 1 0 011-1h12a1 1 0 110 2H4a1 1 0 01-1-1z" clip-rule="evenodd"></path>
            </svg>
          </Button>

          <h1 class="text-xl font-semibold text-gray-900">Dashboard</h1>
        </div>

        <!-- Right side -->
        <div class="flex items-center space-x-4">
          <!-- Notifications -->
          <Button class="p-2 text-gray-600 hover:text-gray-900 hover:bg-gray-100 rounded-lg transition-colors relative" color="alternative" size="sm">
            <BellSolid class="w-5 h-5" />
            <span class="absolute top-1 right-1 w-2 h-2 bg-red-500 rounded-full"></span>
          </Button>

          <!-- Settings -->
          <Button class="p-2 text-gray-600 hover:text-gray-900 hover:bg-gray-100 rounded-lg transition-colors" color="alternative" size="sm">
            <CogSolid class="w-5 h-5" />
          </Button>

          <!-- User Menu -->
          <div class="relative">
            <Avatar src="" alt="User avatar" class="w-8 h-8 cursor-pointer hover:ring-2 hover:ring-blue-500 transition-all" id="user-menu-button" />
            <Dropdown triggeredBy="#user-menu-button" class="w-48">
              <DropdownItem class="flex items-center space-x-2">
                <Avatar src="" alt="User avatar" class="w-6 h-6" />
                <div class="flex flex-col">
                  <span class="text-sm font-medium text-gray-900">Kenneth Osborne</span>
                  <span class="text-xs text-gray-500">admin@example.com</span>
                </div>
              </DropdownItem>
              <DropdownDivider />
              <DropdownItem>Profil</DropdownItem>
              <DropdownItem>Ayarlar</DropdownItem>
              <DropdownDivider />
              <DropdownItem class="flex items-center space-x-2 text-red-600">
                <ArrowRightToBracketOutline class="w-4 h-4" />
                <span>Çıkış Yap</span>
              </DropdownItem>
            </Dropdown>
          </div>
        </div>
      </div>
    </header>

    <!-- Main Content -->
    <main class="flex-1 p-4 sm:p-6 lg:p-8">
      {@render children()}
    </main>
  </div>
</div>

<!-- Overlay for mobile -->
{#if $adminSidebarState}
  <div class="fixed inset-0 z-40 bg-gray-900 bg-opacity-50 lg:hidden" role="button" tabindex="0" onkeydown={toggleSidebar} onclick={toggleSidebar}></div>
{/if}
