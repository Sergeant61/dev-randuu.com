<script lang="ts">
  import Navbar from '../../common/components/Navbar.svelte'
  import Footer from '../../common/components/Footer.svelte'
  import { router } from 'tinro5'
  import type { Snippet } from 'svelte'

  interface IProps {
    children: Snippet
  }

  let { children }: IProps = $props()

  const menuItems = [
    { id: 'profile', label: 'Profile', icon: 'user' },
    { id: 'security', label: 'Security', icon: 'settings' },
  ]

  let currentMenuId = $state('')

  // Sayfa yüklendiğinde ve URL değiştiğinde path'i güncelle
  function updateCurrentPath() {
    currentMenuId = window.location.pathname.split('/').pop() || ''
  }

  // Sayfa yüklendiğinde path'i güncelle
  if (typeof window !== 'undefined') {
    updateCurrentPath()
    // URL değişikliklerini dinle
    window.addEventListener('popstate', updateCurrentPath)
  }

  function navigateTo(itemId: string) {
    router.goto(`/user/${itemId}`)
    updateCurrentPath()
  }
</script>

<header class="grow-0">
  <Navbar />
</header>

<main class="grow flex flex-col">
  <div class="flex items-center justify-center p-6">
    <div class="w-full max-w-4xl bg-white rounded-xl shadow-sm overflow-hidden">
      <!-- Content -->
      <div class="flex">
        <!-- Sol Menü -->
        <div class="w-72 bg-gray-50 border-r border-gray-200">
          <nav class="p-4 space-y-1">
            {#each menuItems as item (item.id)}
              <button onclick={() => navigateTo(item.id)} class="w-full text-left flex items-center gap-3 px-4 py-3 rounded-lg transition-colors {currentMenuId === item.id ? 'bg-blue-50 text-blue-700 border-r-2 border-blue-700' : 'text-gray-700 hover:bg-gray-100'}">
                <span class="text-lg">{item.icon}</span>
                <span class="font-medium">{item.label}</span>
              </button>
            {/each}
          </nav>
        </div>

        <!-- Sağ İçerik Alanı -->
        <div class="flex-1 p-8">
          {@render children()}
        </div>
      </div>
    </div>
  </div>
</main>

<footer class="grow-0">
  <Footer />
</footer>
