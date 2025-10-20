<script lang="ts">
  import Icon from '../../common/atoms/Icon.svelte'
  import { onMount, onDestroy } from 'svelte'
  import Footer from '../../common/components/Footer.svelte'
  import { Meteor } from 'meteor/meteor'
  import { Tracker } from 'meteor/tracker'
  import { BusinessTypes } from '/imports/api/definitions'

  let mounted = $state(false)
  let userId = $state<string | null>(Meteor.userId())
  let currentSlide = $state(0)
  let intervalId: NodeJS.Timeout | null = null
  let isHovering = $state(false)

  Tracker.autorun(() => {
    userId = Meteor.userId()
  })

  onMount(() => {
    mounted = true
    startAutoplay()
  })

  onDestroy(() => {
    stopAutoplay()
  })

  function startAutoplay() {
    intervalId = setInterval(() => {
      if (!isHovering) {
        nextSlide()
      }
    }, 3000)
  }

  function stopAutoplay() {
    if (intervalId) {
      clearInterval(intervalId)
      intervalId = null
    }
  }

  function nextSlide() {
    currentSlide = (currentSlide + 1) % BusinessTypes.length
  }

  function prevSlide() {
    currentSlide = (currentSlide - 1 + BusinessTypes.length) % BusinessTypes.length
  }

  function goToSlide(index: number) {
    currentSlide = index
  }

  const features = [
    {
      icon: 'gift',
      title: 'Ücretsiz',
      description: 'Tüm özellikler tamamen ücretsiz, gizli ücret yok',
    },
    {
      icon: 'map-pin',
      title: 'Konuma Özel',
      description: 'Yakınınızdaki işletmeleri keşfedin, anında randevu alın',
    },
    {
      icon: 'calendar-clock',
      title: 'Hızlı & Kolay',
      description: 'Sadece birkaç tıklamayla randevunuzu oluşturun',
    },
    {
      icon: 'sparkles',
      title: 'Akıllı Sistem',
      description: 'Otomatik hatırlatmalar ve müsaitlik kontrolü',
    },
    {
      icon: 'shield-check',
      title: 'Güvenli',
      description: 'Verileriniz şifreli ve güvende',
    },
  ]

  const tenantFeatures = [
    {
      icon: 'calendar-check',
      title: 'Kolay Yönetim',
      description: 'Randevularınızı tek yerden yönetin',
    },
    {
      icon: 'building-2',
      title: 'İşletmenizi Büyütün',
      description: 'Yeni müşterilere kolayca ulaşın',
    },
    {
      icon: 'bar-chart',
      title: 'Analitik & Raporlar',
      description: 'İşletmenizin performansını takip edin',
    },
    {
      icon: 'bell',
      title: 'Otomatik Bildirimler',
      description: 'Müşterileriniz otomatik hatırlatılır',
    },
  ]
</script>

<div class="bg-gradient-to-b from-slate-50 to-white overflow-auto grow h-px">
  <!-- Hero Section -->
  <section class="relative overflow-hidden">
    <!-- Background Decoration -->
    <div class="absolute inset-0 overflow-hidden pointer-events-none">
      <div class="absolute -top-40 -right-40 w-80 h-80 bg-emerald-100 rounded-full blur-3xl opacity-30"></div>
      <div class="absolute -bottom-40 -left-40 w-80 h-80 bg-teal-100 rounded-full blur-3xl opacity-30"></div>
    </div>

    <div class="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 pt-20 pb-24 sm:pt-32 sm:pb-32">
      <div class="text-center">
        <!-- Logo -->
        <div class="flex justify-center mb-8 transition-all duration-700 {mounted ? 'opacity-100 translate-y-0' : 'opacity-0 -translate-y-4'}">
          <img src="/logo.svg" alt="Logo" class="h-32 w-auto drop-shadow-lg" />
        </div>

        <!-- Main Heading -->
        <h1 class="text-4xl sm:text-5xl md:text-6xl lg:text-7xl font-bold text-gray-900 mb-6 transition-all duration-700 delay-100 {mounted ? 'opacity-100 translate-y-0' : 'opacity-0 -translate-y-4'}">
          Randevularınız Artık
          <span class="bg-gradient-to-r from-emerald-500 via-teal-500 to-cyan-500 bg-clip-text text-transparent"> Çok Kolay </span>
        </h1>

        <!-- Subtitle -->
        <p class="text-lg sm:text-xl md:text-2xl text-gray-600 mb-12 max-w-3xl mx-auto transition-all duration-700 delay-200 {mounted ? 'opacity-100 translate-y-0' : 'opacity-0 -translate-y-4'}">
          Konumunuza göre işletmeleri keşfedin, anında randevu alın.<br class="hidden sm:block" />
          Vakit kaybetmeyin, zamanınız değerli!
        </p>

        <!-- CTA Buttons -->
        <div class="flex flex-col sm:flex-row gap-4 justify-center items-center mb-16 transition-all duration-700 delay-300 {mounted ? 'opacity-100 translate-y-0' : 'opacity-0 -translate-y-4'}">
          <a
            href="/mobile/explore"
            class="group relative w-full sm:w-auto px-8 py-4 bg-gradient-to-r from-emerald-500 to-teal-500 text-white rounded-xl font-semibold text-lg shadow-lg hover:shadow-xl transition-all duration-300 hover:scale-105 flex items-center justify-center gap-3 overflow-hidden"
          >
            <span class="absolute inset-0 bg-gradient-to-r from-teal-500 to-cyan-500 opacity-0 group-hover:opacity-100 transition-opacity duration-300"></span>
            <Icon name="calendar-plus" size={24} class="relative z-10" />
            <span class="relative z-10">Randevu Al</span>
            <Icon name="arrow-right" size={20} class="relative z-10 group-hover:translate-x-1 transition-transform" />
          </a>

          <a
            href={userId ? '/mobile/tenants' : '/mobile/auth/login'}
            class="group relative w-full sm:w-auto px-8 py-4 bg-white text-gray-900 rounded-xl font-semibold text-lg shadow-lg hover:shadow-xl transition-all duration-300 hover:scale-105 flex items-center justify-center gap-3 border-2 border-gray-200 hover:border-emerald-300"
          >
            <Icon name="store" size={24} class="text-emerald-500" />
            <span>Randevu Ver</span>
            <Icon name="arrow-right" size={20} class="group-hover:translate-x-1 transition-transform text-emerald-500" />
          </a>
        </div>

        <!-- Stats -->
        <div class="grid grid-cols-2 lg:grid-cols-4 gap-6 max-w-4xl mx-auto transition-all duration-700 delay-400 {mounted ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-4'}">
          <div class="bg-white/50 backdrop-blur-sm rounded-2xl p-6 shadow-md hover:shadow-lg transition-shadow">
            <div class="text-3xl sm:text-4xl font-bold text-emerald-500 mb-2">7/24</div>
            <div class="text-sm sm:text-base text-gray-600">Erişim</div>
          </div>
          <div class="bg-white/50 backdrop-blur-sm rounded-2xl p-6 shadow-md hover:shadow-lg transition-shadow">
            <div class="text-3xl sm:text-4xl font-bold text-teal-500 mb-2">5dk</div>
            <div class="text-sm sm:text-base text-gray-600">Hızlı Randevu</div>
          </div>
          <div class="bg-white/50 backdrop-blur-sm rounded-2xl p-6 shadow-md hover:shadow-lg transition-shadow">
            <div class="text-3xl sm:text-4xl font-bold text-cyan-500 mb-2">100%</div>
            <div class="text-sm sm:text-base text-gray-600">Güvenli</div>
          </div>
          <div class="bg-white/50 backdrop-blur-sm rounded-2xl p-6 shadow-md hover:shadow-lg transition-shadow">
            <div class="text-3xl sm:text-4xl font-bold text-emerald-600 mb-2">∞</div>
            <div class="text-sm sm:text-base text-gray-600">Sınırsız</div>
          </div>
        </div>
      </div>
    </div>
  </section>

  <!-- Features Section - For Users -->
  <section class="py-20 bg-white">
    <div class="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
      <div class="text-center mb-16">
        <h2 class="text-3xl sm:text-4xl md:text-5xl font-bold text-gray-900 mb-4">
          Size Özel <span class="text-emerald-500">Özellikler</span>
        </h2>
        <p class="text-lg sm:text-xl text-gray-600 max-w-2xl mx-auto">Randevu almak hiç bu kadar kolay olmamıştı</p>
      </div>

      <div class="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
        {#each features as feature, index}
          <div class="group bg-gradient-to-br from-slate-50 to-white rounded-2xl p-8 shadow-md hover:shadow-xl transition-all duration-300 hover:-translate-y-2 border border-gray-100" style="animation-delay: {index * 100}ms">
            <div class="w-14 h-14 bg-gradient-to-br from-emerald-400 to-teal-500 rounded-xl flex items-center justify-center mb-6 group-hover:scale-110 transition-transform shadow-lg">
              <Icon name={feature.icon} size={28} class="text-white" strokeWidth={2} />
            </div>
            <h3 class="text-xl font-bold text-gray-900 mb-3">{feature.title}</h3>
            <p class="text-gray-600 leading-relaxed">{feature.description}</p>
          </div>
        {/each}
      </div>
    </div>
  </section>

  <!-- Tenant Features Section -->
  <section class="py-20 bg-gradient-to-b from-white to-slate-50">
    <div class="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
      <div class="text-center mb-16">
        <div class="inline-flex items-center gap-2 bg-emerald-100 text-emerald-700 px-4 py-2 rounded-full text-sm font-semibold mb-6">
          <Icon name="store" size={16} />
          İşletme Sahipleri İçin
        </div>
        <h2 class="text-3xl sm:text-4xl md:text-5xl font-bold text-gray-900 mb-4">
          Randevu Sistemi ile <span class="text-emerald-500">Uğraşmayın</span>
        </h2>
        <p class="text-lg sm:text-xl text-gray-600 max-w-2xl mx-auto">Tüm randevu süreçlerinizi otomatikleştirin, işletmenize odaklanın</p>
      </div>

      <div class="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
        {#each tenantFeatures as feature, index}
          <div class="group bg-white rounded-2xl p-8 shadow-md hover:shadow-xl transition-all duration-300 hover:-translate-y-2 border border-emerald-100" style="animation-delay: {index * 100}ms">
            <div class="w-14 h-14 bg-gradient-to-br from-emerald-400 to-teal-500 rounded-xl flex items-center justify-center mb-6 group-hover:scale-110 transition-transform shadow-lg">
              <Icon name={feature.icon} size={28} class="text-white" strokeWidth={2} />
            </div>
            <h3 class="text-xl font-bold text-gray-900 mb-3">{feature.title}</h3>
            <p class="text-gray-600 leading-relaxed">{feature.description}</p>
          </div>
        {/each}
      </div>

      <!-- Tenant CTA -->
      <div class="mt-16 text-center">
        <a href="/auth/signin" class="inline-flex items-center gap-3 px-8 py-4 bg-gradient-to-r from-emerald-500 to-teal-500 text-white rounded-xl font-semibold text-lg shadow-lg hover:shadow-xl transition-all duration-300 hover:scale-105">
          <Icon name="sparkles" size={24} />
          <span>Hemen Başlayın</span>
          <Icon name="arrow-right" size={20} />
        </a>
        <p class="mt-4 text-gray-600">Ücretsiz deneyin, kredi kartı gerekmez</p>
      </div>
    </div>
  </section>

  <!-- Services Carousel Section -->
  <section class="py-20 bg-gradient-to-b from-slate-50 to-white overflow-hidden">
    <div class="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
      <div class="text-center mb-16">
        <div class="inline-flex items-center gap-2 bg-emerald-100 text-emerald-700 px-4 py-2 rounded-full text-sm font-semibold mb-6">
          <Icon name="sparkles" size={16} />
          Hizmet Kategorileri
        </div>
        <h2 class="text-3xl sm:text-4xl md:text-5xl font-bold text-gray-900 mb-4">
          Binlerce <span class="text-emerald-500">Hizmet</span> Tek Platformda
        </h2>
        <p class="text-lg sm:text-xl text-gray-600 max-w-2xl mx-auto">Aradığınız her türlü randevu hizmeti için doğru yerdesiniz</p>
      </div>

      <!-- Carousel Container -->
      <!-- svelte-ignore a11y_no_static_element_interactions -->
      <div class="relative" onmouseenter={() => (isHovering = true)} onmouseleave={() => (isHovering = false)}>
        <!-- Main Carousel -->
        <div class="overflow-hidden rounded-3xl">
          <div class="flex transition-transform duration-500 ease-in-out" style="transform: translateX(-{currentSlide * 100}%)">
            {#each BusinessTypes as category}
              <div class="min-w-full px-2">
                <div class="bg-gradient-to-br from-white to-slate-50 rounded-2xl p-8 sm:p-12 border border-gray-100">
                  <div class="flex flex-col md:flex-row items-center gap-8">
                    <!-- Category Icon & Info -->
                    <div class="flex-shrink-0 text-center md:text-left">
                      <div class="w-24 h-24 sm:w-32 sm:h-32 bg-gradient-to-br from-emerald-400 to-teal-500 rounded-3xl flex items-center justify-center mb-4 mx-auto md:mx-0 shadow-2xl">
                        <Icon name={category.icon} size={48} class="text-white" strokeWidth={2} />
                      </div>
                      <h3 class="text-2xl sm:text-3xl font-bold text-gray-900 mb-2">{category.label}</h3>
                      <p class="text-gray-600">{category.services.length} farklı hizmet</p>
                    </div>

                    <!-- Services Grid -->
                    <div class="flex-1 w-full">
                      <div class="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-4 gap-3">
                        {#each category.services as service}
                          <div class="group bg-white rounded-xl p-4 shadow-sm hover:shadow-md transition-all duration-300 hover:-translate-y-1 border border-gray-100">
                            <div class="flex items-center gap-2 mb-2">
                              <div class="w-8 h-8 bg-gradient-to-br from-emerald-100 to-teal-50 rounded-lg flex items-center justify-center group-hover:scale-110 transition-transform">
                                <Icon name={service.icon} size={16} class="text-emerald-600" />
                              </div>
                            </div>
                            <p class="text-sm font-medium text-gray-900">{service.label}</p>
                          </div>
                        {/each}
                      </div>
                    </div>
                  </div>
                </div>
              </div>
            {/each}
          </div>
        </div>

        <!-- Navigation Arrows -->
        <button onclick={prevSlide} class="absolute left-0 top-1/2 -translate-y-1/2 -translate-x-4 w-12 h-12 bg-white rounded-full shadow-xl flex items-center justify-center hover:bg-emerald-50 transition-all duration-300 hover:scale-110 border border-gray-200 z-10" aria-label="Önceki">
          <Icon name="chevron-left" size={24} class="text-emerald-600" />
        </button>

        <button onclick={nextSlide} class="absolute right-0 top-1/2 -translate-y-1/2 translate-x-4 w-12 h-12 bg-white rounded-full shadow-xl flex items-center justify-center hover:bg-emerald-50 transition-all duration-300 hover:scale-110 border border-gray-200 z-10" aria-label="Sonraki">
          <Icon name="chevron-right" size={24} class="text-emerald-600" />
        </button>

        <!-- Dots Indicator -->
        <div class="flex justify-center gap-2 mt-8">
          {#each BusinessTypes as _, index}
            <button onclick={() => goToSlide(index)} class="transition-all duration-300 rounded-full {currentSlide === index ? 'w-8 bg-emerald-500' : 'w-2 bg-gray-300 hover:bg-emerald-300'} h-2" aria-label="Slayt {index + 1}"></button>
          {/each}
        </div>
      </div>

      <!-- CTA -->
      <div class="mt-12 text-center">
        <a href="/mobile/explore" class="inline-flex items-center gap-3 px-8 py-4 bg-gradient-to-r from-emerald-500 to-teal-500 text-white rounded-xl font-semibold text-lg shadow-lg hover:shadow-xl transition-all duration-300 hover:scale-105">
          <Icon name="search" size={24} />
          <span>Tüm Hizmetleri Keşfet</span>
          <Icon name="arrow-right" size={20} />
        </a>
      </div>
    </div>
  </section>

  <!-- How It Works Section -->
  <section class="py-20 bg-white">
    <div class="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
      <div class="text-center mb-16">
        <h2 class="text-3xl sm:text-4xl md:text-5xl font-bold text-gray-900 mb-4">
          Nasıl <span class="text-emerald-500">Çalışır?</span>
        </h2>
        <p class="text-lg sm:text-xl text-gray-600 max-w-2xl mx-auto">Sadece 3 adımda randevunuz hazır</p>
      </div>

      <div class="grid grid-cols-1 md:grid-cols-3 gap-8 md:gap-12">
        <div class="text-center">
          <div class="relative inline-block mb-6">
            <div class="w-20 h-20 bg-gradient-to-br from-emerald-400 to-teal-500 rounded-2xl flex items-center justify-center shadow-xl">
              <Icon name="map-pin" size={40} class="text-white" strokeWidth={2} />
            </div>
            <div class="absolute -top-2 -right-2 w-8 h-8 bg-white rounded-full flex items-center justify-center shadow-md font-bold text-emerald-500">1</div>
          </div>
          <h3 class="text-2xl font-bold text-gray-900 mb-3">Keşfedin</h3>
          <p class="text-gray-600 leading-relaxed">Konumunuza göre size en yakın işletmeleri bulun</p>
        </div>

        <div class="text-center">
          <div class="relative inline-block mb-6">
            <div class="w-20 h-20 bg-gradient-to-br from-teal-400 to-cyan-500 rounded-2xl flex items-center justify-center shadow-xl">
              <Icon name="calendar-clock" size={40} class="text-white" strokeWidth={2} />
            </div>
            <div class="absolute -top-2 -right-2 w-8 h-8 bg-white rounded-full flex items-center justify-center shadow-md font-bold text-teal-500">2</div>
          </div>
          <h3 class="text-2xl font-bold text-gray-900 mb-3">Seçin</h3>
          <p class="text-gray-600 leading-relaxed">Uygun saat ve hizmeti seçin</p>
        </div>

        <div class="text-center">
          <div class="relative inline-block mb-6">
            <div class="w-20 h-20 bg-gradient-to-br from-cyan-400 to-emerald-500 rounded-2xl flex items-center justify-center shadow-xl">
              <Icon name="square-check" size={40} class="text-white" strokeWidth={2} />
            </div>
            <div class="absolute -top-2 -right-2 w-8 h-8 bg-white rounded-full flex items-center justify-center shadow-md font-bold text-cyan-500">3</div>
          </div>
          <h3 class="text-2xl font-bold text-gray-900 mb-3">Onaylayın</h3>
          <p class="text-gray-600 leading-relaxed">Randevunuz hazır, hatırlatma alın</p>
        </div>
      </div>
    </div>
  </section>

  <!-- Final CTA Section -->
  <section class="py-20 bg-gradient-to-br from-emerald-500 via-teal-500 to-cyan-500 relative overflow-hidden">
    <div class="absolute inset-0 bg-black opacity-10"></div>
    <div class="absolute inset-0 bg-[url('/pattern.svg')] opacity-10"></div>

    <div class="relative max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
      <h2 class="text-3xl sm:text-4xl md:text-5xl font-bold text-white mb-6">Hazır mısınız?</h2>
      <p class="text-xl text-white/90 mb-12 max-w-2xl mx-auto">Binlerce kullanıcı ve işletme zaten bizimle. Siz de aramıza katılın!</p>

      <div class="flex flex-col sm:flex-row gap-4 justify-center items-center">
        <a href="/mobile" class="w-full sm:w-auto px-8 py-4 bg-white text-emerald-500 rounded-xl font-semibold text-lg shadow-xl hover:shadow-2xl transition-all duration-300 hover:scale-105 flex items-center justify-center gap-3">
          <Icon name="calendar-plus" size={24} />
          <span>Randevu Al</span>
        </a>

        <a href="/auth/signin" class="w-full sm:w-auto px-8 py-4 bg-white/10 backdrop-blur-sm text-white rounded-xl font-semibold text-lg border-2 border-white/30 hover:bg-white/20 transition-all duration-300 hover:scale-105 flex items-center justify-center gap-3">
          <Icon name="store" size={24} />
          <span>İşletme Olarak Başla</span>
        </a>
      </div>
    </div>
  </section>

  <Footer />
</div>
