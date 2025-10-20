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
          <Icon name="shield-check" size={40} class="text-white" strokeWidth={2} />
        </div>
        <h1 class="text-4xl sm:text-5xl md:text-6xl font-bold text-white mb-6">Gizlilik Politikası</h1>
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
          <p class="text-gray-600 leading-relaxed text-lg">Randuu olarak gizliliğinize önem veriyoruz. Bu gizlilik politikası, kişisel verilerinizin nasıl toplandığını, kullanıldığını ve korunduğunu açıklamaktadır.</p>
        </div>

        <!-- Section 1 -->
        <div class="mb-12 bg-slate-50 rounded-2xl p-8 border border-gray-100">
          <div class="flex items-start gap-4 mb-4">
            <div class="w-10 h-10 bg-gradient-to-br from-emerald-400 to-teal-500 rounded-lg flex items-center justify-center flex-shrink-0">
              <Icon name="user" size={20} class="text-white" strokeWidth={2} />
            </div>
            <div>
              <h2 class="text-2xl font-bold text-gray-900 mb-4">1. Toplanan Bilgiler</h2>
              <p class="text-gray-600 leading-relaxed mb-4">Platformumuzu kullanırken aşağıdaki bilgileri toplayabiliriz:</p>
              <ul class="space-y-2 text-gray-600">
                <li class="flex items-start gap-2">
                  <Icon name="chevron-right" size={20} class="text-emerald-500 mt-1 flex-shrink-0" />
                  <span><strong>Kişisel Bilgiler:</strong> Ad, soyad, e-posta adresi, telefon numarası</span>
                </li>
                <li class="flex items-start gap-2">
                  <Icon name="chevron-right" size={20} class="text-emerald-500 mt-1 flex-shrink-0" />
                  <span><strong>Konum Bilgileri:</strong> Yakınınızdaki işletmeleri gösterebilmek için konum verileriniz</span>
                </li>
                <li class="flex items-start gap-2">
                  <Icon name="chevron-right" size={20} class="text-emerald-500 mt-1 flex-shrink-0" />
                  <span><strong>Randevu Bilgileri:</strong> Oluşturduğunuz randevular ve tercihleriniz</span>
                </li>
                <li class="flex items-start gap-2">
                  <Icon name="chevron-right" size={20} class="text-emerald-500 mt-1 flex-shrink-0" />
                  <span><strong>Kullanım Verileri:</strong> Platform üzerindeki aktiviteleriniz ve etkileşimleriniz</span>
                </li>
              </ul>
            </div>
          </div>
        </div>

        <!-- Section 2 -->
        <div class="mb-12 bg-slate-50 rounded-2xl p-8 border border-gray-100">
          <div class="flex items-start gap-4 mb-4">
            <div class="w-10 h-10 bg-gradient-to-br from-teal-400 to-cyan-500 rounded-lg flex items-center justify-center flex-shrink-0">
              <Icon name="settings" size={20} class="text-white" strokeWidth={2} />
            </div>
            <div>
              <h2 class="text-2xl font-bold text-gray-900 mb-4">2. Bilgilerin Kullanımı</h2>
              <p class="text-gray-600 leading-relaxed mb-4">Topladığımız bilgileri şu amaçlarla kullanırız:</p>
              <ul class="space-y-2 text-gray-600">
                <li class="flex items-start gap-2">
                  <Icon name="check-circle" size={20} class="text-emerald-500 mt-1 flex-shrink-0" />
                  <span>Randevu oluşturma ve yönetme hizmetlerini sunmak</span>
                </li>
                <li class="flex items-start gap-2">
                  <Icon name="check-circle" size={20} class="text-emerald-500 mt-1 flex-shrink-0" />
                  <span>Size yakın işletmeleri göstermek ve önerilerde bulunmak</span>
                </li>
                <li class="flex items-start gap-2">
                  <Icon name="check-circle" size={20} class="text-emerald-500 mt-1 flex-shrink-0" />
                  <span>Randevu hatırlatmaları ve bildirimler göndermek</span>
                </li>
                <li class="flex items-start gap-2">
                  <Icon name="check-circle" size={20} class="text-emerald-500 mt-1 flex-shrink-0" />
                  <span>Platform güvenliğini sağlamak ve dolandırıcılığı önlemek</span>
                </li>
                <li class="flex items-start gap-2">
                  <Icon name="check-circle" size={20} class="text-emerald-500 mt-1 flex-shrink-0" />
                  <span>Hizmetlerimizi geliştirmek ve kullanıcı deneyimini iyileştirmek</span>
                </li>
              </ul>
            </div>
          </div>
        </div>

        <!-- Section 3 -->
        <div class="mb-12 bg-slate-50 rounded-2xl p-8 border border-gray-100">
          <div class="flex items-start gap-4 mb-4">
            <div class="w-10 h-10 bg-gradient-to-br from-cyan-400 to-emerald-500 rounded-lg flex items-center justify-center flex-shrink-0">
              <Icon name="share-2" size={20} class="text-white" strokeWidth={2} />
            </div>
            <div>
              <h2 class="text-2xl font-bold text-gray-900 mb-4">3. Bilgi Paylaşımı</h2>
              <p class="text-gray-600 leading-relaxed mb-4">Kişisel bilgilerinizi aşağıdaki durumlarda paylaşabiliriz:</p>
              <ul class="space-y-2 text-gray-600">
                <li class="flex items-start gap-2">
                  <Icon name="arrow-right" size={20} class="text-emerald-500 mt-1 flex-shrink-0" />
                  <span><strong>İşletmelerle:</strong> Randevu oluşturduğunuzda, gerekli bilgileriniz ilgili işletme ile paylaşılır</span>
                </li>
                <li class="flex items-start gap-2">
                  <Icon name="arrow-right" size={20} class="text-emerald-500 mt-1 flex-shrink-0" />
                  <span><strong>Yasal Gereklilikler:</strong> Yasaların gerektirdiği durumlarda yetkili makamlarla</span>
                </li>
                <li class="flex items-start gap-2">
                  <Icon name="arrow-right" size={20} class="text-emerald-500 mt-1 flex-shrink-0" />
                  <span><strong>Hizmet Sağlayıcılar:</strong> Platform altyapısını sağlayan güvenilir üçüncü taraf hizmet sağlayıcılarla</span>
                </li>
              </ul>
              <p class="text-gray-600 leading-relaxed mt-4">
                <strong>Not:</strong> Bilgilerinizi hiçbir zaman üçüncü taraflara satmıyoruz.
              </p>
            </div>
          </div>
        </div>

        <!-- Section 4 -->
        <div class="mb-12 bg-slate-50 rounded-2xl p-8 border border-gray-100">
          <div class="flex items-start gap-4 mb-4">
            <div class="w-10 h-10 bg-gradient-to-br from-emerald-400 to-teal-500 rounded-lg flex items-center justify-center flex-shrink-0">
              <Icon name="shield" size={20} class="text-white" strokeWidth={2} />
            </div>
            <div>
              <h2 class="text-2xl font-bold text-gray-900 mb-4">4. Veri Güvenliği</h2>
              <p class="text-gray-600 leading-relaxed mb-4">Verilerinizin güvenliğini sağlamak için endüstri standartlarında güvenlik önlemleri kullanıyoruz:</p>
              <ul class="space-y-2 text-gray-600">
                <li class="flex items-start gap-2">
                  <Icon name="lock" size={20} class="text-emerald-500 mt-1 flex-shrink-0" />
                  <span>SSL/TLS şifreleme ile veri iletimi</span>
                </li>
                <li class="flex items-start gap-2">
                  <Icon name="lock" size={20} class="text-emerald-500 mt-1 flex-shrink-0" />
                  <span>Güvenli veri merkezlerinde bilgi saklama</span>
                </li>
                <li class="flex items-start gap-2">
                  <Icon name="lock" size={20} class="text-emerald-500 mt-1 flex-shrink-0" />
                  <span>Düzenli güvenlik denetimleri ve güncellemeleri</span>
                </li>
                <li class="flex items-start gap-2">
                  <Icon name="lock" size={20} class="text-emerald-500 mt-1 flex-shrink-0" />
                  <span>Sınırlı personel erişimi ve erişim kayıtları</span>
                </li>
              </ul>
            </div>
          </div>
        </div>

        <!-- Section 5 -->
        <div class="mb-12 bg-slate-50 rounded-2xl p-8 border border-gray-100">
          <div class="flex items-start gap-4 mb-4">
            <div class="w-10 h-10 bg-gradient-to-br from-teal-400 to-cyan-500 rounded-lg flex items-center justify-center flex-shrink-0">
              <Icon name="user-check" size={20} class="text-white" strokeWidth={2} />
            </div>
            <div>
              <h2 class="text-2xl font-bold text-gray-900 mb-4">5. Haklarınız</h2>
              <p class="text-gray-600 leading-relaxed mb-4">KVKK kapsamında aşağıdaki haklara sahipsiniz:</p>
              <ul class="space-y-2 text-gray-600">
                <li class="flex items-start gap-2">
                  <Icon name="circle-check" size={20} class="text-emerald-500 mt-1 flex-shrink-0" />
                  <span>Kişisel verilerinizin işlenip işlenmediğini öğrenme</span>
                </li>
                <li class="flex items-start gap-2">
                  <Icon name="circle-check" size={20} class="text-emerald-500 mt-1 flex-shrink-0" />
                  <span>İşlenmişse bilgi talep etme</span>
                </li>
                <li class="flex items-start gap-2">
                  <Icon name="circle-check" size={20} class="text-emerald-500 mt-1 flex-shrink-0" />
                  <span>İşlenme amacını ve amacına uygun kullanılıp kullanılmadığını öğrenme</span>
                </li>
                <li class="flex items-start gap-2">
                  <Icon name="circle-check" size={20} class="text-emerald-500 mt-1 flex-shrink-0" />
                  <span>Yanlış veya eksik bilgilerin düzeltilmesini talep etme</span>
                </li>
                <li class="flex items-start gap-2">
                  <Icon name="circle-check" size={20} class="text-emerald-500 mt-1 flex-shrink-0" />
                  <span>Kişisel verilerinizin silinmesini veya yok edilmesini talep etme</span>
                </li>
              </ul>
            </div>
          </div>
        </div>

        <!-- Section 6 -->
        <div class="mb-12 bg-slate-50 rounded-2xl p-8 border border-gray-100">
          <div class="flex items-start gap-4 mb-4">
            <div class="w-10 h-10 bg-gradient-to-br from-cyan-400 to-emerald-500 rounded-lg flex items-center justify-center flex-shrink-0">
              <Icon name="cookie" size={20} class="text-white" strokeWidth={2} />
            </div>
            <div>
              <h2 class="text-2xl font-bold text-gray-900 mb-4">6. Çerezler</h2>
              <p class="text-gray-600 leading-relaxed mb-4">
                Platformumuz, kullanıcı deneyimini iyileştirmek ve analiz yapmak amacıyla çerezler kullanmaktadır. Çerez kullanımı hakkında detaylı bilgi için <a href="/cookies" class="text-emerald-500 hover:text-emerald-600 underline font-semibold">Çerez Politikası</a> sayfamızı ziyaret edebilirsiniz.
              </p>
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
              <p class="text-gray-600 leading-relaxed mb-4">Gizlilik politikamız hakkında sorularınız için bizimle iletişime geçebilirsiniz:</p>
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
