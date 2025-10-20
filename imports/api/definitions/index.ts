export const BusinessTypes = [
  {
    value: 'barber',
    label: 'Berber',
    icon: 'scissors',
    services: [
      { value: 'hair-cut', label: 'Saç Kesimi', icon: 'scissors' },
      { value: 'beard-trim', label: 'Sakal Tıraşı', icon: 'scissors' },
      { value: 'hair-beard', label: 'Saç + Sakal', icon: 'scissors' },
      { value: 'other', label: 'Diğer', icon: 'scissors' },
    ],
  },
  {
    value: 'hair-salon',
    label: 'Saç Salonu',
    icon: 'sparkles',
    services: [
      { value: 'hair-cut', label: 'Saç Kesimi', icon: 'scissors' },
      { value: 'hair-color', label: 'Saç Boyama', icon: 'palette' },
      { value: 'hair-treatment', label: 'Saç Bakımı', icon: 'sparkles' },
      { value: 'hair-styling', label: 'Saç Şekillendirme', icon: 'wand-sparkles' },
      { value: 'hair-extension', label: 'Saç Kaynak', icon: 'star' },
      { value: 'other', label: 'Diğer', icon: 'scissors' },
    ],
  },
  {
    value: 'beauty-salon',
    label: 'Güzellik Salonu',
    icon: 'sparkles',
    services: [
      { value: 'makeup', label: 'Makyaj', icon: 'palette' },
      { value: 'facial-care', label: 'Cilt Bakımı', icon: 'smile' },
      { value: 'eyebrow-eyelash', label: 'Kaş & Kirpik', icon: 'eye' },
      { value: 'skin-care', label: 'Cilt Bakımı', icon: 'droplet' },
      { value: 'waxing', label: 'Ağda', icon: 'hand' },
      { value: 'other', label: 'Diğer', icon: 'scissors' },
    ],
  },
  {
    value: 'massage',
    label: 'Masaj Salonu',
    icon: 'heart-pulse',
    services: [
      { value: 'swedish-massage', label: 'İsveç Masajı', icon: 'hand' },
      { value: 'deep-tissue', label: 'Derin Doku Masajı', icon: 'hand' },
      { value: 'sports-massage', label: 'Spor Masajı', icon: 'dumbbell' },
      { value: 'aromatherapy', label: 'Aromaterapi', icon: 'droplet' },
      { value: 'hot-stone', label: 'Sıcak Taş Masajı', icon: 'flame' },
      { value: 'other', label: 'Diğer', icon: 'scissors' },
    ],
  },
  {
    value: 'nail-art',
    label: 'Tırnak Sanatı Salonu',
    icon: 'hand',
    services: [
      { value: 'manicure', label: 'Manikür', icon: 'hand' },
      { value: 'pedicure', label: 'Pedikür', icon: 'footprints' },
      { value: 'gel-nails', label: 'Jel Tırnak', icon: 'hand' },
      { value: 'nail-art', label: 'Tırnak Süsleme', icon: 'palette' },
      { value: 'nail-extension', label: 'Protez Tırnak', icon: 'hand' },
      { value: 'other', label: 'Diğer', icon: 'scissors' },
    ],
  },
  {
    value: 'spa',
    label: 'Spa & Wellness',
    icon: 'droplet',
    services: [
      { value: 'turkish-bath', label: 'Türk Hamamı', icon: 'droplet' },
      { value: 'sauna', label: 'Sauna', icon: 'flame' },
      { value: 'spa-package', label: 'Spa Paketi', icon: 'gift' },
      { value: 'body-scrub', label: 'Kese', icon: 'hand' },
      { value: 'mud-bath', label: 'Çamur Banyosu', icon: 'droplet' },
      { value: 'other', label: 'Diğer', icon: 'scissors' },
    ],
  },
  {
    value: 'fitness',
    label: 'Fitness & Spor',
    icon: 'dumbbell',
    services: [
      { value: 'personal-training', label: 'Kişisel Antrenörlük', icon: 'user' },
      { value: 'group-class', label: 'Grup Dersi', icon: 'users' },
      { value: 'pilates', label: 'Pilates', icon: 'dumbbell' },
      { value: 'yoga', label: 'Yoga', icon: 'circle' },
      { value: 'crossfit', label: 'Crossfit', icon: 'dumbbell' },
      { value: 'other', label: 'Diğer', icon: 'scissors' },
    ],
  },
  {
    value: 'tattoo-piercing',
    label: 'Dövme & Piercing',
    icon: 'pen-tool',
    services: [
      { value: 'tattoo', label: 'Dövme', icon: 'pen-tool' },
      { value: 'tattoo-removal', label: 'Dövme Silme', icon: 'eraser' },
      { value: 'piercing', label: 'Piercing', icon: 'circle' },
      { value: 'tattoo-touch-up', label: 'Dövme Rötuş', icon: 'edit' },
      { value: 'other', label: 'Diğer', icon: 'scissors' },
    ],
  },
  {
    value: 'dental',
    label: 'Diş Kliniği',
    icon: 'heart-pulse',
    services: [
      { value: 'dental-checkup', label: 'Diş Kontrolü', icon: 'search' },
      { value: 'teeth-cleaning', label: 'Diş Temizliği', icon: 'sparkles' },
      { value: 'teeth-whitening', label: 'Diş Beyazlatma', icon: 'sun' },
      { value: 'filling', label: 'Dolgu', icon: 'circle' },
      { value: 'root-canal', label: 'Kanal Tedavisi', icon: 'activity' },
      { value: 'implant', label: 'İmplant', icon: 'package' },
      { value: 'other', label: 'Diğer', icon: 'scissors' },
    ],
  },
  {
    value: 'veterinary',
    label: 'Veteriner',
    icon: 'heart',
    services: [
      { value: 'vet-checkup', label: 'Genel Kontrol', icon: 'search' },
      { value: 'vaccination', label: 'Aşılama', icon: 'shield' },
      { value: 'grooming-pet', label: 'Evcil Hayvan Bakımı', icon: 'scissors' },
      { value: 'surgery-pet', label: 'Cerrahi', icon: 'activity' },
      { value: 'dental-pet', label: 'Diş Bakımı', icon: 'sparkles' },
      { value: 'other', label: 'Diğer', icon: 'scissors' },
    ],
  },
  {
    value: 'physiotherapy',
    label: 'Fizyoterapi',
    icon: 'activity',
    services: [
      { value: 'physical-therapy', label: 'Fizik Tedavi', icon: 'activity' },
      { value: 'manual-therapy', label: 'Manuel Terapi', icon: 'hand' },
      { value: 'sports-rehabilitation', label: 'Spor Rehabilitasyonu', icon: 'dumbbell' },
      { value: 'electrotherapy', label: 'Elektroterapi', icon: 'zap' },
      { value: 'other', label: 'Diğer', icon: 'scissors' },
    ],
  },
  {
    value: 'psychology',
    label: 'Psikoloji & Danışmanlık',
    icon: 'brain',
    services: [
      { value: 'individual-therapy', label: 'Bireysel Terapi', icon: 'user' },
      { value: 'couple-therapy', label: 'Çift Terapisi', icon: 'users' },
      { value: 'family-therapy', label: 'Aile Terapisi', icon: 'home' },
      { value: 'career-counseling', label: 'Kariyer Danışmanlığı', icon: 'briefcase' },
      { value: 'other', label: 'Diğer', icon: 'scissors' },
    ],
  },
  {
    value: 'aesthetic',
    label: 'Estetik Klinik',
    icon: 'sparkles',
    services: [
      { value: 'botox', label: 'Botoks', icon: 'droplet' },
      { value: 'filler', label: 'Dolgu', icon: 'circle' },
      { value: 'laser-hair-removal', label: 'Lazer Epilasyon', icon: 'zap' },
      { value: 'skin-rejuvenation', label: 'Cilt Gençleştirme', icon: 'sun' },
      { value: 'lip-filler', label: 'Dudak Dolgusu', icon: 'smile' },
      { value: 'other', label: 'Diğer', icon: 'scissors' },
    ],
  },
  {
    value: 'photography',
    label: 'Fotoğrafçılık',
    icon: 'camera',
    services: [
      { value: 'portrait-photo', label: 'Portre Çekimi', icon: 'user' },
      { value: 'wedding-photo', label: 'Düğün Fotoğrafçılığı', icon: 'heart' },
      { value: 'product-photo', label: 'Ürün Fotoğrafçılığı', icon: 'package' },
      { value: 'event-photo', label: 'Etkinlik Fotoğrafçılığı', icon: 'calendar' },
      { value: 'other', label: 'Diğer', icon: 'scissors' },
    ],
  },
  {
    value: 'car-service',
    label: 'Otomotiv Servisi',
    icon: 'car',
    services: [
      { value: 'oil-change', label: 'Yağ Değişimi', icon: 'droplet' },
      { value: 'tire-change', label: 'Lastik Değişimi', icon: 'circle' },
      { value: 'car-inspection', label: 'Araç Muayenesi', icon: 'search' },
      { value: 'brake-service', label: 'Fren Bakımı', icon: 'alert-circle' },
      { value: 'car-wash', label: 'Araç Yıkama', icon: 'droplet' },
      { value: 'other', label: 'Diğer', icon: 'scissors' },
    ],
  },
  {
    value: 'other',
    label: 'Diğer',
    icon: 'star',
    services: [
      { value: 'other-service', label: 'Diğer Hizmet', icon: 'star' },
      { value: 'other', label: 'Diğer', icon: 'scissors' },
    ],
  },
] as const

// Helper functions for service operations
export function getServiceInfo(serviceValue: string) {
  for (const businessType of BusinessTypes) {
    const service = businessType.services.find((s) => s.value === serviceValue)
    if (service) {
      return service
    }
  }
  return { value: serviceValue, label: 'Bilinmeyen', icon: 'star' }
}

export function getServiceLabel(serviceValue: string) {
  return getServiceInfo(serviceValue).label
}

export function getServiceIcon(serviceValue: string) {
  return getServiceInfo(serviceValue).icon
}

export function getServicesForBusinessType(businessTypeValue: string) {
  const businessType = BusinessTypes.find((bt) => bt.value === businessTypeValue)
  return businessType?.services || []
}
