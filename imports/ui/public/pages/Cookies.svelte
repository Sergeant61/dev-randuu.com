<script lang="ts">
  import Icon from '../../common/atoms/Icon.svelte'
  import Footer from '../../common/components/Footer.svelte'
  import { onMount } from 'svelte'

  let mounted = $state(false)

  onMount(() => {
    mounted = true
  })
</script>

<div class="bg-gradient-to-b from-slate-50 to-white overflow-auto grow h-px">
  <!-- Hero Section -->
  <section class="relative overflow-hidden bg-gradient-to-br from-emerald-500 via-teal-500 to-cyan-500">
    <div class="absolute inset-0 bg-[url('/pattern.svg')] opacity-10"></div>
    <div class="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-20 sm:py-24">
      <div class="text-center transition-all duration-700 {mounted ? 'opacity-100 translate-y-0' : 'opacity-0 -translate-y-4'}">
        <div class="inline-flex items-center justify-center w-20 h-20 bg-white/20 backdrop-blur-sm rounded-2xl mb-6">
          <Icon name="cookie" size={40} class="text-white" strokeWidth={2} />
        </div>
        <h1 class="text-4xl sm:text-5xl md:text-6xl font-bold text-white mb-6">Çerez Politikası</h1>
        <p class="text-lg sm:text-xl text-white/90 max-w-2xl mx-auto">Son Güncelleme: 12 Ekim 2025</p>
      </div>
    </div>
  </section>

  <!-- Content -->
  <section class="py-16 sm:py-20 bg-white">
    <div class="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
      <div class="prose prose-lg max-w-none">
        <!-- Introduction -->
        <div class="mb-12">
          <p class="text-gray-600 leading-relaxed text-lg">Randuu platformu, kullanıcı deneyimini iyileştirmek ve hizmetlerimizi optimize etmek amacıyla çerezler kullanmaktadır. Bu politika, çerezlerin nasıl kullanıldığını ve bunları nasıl yönetebileceğinizi açıklamaktadır.</p>
        </div>

        <!-- Section 1 -->
        <div class="mb-12 bg-slate-50 rounded-2xl p-8 border border-gray-100">
          <div class="flex items-start gap-4 mb-4">
            <div class="w-10 h-10 bg-gradient-to-br from-emerald-400 to-teal-500 rounded-lg flex items-center justify-center flex-shrink-0">
              <Icon name="info" size={20} class="text-white" strokeWidth={2} />
            </div>
            <div>
              <h2 class="text-2xl font-bold text-gray-900 mb-4">1. Çerez Nedir?</h2>
              <p class="text-gray-600 leading-relaxed mb-4">Çerezler, bir web sitesini ziyaret ettiğinizde cihazınıza (bilgisayar, tablet, telefon) kaydedilen küçük metin dosyalarıdır. Çerezler, web sitelerinin daha verimli çalışmasını sağlar ve site sahiplerine bilgi sağlar.</p>
              <p class="text-gray-600 leading-relaxed">Çerezler genellikle kullanıcı tercihlerini hatırlamak, oturum bilgilerini saklamak ve site performansını analiz etmek için kullanılır.</p>
            </div>
          </div>
        </div>

        <!-- Section 2 -->
        <div class="mb-12 bg-slate-50 rounded-2xl p-8 border border-gray-100">
          <div class="flex items-start gap-4 mb-4">
            <div class="w-10 h-10 bg-gradient-to-br from-teal-400 to-cyan-500 rounded-lg flex items-center justify-center flex-shrink-0">
              <Icon name="layers" size={20} class="text-white" strokeWidth={2} />
            </div>
            <div>
              <h2 class="text-2xl font-bold text-gray-900 mb-4">2. Kullandığımız Çerez Türleri</h2>

              <!-- Essential Cookies -->
              <div class="mb-6">
                <h3 class="text-xl font-bold text-gray-900 mb-3 flex items-center gap-2">
                  <Icon name="shield-check" size={20} class="text-emerald-500" />
                  Zorunlu Çerezler
                </h3>
                <p class="text-gray-600 leading-relaxed mb-2">Bu çerezler, platformun temel işlevlerini yerine getirmesi için gereklidir ve kapatılamaz:</p>
                <ul class="space-y-2 text-gray-600 ml-7">
                  <li class="flex items-start gap-2">
                    <Icon name="dot" size={20} class="text-emerald-500 mt-1 flex-shrink-0" />
                    <span>Oturum yönetimi ve kimlik doğrulama</span>
                  </li>
                  <li class="flex items-start gap-2">
                    <Icon name="dot" size={20} class="text-emerald-500 mt-1 flex-shrink-0" />
                    <span>Güvenlik ve dolandırıcılık önleme</span>
                  </li>
                  <li class="flex items-start gap-2">
                    <Icon name="dot" size={20} class="text-emerald-500 mt-1 flex-shrink-0" />
                    <span>Form verilerinin geçici olarak saklanması</span>
                  </li>
                </ul>
              </div>

              <!-- Performance Cookies -->
              <div class="mb-6">
                <h3 class="text-xl font-bold text-gray-900 mb-3 flex items-center gap-2">
                  <Icon name="bar-chart" size={20} class="text-teal-500" />
                  Performans Çerezleri
                </h3>
                <p class="text-gray-600 leading-relaxed mb-2">Bu çerezler, platformun nasıl kullanıldığını anlamamıza yardımcı olur:</p>
                <ul class="space-y-2 text-gray-600 ml-7">
                  <li class="flex items-start gap-2">
                    <Icon name="dot" size={20} class="text-teal-500 mt-1 flex-shrink-0" />
                    <span>Hangi sayfaların ziyaret edildiği</span>
                  </li>
                  <li class="flex items-start gap-2">
                    <Icon name="dot" size={20} class="text-teal-500 mt-1 flex-shrink-0" />
                    <span>Hata mesajları ve performans sorunları</span>
                  </li>
                  <li class="flex items-start gap-2">
                    <Icon name="dot" size={20} class="text-teal-500 mt-1 flex-shrink-0" />
                    <span>Kullanıcı davranışları ve site kullanımı</span>
                  </li>
                </ul>
              </div>

              <!-- Functional Cookies -->
              <div class="mb-6">
                <h3 class="text-xl font-bold text-gray-900 mb-3 flex items-center gap-2">
                  <Icon name="settings" size={20} class="text-cyan-500" />
                  İşlevsel Çerezler
                </h3>
                <p class="text-gray-600 leading-relaxed mb-2">Bu çerezler, tercihlerinizi hatırlayarak daha iyi bir deneyim sunar:</p>
                <ul class="space-y-2 text-gray-600 ml-7">
                  <li class="flex items-start gap-2">
                    <Icon name="dot" size={20} class="text-cyan-500 mt-1 flex-shrink-0" />
                    <span>Dil tercihleri</span>
                  </li>
                  <li class="flex items-start gap-2">
                    <Icon name="dot" size={20} class="text-cyan-500 mt-1 flex-shrink-0" />
                    <span>Konum bilgileri (izninizle)</span>
                  </li>
                  <li class="flex items-start gap-2">
                    <Icon name="dot" size={20} class="text-cyan-500 mt-1 flex-shrink-0" />
                    <span>Kullanıcı arayüzü tercihleri</span>
                  </li>
                  <li class="flex items-start gap-2">
                    <Icon name="dot" size={20} class="text-cyan-500 mt-1 flex-shrink-0" />
                    <span>Son aramaların hatırlanması</span>
                  </li>
                </ul>
              </div>

              <!-- Marketing Cookies -->
              <div>
                <h3 class="text-xl font-bold text-gray-900 mb-3 flex items-center gap-2">
                  <Icon name="target" size={20} class="text-emerald-500" />
                  Pazarlama Çerezleri
                </h3>
                <p class="text-gray-600 leading-relaxed mb-2">Bu çerezler, size özel içerik ve reklamlar sunmak için kullanılır:</p>
                <ul class="space-y-2 text-gray-600 ml-7">
                  <li class="flex items-start gap-2">
                    <Icon name="dot" size={20} class="text-emerald-500 mt-1 flex-shrink-0" />
                    <span>İlgi alanlarınıza göre öneriler</span>
                  </li>
                  <li class="flex items-start gap-2">
                    <Icon name="dot" size={20} class="text-emerald-500 mt-1 flex-shrink-0" />
                    <span>Reklam kampanyalarının etkinliği</span>
                  </li>
                  <li class="flex items-start gap-2">
                    <Icon name="dot" size={20} class="text-emerald-500 mt-1 flex-shrink-0" />
                    <span>Sosyal medya entegrasyonları</span>
                  </li>
                </ul>
              </div>
            </div>
          </div>
        </div>

        <!-- Section 3 -->
        <div class="mb-12 bg-slate-50 rounded-2xl p-8 border border-gray-100">
          <div class="flex items-start gap-4 mb-4">
            <div class="w-10 h-10 bg-gradient-to-br from-cyan-400 to-emerald-500 rounded-lg flex items-center justify-center flex-shrink-0">
              <Icon name="clock" size={20} class="text-white" strokeWidth={2} />
            </div>
            <div>
              <h2 class="text-2xl font-bold text-gray-900 mb-4">3. Çerezlerin Süresi</h2>

              <div class="mb-4">
                <h3 class="text-lg font-bold text-gray-900 mb-2 flex items-center gap-2">
                  <Icon name="zap" size={18} class="text-emerald-500" />
                  Oturum Çerezleri
                </h3>
                <p class="text-gray-600 leading-relaxed">Tarayıcınızı kapattığınızda otomatik olarak silinir. Oturum yönetimi ve geçici veriler için kullanılır.</p>
              </div>

              <div>
                <h3 class="text-lg font-bold text-gray-900 mb-2 flex items-center gap-2">
                  <Icon name="calendar" size={18} class="text-teal-500" />
                  Kalıcı Çerezler
                </h3>
                <p class="text-gray-600 leading-relaxed">Belirli bir süre (genellikle 1 ay - 2 yıl arası) cihazınızda kalır. Tercihlerinizi hatırlamak ve analiz yapmak için kullanılır.</p>
              </div>
            </div>
          </div>
        </div>

        <!-- Section 4 -->
        <div class="mb-12 bg-slate-50 rounded-2xl p-8 border border-gray-100">
          <div class="flex items-start gap-4 mb-4">
            <div class="w-10 h-10 bg-gradient-to-br from-emerald-400 to-teal-500 rounded-lg flex items-center justify-center flex-shrink-0">
              <Icon name="users" size={20} class="text-white" strokeWidth={2} />
            </div>
            <div>
              <h2 class="text-2xl font-bold text-gray-900 mb-4">4. Üçüncü Taraf Çerezler</h2>
              <p class="text-gray-600 leading-relaxed mb-4">Platformumuzda aşağıdaki üçüncü taraf hizmetlerinin çerezlerini kullanabiliriz:</p>
              <ul class="space-y-3 text-gray-600">
                <li class="flex items-start gap-2">
                  <Icon name="chevron-right" size={20} class="text-emerald-500 mt-1 flex-shrink-0" />
                  <span><strong>Google Analytics:</strong> Site kullanımını ve performansını analiz etmek için</span>
                </li>
                <li class="flex items-start gap-2">
                  <Icon name="chevron-right" size={20} class="text-emerald-500 mt-1 flex-shrink-0" />
                  <span><strong>Google Maps:</strong> Konum tabanlı hizmetler sunmak için</span>
                </li>
                <li class="flex items-start gap-2">
                  <Icon name="chevron-right" size={20} class="text-emerald-500 mt-1 flex-shrink-0" />
                  <span><strong>Sosyal Medya:</strong> İçerik paylaşımı ve sosyal etkileşim için</span>
                </li>
              </ul>
              <p class="text-gray-600 leading-relaxed mt-4">Bu üçüncü taraf hizmetlerin kendi gizlilik politikaları ve çerez kullanımları vardır.</p>
            </div>
          </div>
        </div>

        <!-- Section 5 -->
        <div class="mb-12 bg-gradient-to-br from-emerald-50 to-teal-50 rounded-2xl p-8 border-2 border-emerald-200">
          <div class="flex items-start gap-4 mb-4">
            <div class="w-10 h-10 bg-gradient-to-br from-emerald-400 to-teal-500 rounded-lg flex items-center justify-center flex-shrink-0">
              <Icon name="sliders" size={20} class="text-white" strokeWidth={2} />
            </div>
            <div>
              <h2 class="text-2xl font-bold text-gray-900 mb-4">5. Çerezleri Nasıl Yönetebilirsiniz?</h2>
              <p class="text-gray-600 leading-relaxed mb-4">Çerezleri yönetmek için aşağıdaki yöntemleri kullanabilirsiniz:</p>

              <div class="space-y-4">
                <div class="bg-white rounded-xl p-6 shadow-sm">
                  <h3 class="text-lg font-bold text-gray-900 mb-3 flex items-center gap-2">
                    <Icon name="globe" size={18} class="text-emerald-500" />
                    Tarayıcı Ayarları
                  </h3>
                  <p class="text-gray-600 leading-relaxed mb-3">Çoğu tarayıcı, çerezleri yönetmenize veya engellemenize izin verir:</p>
                  <ul class="space-y-2 text-gray-600 text-sm">
                    <li class="flex items-start gap-2">
                      <Icon name="dot" size={16} class="text-emerald-500 mt-1" />
                      <span><strong>Chrome:</strong> Ayarlar → Gizlilik ve güvenlik → Çerezler</span>
                    </li>
                    <li class="flex items-start gap-2">
                      <Icon name="dot" size={16} class="text-emerald-500 mt-1" />
                      <span><strong>Firefox:</strong> Ayarlar → Gizlilik ve Güvenlik → Çerezler</span>
                    </li>
                    <li class="flex items-start gap-2">
                      <Icon name="dot" size={16} class="text-emerald-500 mt-1" />
                      <span><strong>Safari:</strong> Tercihler → Gizlilik → Çerezleri Engelle</span>
                    </li>
                    <li class="flex items-start gap-2">
                      <Icon name="dot" size={16} class="text-emerald-500 mt-1" />
                      <span><strong>Edge:</strong> Ayarlar → Gizlilik → Çerezler</span>
                    </li>
                  </ul>
                </div>

                <div class="bg-white rounded-xl p-6 shadow-sm">
                  <h3 class="text-lg font-bold text-gray-900 mb-3 flex items-center gap-2">
                    <Icon name="alert-circle" size={18} class="text-amber-500" />
                    Önemli Uyarı
                  </h3>
                  <p class="text-gray-600 leading-relaxed">Çerezleri engellerseniz veya silerseniz, platformun bazı özellikleri düzgün çalışmayabilir. Örneğin, oturum açma bilgileriniz hatırlanmaz ve tercihleriniz kaybolabilir.</p>
                </div>
              </div>
            </div>
          </div>
        </div>

        <!-- Section 6 -->
        <div class="mb-12 bg-slate-50 rounded-2xl p-8 border border-gray-100">
          <div class="flex items-start gap-4 mb-4">
            <div class="w-10 h-10 bg-gradient-to-br from-teal-400 to-cyan-500 rounded-lg flex items-center justify-center flex-shrink-0">
              <Icon name="shield-check" size={20} class="text-white" strokeWidth={2} />
            </div>
            <div>
              <h2 class="text-2xl font-bold text-gray-900 mb-4">6. Gizliliğinizi Koruma</h2>
              <p class="text-gray-600 leading-relaxed mb-4">
                Çerezler aracılığıyla toplanan veriler, <a href="/privacy" class="text-emerald-500 hover:text-emerald-600 underline font-semibold">Gizlilik Politikamız</a> kapsamında korunmaktadır.
              </p>
              <ul class="space-y-2 text-gray-600">
                <li class="flex items-start gap-2">
                  <Icon name="check-circle" size={20} class="text-emerald-500 mt-1 flex-shrink-0" />
                  <span>Verileriniz şifreli olarak saklanır</span>
                </li>
                <li class="flex items-start gap-2">
                  <Icon name="check-circle" size={20} class="text-emerald-500 mt-1 flex-shrink-0" />
                  <span>Kişisel bilgileriniz satılmaz</span>
                </li>
                <li class="flex items-start gap-2">
                  <Icon name="check-circle" size={20} class="text-emerald-500 mt-1 flex-shrink-0" />
                  <span>KVKK ve GDPR uyumlu çalışıyoruz</span>
                </li>
              </ul>
            </div>
          </div>
        </div>

        <!-- Contact -->
        <div class="bg-gradient-to-br from-emerald-50 to-teal-50 rounded-2xl p-8 border-2 border-emerald-200">
          <div class="flex items-start gap-4">
            <div class="w-10 h-10 bg-gradient-to-br from-emerald-400 to-teal-500 rounded-lg flex items-center justify-center flex-shrink-0">
              <Icon name="mail" size={20} class="text-white" strokeWidth={2} />
            </div>
            <div>
              <h2 class="text-2xl font-bold text-gray-900 mb-4">İletişim</h2>
              <p class="text-gray-600 leading-relaxed mb-4">Çerez politikamız hakkında sorularınız için bizimle iletişime geçebilirsiniz:</p>
              <a href="mailto:privacy@randuu.com" class="inline-flex items-center gap-2 text-emerald-600 hover:text-emerald-700 font-semibold">
                <Icon name="mail" size={18} />
                <span>privacy@randuu.com</span>
              </a>
            </div>
          </div>
        </div>
      </div>
    </div>
  </section>

  <Footer />
</div>
