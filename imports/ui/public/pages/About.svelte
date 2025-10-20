<script lang="ts">
  import Icon from '../../common/atoms/Icon.svelte'
  import Footer from '../../common/components/Footer.svelte'
  import { onMount } from 'svelte'

  let mounted = $state(false)

  onMount(() => {
    mounted = true
  })

  const team = [
    {
      name: 'Kolay Randevu',
      role: 'Misyonumuz',
      icon: 'calendar-clock',
      description: 'Randevu almayı ve vermeyi dijital çağa taşıyoruz',
    },
    {
      name: 'Her Zaman Açık',
      role: 'Erişilebilirlik',
      icon: 'clock',
      description: '7/24 kesintisiz hizmet sunuyoruz',
    },
    {
      name: 'Güvenli Platform',
      role: 'Güvenlik',
      icon: 'shield-check',
      description: 'Verilerinizin güvenliği önceliğimiz',
    },
  ]

  const values = [
    {
      icon: 'users',
      title: 'Kullanıcı Odaklı',
      description: 'Sizin deneyiminiz bizim önceliğimiz',
    },
    {
      icon: 'zap',
      title: 'Hızlı & Pratik',
      description: 'Zaman kaybı olmadan anında randevu',
    },
    {
      icon: 'heart',
      title: 'Müşteri Memnuniyeti',
      description: 'Memnuniyetiniz bizim başarımız',
    },
    {
      icon: 'sparkles',
      title: 'Sürekli Gelişim',
      description: 'Her gün daha iyisini sunuyoruz',
    },
  ]
</script>

<div class="bg-gradient-to-b from-slate-50 to-white overflow-auto grow h-px">
  <!-- Hero Section -->
  <section class="relative overflow-hidden bg-gradient-to-br from-emerald-500 via-teal-500 to-cyan-500">
    <div class="absolute inset-0 bg-[url('/pattern.svg')] opacity-10"></div>
    <div class="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-20 sm:py-32">
      <div class="text-center transition-all duration-700 {mounted ? 'opacity-100 translate-y-0' : 'opacity-0 -translate-y-4'}">
        <h1 class="text-4xl sm:text-5xl md:text-6xl font-bold text-white mb-6">Hakkımızda</h1>
        <p class="text-xl sm:text-2xl text-white/90 max-w-3xl mx-auto">Randevu almayı ve vermeyi kolaylaştırmak için buradayız</p>
      </div>
    </div>
  </section>

  <!-- Story Section -->
  <section class="py-20 bg-white">
    <div class="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
      <div class="text-center mb-12">
        <h2 class="text-3xl sm:text-4xl font-bold text-gray-900 mb-4">Hikayemiz</h2>
        <div class="w-20 h-1 bg-gradient-to-r from-emerald-500 to-teal-500 mx-auto rounded-full"></div>
      </div>

      <div class="prose prose-lg max-w-none">
        <p class="text-gray-600 leading-relaxed mb-6">
          Randuu, randevu alma ve verme süreçlerini dijitalleştirerek hem kullanıcıların hem de işletmelerin hayatını kolaylaştırmak amacıyla kuruldu. Günümüzde hala birçok işletmede randevu almak için telefon etmek, müsaitlik sorgulamak ve onay beklemek gerekiyor. Biz bu süreci tamamen
          dijitalleştirdik.
        </p>

        <p class="text-gray-600 leading-relaxed mb-6">
          Platform üzerinden kullanıcılar, bulundukları konuma göre işletmeleri keşfedebilir, müsait saatleri görebilir ve anında randevu oluşturabilir. İşletmeler ise randevularını tek bir platformdan yönetebilir, müşterileriyle otomatik iletişim kurabilir ve iş süreçlerini optimize edebilir.
        </p>

        <p class="text-gray-600 leading-relaxed">Amacımız, Türkiye'nin her yerinde randevuya dayalı hizmet veren tüm işletmeleri dijital dünyaya taşımak ve kullanıcılara en iyi deneyimi sunmak.</p>
      </div>
    </div>
  </section>

  <!-- Mission & Values -->
  <section class="py-20 bg-gradient-to-b from-white to-slate-50">
    <div class="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
      <div class="text-center mb-16">
        <h2 class="text-3xl sm:text-4xl font-bold text-gray-900 mb-4">Değerlerimiz</h2>
        <p class="text-lg text-gray-600 max-w-2xl mx-auto">Bizi biz yapan prensipler</p>
      </div>

      <div class="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
        {#each values as value, index}
          <div class="bg-white rounded-2xl p-8 shadow-md hover:shadow-xl transition-all duration-300 hover:-translate-y-2 border border-gray-100" style="animation-delay: {index * 100}ms">
            <div class="w-14 h-14 bg-gradient-to-br from-emerald-400 to-teal-500 rounded-xl flex items-center justify-center mb-6 shadow-lg">
              <Icon name={value.icon} size={28} class="text-white" strokeWidth={2} />
            </div>
            <h3 class="text-xl font-bold text-gray-900 mb-3">{value.title}</h3>
            <p class="text-gray-600 leading-relaxed">{value.description}</p>
          </div>
        {/each}
      </div>
    </div>
  </section>

  <!-- Features Grid -->
  <section class="py-20 bg-white">
    <div class="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
      <div class="grid grid-cols-1 md:grid-cols-3 gap-8">
        {#each team as member}
          <div class="bg-gradient-to-br from-slate-50 to-white rounded-2xl p-8 shadow-md hover:shadow-xl transition-all duration-300 border border-gray-100">
            <div class="w-16 h-16 bg-gradient-to-br from-emerald-400 to-teal-500 rounded-2xl flex items-center justify-center mb-6 shadow-lg">
              <Icon name={member.icon} size={32} class="text-white" strokeWidth={2} />
            </div>
            <h3 class="text-2xl font-bold text-gray-900 mb-2">{member.name}</h3>
            <p class="text-emerald-600 font-semibold mb-4">{member.role}</p>
            <p class="text-gray-600 leading-relaxed">{member.description}</p>
          </div>
        {/each}
      </div>
    </div>
  </section>

  <!-- Contact Section -->
  <section class="py-20 bg-gradient-to-br from-emerald-500 via-teal-500 to-cyan-500 relative overflow-hidden">
    <div class="absolute inset-0 bg-black opacity-10"></div>
    <div class="relative max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
      <h2 class="text-3xl sm:text-4xl font-bold text-white mb-6">Bizimle İletişime Geçin</h2>
      <p class="text-xl text-white/90 mb-8">Sorularınız için her zaman yanınızdayız</p>
      <div class="flex flex-col sm:flex-row gap-4 justify-center items-center">
        <a href="mailto:info@randuu.com" class="inline-flex items-center gap-3 px-8 py-4 bg-white text-emerald-500 rounded-xl font-semibold text-lg shadow-xl hover:shadow-2xl transition-all duration-300 hover:scale-105">
          <Icon name="mail" size={24} />
          <span>info@randuu.com</span>
        </a>
      </div>
    </div>
  </section>

  <Footer />
</div>
