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
          <Icon name="file-text" size={40} class="text-white" strokeWidth={2} />
        </div>
        <h1 class="text-4xl sm:text-5xl md:text-6xl font-bold text-white mb-6">Kullanım Şartları</h1>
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
          <p class="text-gray-600 leading-relaxed text-lg">Randuu platformunu kullanarak aşağıdaki kullanım şartlarını kabul etmiş olursunuz. Lütfen bu şartları dikkatlice okuyunuz.</p>
        </div>

        <!-- Section 1 -->
        <div class="mb-12 bg-slate-50 rounded-2xl p-8 border border-gray-100">
          <div class="flex items-start gap-4 mb-4">
            <div class="w-10 h-10 bg-gradient-to-br from-emerald-400 to-teal-500 rounded-lg flex items-center justify-center flex-shrink-0">
              <Icon name="user-plus" size={20} class="text-white" strokeWidth={2} />
            </div>
            <div>
              <h2 class="text-2xl font-bold text-gray-900 mb-4">1. Hesap Oluşturma</h2>
              <p class="text-gray-600 leading-relaxed mb-4">Platformumuzu kullanmak için:</p>
              <ul class="space-y-2 text-gray-600">
                <li class="flex items-start gap-2">
                  <Icon name="chevron-right" size={20} class="text-emerald-500 mt-1 flex-shrink-0" />
                  <span>18 yaşından büyük olmalısınız veya yasal vasi izniniz bulunmalıdır</span>
                </li>
                <li class="flex items-start gap-2">
                  <Icon name="chevron-right" size={20} class="text-emerald-500 mt-1 flex-shrink-0" />
                  <span>Doğru, güncel ve eksiksiz bilgiler sağlamalısınız</span>
                </li>
                <li class="flex items-start gap-2">
                  <Icon name="chevron-right" size={20} class="text-emerald-500 mt-1 flex-shrink-0" />
                  <span>Hesap güvenliğinizden siz sorumlusunuz</span>
                </li>
                <li class="flex items-start gap-2">
                  <Icon name="chevron-right" size={20} class="text-emerald-500 mt-1 flex-shrink-0" />
                  <span>Şifrenizi başkalarıyla paylaşmamalısınız</span>
                </li>
                <li class="flex items-start gap-2">
                  <Icon name="chevron-right" size={20} class="text-emerald-500 mt-1 flex-shrink-0" />
                  <span>Hesabınızda gerçekleşen tüm aktivitelerden sorumlusunuz</span>
                </li>
              </ul>
            </div>
          </div>
        </div>

        <!-- Section 2 -->
        <div class="mb-12 bg-slate-50 rounded-2xl p-8 border border-gray-100">
          <div class="flex items-start gap-4 mb-4">
            <div class="w-10 h-10 bg-gradient-to-br from-teal-400 to-cyan-500 rounded-lg flex items-center justify-center flex-shrink-0">
              <Icon name="calendar" size={20} class="text-white" strokeWidth={2} />
            </div>
            <div>
              <h2 class="text-2xl font-bold text-gray-900 mb-4">2. Randevu Oluşturma ve İptal</h2>
              <p class="text-gray-600 leading-relaxed mb-4">Randevu sistemini kullanırken:</p>
              <ul class="space-y-2 text-gray-600">
                <li class="flex items-start gap-2">
                  <Icon name="check-circle" size={20} class="text-emerald-500 mt-1 flex-shrink-0" />
                  <span>Randevularınızı zamanında iptal etmekle yükümlüsünüz</span>
                </li>
                <li class="flex items-start gap-2">
                  <Icon name="check-circle" size={20} class="text-emerald-500 mt-1 flex-shrink-0" />
                  <span>İşletmelerin iptal politikalarına uymayı kabul edersiniz</span>
                </li>
                <li class="flex items-start gap-2">
                  <Icon name="check-circle" size={20} class="text-emerald-500 mt-1 flex-shrink-0" />
                  <span>Sahte veya hileli randevular oluşturamazsınız</span>
                </li>
                <li class="flex items-start gap-2">
                  <Icon name="check-circle" size={20} class="text-emerald-500 mt-1 flex-shrink-0" />
                  <span>Randuu, randevuların yerine getirilmesinden sorumlu değildir</span>
                </li>
                <li class="flex items-start gap-2">
                  <Icon name="check-circle" size={20} class="text-emerald-500 mt-1 flex-shrink-0" />
                  <span>Randevu anlaşmazlıkları doğrudan işletme ile çözülmelidir</span>
                </li>
              </ul>
            </div>
          </div>
        </div>

        <!-- Section 3 -->
        <div class="mb-12 bg-slate-50 rounded-2xl p-8 border border-gray-100">
          <div class="flex items-start gap-4 mb-4">
            <div class="w-10 h-10 bg-gradient-to-br from-cyan-400 to-emerald-500 rounded-lg flex items-center justify-center flex-shrink-0">
              <Icon name="circle-x" size={20} class="text-white" strokeWidth={2} />
            </div>
            <div>
              <h2 class="text-2xl font-bold text-gray-900 mb-4">3. Yasak Davranışlar</h2>
              <p class="text-gray-600 leading-relaxed mb-4">Platformu kullanırken aşağıdaki davranışlar yasaktır:</p>
              <ul class="space-y-2 text-gray-600">
                <li class="flex items-start gap-2">
                  <Icon name="x" size={20} class="text-red-500 mt-1 flex-shrink-0" />
                  <span>Platformun güvenliğini tehlikeye atmak veya hacklemek</span>
                </li>
                <li class="flex items-start gap-2">
                  <Icon name="x" size={20} class="text-red-500 mt-1 flex-shrink-0" />
                  <span>Başkalarının hesaplarını izinsiz kullanmak</span>
                </li>
                <li class="flex items-start gap-2">
                  <Icon name="x" size={20} class="text-red-500 mt-1 flex-shrink-0" />
                  <span>Spam, zararlı yazılım veya virüs yaymak</span>
                </li>
                <li class="flex items-start gap-2">
                  <Icon name="x" size={20} class="text-red-500 mt-1 flex-shrink-0" />
                  <span>Yanıltıcı, sahte veya hileli bilgiler paylaşmak</span>
                </li>
                <li class="flex items-start gap-2">
                  <Icon name="x" size={20} class="text-red-500 mt-1 flex-shrink-0" />
                  <span>Telif haklarını ihlal eden içerikler yüklemek</span>
                </li>
                <li class="flex items-start gap-2">
                  <Icon name="x" size={20} class="text-red-500 mt-1 flex-shrink-0" />
                  <span>Platformu otomatik botlar veya scriptler ile kullanmak</span>
                </li>
                <li class="flex items-start gap-2">
                  <Icon name="x" size={20} class="text-red-500 mt-1 flex-shrink-0" />
                  <span>Diğer kullanıcıları taciz etmek veya rahatsız etmek</span>
                </li>
              </ul>
            </div>
          </div>
        </div>

        <!-- Section 4 -->
        <div class="mb-12 bg-slate-50 rounded-2xl p-8 border border-gray-100">
          <div class="flex items-start gap-4 mb-4">
            <div class="w-10 h-10 bg-gradient-to-br from-emerald-400 to-teal-500 rounded-lg flex items-center justify-center flex-shrink-0">
              <Icon name="store" size={20} class="text-white" strokeWidth={2} />
            </div>
            <div>
              <h2 class="text-2xl font-bold text-gray-900 mb-4">4. İşletme Hesapları</h2>
              <p class="text-gray-600 leading-relaxed mb-4">İşletme hesabı oluşturuyorsanız:</p>
              <ul class="space-y-2 text-gray-600">
                <li class="flex items-start gap-2">
                  <Icon name="arrow-right" size={20} class="text-emerald-500 mt-1 flex-shrink-0" />
                  <span>İşletmeniz adına hareket etme yetkiniz olmalıdır</span>
                </li>
                <li class="flex items-start gap-2">
                  <Icon name="arrow-right" size={20} class="text-emerald-500 mt-1 flex-shrink-0" />
                  <span>Doğru ve güncel işletme bilgileri sağlamalısınız</span>
                </li>
                <li class="flex items-start gap-2">
                  <Icon name="arrow-right" size={20} class="text-emerald-500 mt-1 flex-shrink-0" />
                  <span>Müşterilere kaliteli hizmet sunmakla yükümlüsünüz</span>
                </li>
                <li class="flex items-start gap-2">
                  <Icon name="arrow-right" size={20} class="text-emerald-500 mt-1 flex-shrink-0" />
                  <span>Randevuları zamanında onaylamak ve iptal etmek zorundasınız</span>
                </li>
                <li class="flex items-start gap-2">
                  <Icon name="arrow-right" size={20} class="text-emerald-500 mt-1 flex-shrink-0" />
                  <span>Yanıltıcı fiyat veya hizmet bilgileri veremezsiniz</span>
                </li>
              </ul>
            </div>
          </div>
        </div>

        <!-- Section 5 -->
        <div class="mb-12 bg-slate-50 rounded-2xl p-8 border border-gray-100">
          <div class="flex items-start gap-4 mb-4">
            <div class="w-10 h-10 bg-gradient-to-br from-teal-400 to-cyan-500 rounded-lg flex items-center justify-center flex-shrink-0">
              <Icon name="credit-card" size={20} class="text-white" strokeWidth={2} />
            </div>
            <div>
              <h2 class="text-2xl font-bold text-gray-900 mb-4">5. Ücretler ve Ödemeler</h2>
              <p class="text-gray-600 leading-relaxed mb-4">Platform kullanımı şu anda tamamen ücretsizdir. Gelecekte ücretli özellikler eklenebilir:</p>
              <ul class="space-y-2 text-gray-600">
                <li class="flex items-start gap-2">
                  <Icon name="info" size={20} class="text-emerald-500 mt-1 flex-shrink-0" />
                  <span>Ücret değişiklikleri önceden bildirilecektir</span>
                </li>
                <li class="flex items-start gap-2">
                  <Icon name="info" size={20} class="text-emerald-500 mt-1 flex-shrink-0" />
                  <span>Randevu ödemeleri doğrudan işletme ile yapılır</span>
                </li>
                <li class="flex items-start gap-2">
                  <Icon name="info" size={20} class="text-emerald-500 mt-1 flex-shrink-0" />
                  <span>Randuu, ödeme anlaşmazlıklarından sorumlu değildir</span>
                </li>
              </ul>
            </div>
          </div>
        </div>

        <!-- Section 6 -->
        <div class="mb-12 bg-slate-50 rounded-2xl p-8 border border-gray-100">
          <div class="flex items-start gap-4 mb-4">
            <div class="w-10 h-10 bg-gradient-to-br from-cyan-400 to-emerald-500 rounded-lg flex items-center justify-center flex-shrink-0">
              <Icon name="shield-alert" size={20} class="text-white" strokeWidth={2} />
            </div>
            <div>
              <h2 class="text-2xl font-bold text-gray-900 mb-4">6. Sorumluluk Sınırlaması</h2>
              <p class="text-gray-600 leading-relaxed mb-4">Randuu platformunu "olduğu gibi" sunmaktadır:</p>
              <ul class="space-y-2 text-gray-600">
                <li class="flex items-start gap-2">
                  <Icon name="alert-circle" size={20} class="text-amber-500 mt-1 flex-shrink-0" />
                  <span>Platform kesintisiz veya hatasız çalışacağını garanti etmez</span>
                </li>
                <li class="flex items-start gap-2">
                  <Icon name="alert-circle" size={20} class="text-amber-500 mt-1 flex-shrink-0" />
                  <span>İşletmelerin hizmet kalitesinden sorumlu değiliz</span>
                </li>
                <li class="flex items-start gap-2">
                  <Icon name="alert-circle" size={20} class="text-amber-500 mt-1 flex-shrink-0" />
                  <span>Randevu iptal veya değişikliklerinden kaynaklanan zararlardan sorumlu değiliz</span>
                </li>
                <li class="flex items-start gap-2">
                  <Icon name="alert-circle" size={20} class="text-amber-500 mt-1 flex-shrink-0" />
                  <span>Kullanıcılar arası anlaşmazlıklarda taraf olmayız</span>
                </li>
              </ul>
            </div>
          </div>
        </div>

        <!-- Section 7 -->
        <div class="mb-12 bg-slate-50 rounded-2xl p-8 border border-gray-100">
          <div class="flex items-start gap-4 mb-4">
            <div class="w-10 h-10 bg-gradient-to-br from-emerald-400 to-teal-500 rounded-lg flex items-center justify-center flex-shrink-0">
              <Icon name="user-x" size={20} class="text-white" strokeWidth={2} />
            </div>
            <div>
              <h2 class="text-2xl font-bold text-gray-900 mb-4">7. Hesap Askıya Alma ve Sonlandırma</h2>
              <p class="text-gray-600 leading-relaxed mb-4">Aşağıdaki durumlarda hesabınızı askıya alabilir veya sonlandırabiliriz:</p>
              <ul class="space-y-2 text-gray-600">
                <li class="flex items-start gap-2">
                  <Icon name="circle-x" size={20} class="text-red-500 mt-1 flex-shrink-0" />
                  <span>Kullanım şartlarını ihlal etmeniz</span>
                </li>
                <li class="flex items-start gap-2">
                  <Icon name="circle-x" size={20} class="text-red-500 mt-1 flex-shrink-0" />
                  <span>Sahte veya hileli aktiviteler tespit edilmesi</span>
                </li>
                <li class="flex items-start gap-2">
                  <Icon name="circle-x" size={20} class="text-red-500 mt-1 flex-shrink-0" />
                  <span>Diğer kullanıcılardan tekrarlayan şikayetler</span>
                </li>
                <li class="flex items-start gap-2">
                  <Icon name="circle-x" size={20} class="text-red-500 mt-1 flex-shrink-0" />
                  <span>Yasal gerekliliklerin ortaya çıkması</span>
                </li>
              </ul>
            </div>
          </div>
        </div>

        <!-- Section 8 -->
        <div class="mb-12 bg-slate-50 rounded-2xl p-8 border border-gray-100">
          <div class="flex items-start gap-4 mb-4">
            <div class="w-10 h-10 bg-gradient-to-br from-teal-400 to-cyan-500 rounded-lg flex items-center justify-center flex-shrink-0">
              <Icon name="refresh-cw" size={20} class="text-white" strokeWidth={2} />
            </div>
            <div>
              <h2 class="text-2xl font-bold text-gray-900 mb-4">8. Değişiklikler</h2>
              <p class="text-gray-600 leading-relaxed mb-4">Bu kullanım şartlarını herhangi bir zamanda değiştirme hakkımızı saklı tutarız:</p>
              <ul class="space-y-2 text-gray-600">
                <li class="flex items-start gap-2">
                  <Icon name="bell" size={20} class="text-emerald-500 mt-1 flex-shrink-0" />
                  <span>Önemli değişiklikler iletişim kanalınızı kullanarak bildirilecektir</span>
                </li>
                <li class="flex items-start gap-2">
                  <Icon name="bell" size={20} class="text-emerald-500 mt-1 flex-shrink-0" />
                  <span>Değişiklikler bu sayfada yayınlanacaktır</span>
                </li>
                <li class="flex items-start gap-2">
                  <Icon name="bell" size={20} class="text-emerald-500 mt-1 flex-shrink-0" />
                  <span>Değişikliklerden sonra platformu kullanmaya devam etmek, kabul anlamına gelir</span>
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
              <p class="text-gray-600 leading-relaxed mb-4">Kullanım şartları hakkında sorularınız için bizimle iletişime geçebilirsiniz:</p>
              <a href="mailto:legal@randuu.com" class="inline-flex items-center gap-2 text-emerald-600 hover:text-emerald-700 font-semibold">
                <Icon name="mail" size={18} />
                <span>legal@randuu.com</span>
              </a>
            </div>
          </div>
        </div>
      </div>
    </div>
  </section>

  <Footer />
</div>
