<script lang="ts">
  import { Meteor } from 'meteor/meteor'
  import Icon from '../atoms/Icon.svelte'
  import { Tracker } from 'meteor/tracker'

  const currentYear = new Date().getFullYear()

  let userId = $state<string | null>(Meteor.userId())

  Tracker.autorun(() => {
    userId = Meteor.userId()
  })

  const quickLinks = [
    { name: 'Ana Sayfa', href: '/' },
    { name: 'Hakkımızda', href: '/about' },
    { name: 'Keşfet', href: '/mobile' },
    { name: 'İletişim', href: '/about' },
  ]

  const legalLinks = [
    { name: 'Gizlilik Politikası', href: '/privacy' },
    { name: 'Kullanım Şartları', href: '/terms' },
    { name: 'Çerez Politikası', href: '/cookies' },
  ]

  const socialLinks = [
    { name: 'instagram', icon: 'instagram', href: '#' },
    { name: 'twitter', icon: 'twitter', href: '#' },
    { name: 'facebook', icon: 'facebook', href: '#' },
    { name: 'linkedin', icon: 'linkedin', href: '#' },
  ]
</script>

<footer class="bg-gradient-to-b from-white to-gray-50 border-t border-gray-200">
  <div class="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
    <div class="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8 mb-8">
      <!-- Brand Section -->
      <div class="lg:col-span-2">
        <a href="/" class="flex items-center gap-3 mb-4 group">
          <img src="/logo.svg" alt="Logo" class="h-12 w-auto transition-transform group-hover:scale-110" />
          <span class="text-xl font-bold bg-gradient-to-r from-emerald-500 to-teal-500 bg-clip-text text-transparent"> Randuu </span>
        </a>
        <p class="text-gray-600 mb-4 max-w-md">Konumunuza göre işletmeleri keşfedin, anında randevu alın. Zamanınız değerli, vakit kaybetmeyin!</p>
        <div class="flex items-center gap-3">
          {#each socialLinks as social}
            <a href={social.href} class="w-10 h-10 rounded-full bg-gray-100 hover:bg-gradient-to-br hover:from-emerald-400 hover:to-teal-500 flex items-center justify-center transition-all group" aria-label={social.name}>
              <Icon name={social.icon} size={18} class="text-gray-600 group-hover:text-white transition-colors" />
            </a>
          {/each}
        </div>
      </div>

      <!-- Quick Links -->
      <div>
        <h3 class="text-sm font-bold text-gray-900 uppercase tracking-wider mb-4">Hızlı Erişim</h3>
        <ul class="space-y-3">
          {#each quickLinks as link}
            <li>
              <a href={link.href} class="text-gray-600 hover:text-emerald-500 transition-colors inline-flex items-center gap-2 group">
                <Icon name="chevron-right" size={14} class="group-hover:translate-x-1 transition-transform" />
                {link.name}
              </a>
            </li>
          {/each}
        </ul>
      </div>

      <!-- Legal Links -->
      <div>
        <h3 class="text-sm font-bold text-gray-900 uppercase tracking-wider mb-4">Yasal</h3>
        <ul class="space-y-3">
          {#each legalLinks as link}
            <li>
              <a href={link.href} class="text-gray-600 hover:text-emerald-500 transition-colors inline-flex items-center gap-2 group">
                <Icon name="chevron-right" size={14} class="group-hover:translate-x-1 transition-transform" />
                {link.name}
              </a>
            </li>
          {/each}
        </ul>
      </div>
    </div>

    <!-- Bottom Section -->
    <div class="border-t border-gray-200 pt-8 flex flex-col sm:flex-row justify-between items-center gap-4">
      <div class="flex items-center gap-2 text-sm text-gray-600">
        <Icon name="heart-handshake" size={16} class="text-emerald-500" />
        <span>© {currentYear} Randuu. Created by <a class="text-emerald-500 underline" href="https://remana.tech">remana.</a> Tüm hakları saklıdır.</span>
      </div>

      <div class="flex items-center gap-4 text-sm text-gray-600">
        <a href="/mobile/explore" class="hover:text-emerald-500 transition-colors flex items-center gap-2">
          <Icon name="calendar-plus" size={16} />
          <span>Randevu Al</span>
        </a>
        <span class="text-gray-300">•</span>
        <a href={userId ? '/mobile/tenants' : '/mobile/auth/login'} class="hover:text-emerald-500 transition-colors flex items-center gap-2">
          <Icon name="store" size={16} />
          <span>İşletme Olarak Katıl</span>
        </a>
      </div>
    </div>
  </div>
</footer>
