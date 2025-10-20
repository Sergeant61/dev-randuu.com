<script lang="ts">
  import * as LucideIcons from 'lucide-svelte'
  import type { ComponentType } from 'svelte'
  import AppUtil from '/lib/utils/app-util/client/app-util'

  interface IProps {
    name: string
    size?: number
    class?: string
    strokeWidth?: number
  }

  let { name, size = 24, class: className = '', strokeWidth = 1.5 }: IProps = $props()

  // PascalCase'i kebab-case'e çeviren fonksiyon
  function toKebabCase(str: string): string {
    return str
      .replace(/([a-z0-9])([A-Z])/g, '$1-$2') // küçük harf/sayı + büyük harf arası
      .replace(/([a-z])([0-9])/g, '$1-$2') // küçük harf + sayı arası (Trash2 -> Trash-2)
      .replace(/([0-9])([A-Z])/g, '$1-$2') // sayı + büyük harf arası
      .toLowerCase()
  }

  // Tüm lucide-svelte iconlarını otomatik olarak map'e ekleyen fonksiyon
  function createIconMap(): Record<string, ComponentType> {
    const iconMap: Record<string, ComponentType> = {}

    Object.entries(LucideIcons).forEach(([key, value]) => {
      // Sadece component'leri ekle (type guard)
      const kebabKey = toKebabCase(key)
      iconMap[kebabKey] = value as unknown as ComponentType
    })

    return iconMap
  }

  if (!AppUtil.iconMap) {
    AppUtil.iconMap = createIconMap()
  }

  let iconComponent = $state<ComponentType | null>(null)
  $effect(() => {
    iconComponent = AppUtil.iconMap?.[name]

    if (!iconComponent) {
      console.log(`${name} icon not found`, { name, iconMap: AppUtil.iconMap })
    }
  })
</script>

{#if iconComponent}
  {@const Component = iconComponent}
  <Component {size} {strokeWidth} class={className} />
{/if}
