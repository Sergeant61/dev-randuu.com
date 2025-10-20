<script>
  import Icon from './Icon.svelte'

  export let category = ''
  export let size = 'md'

  // Icon mapping based on category
  const iconMap = {
    'Güzellik & Kuaför': 'scissors',
    Market: 'shopping-cart',
    Kafeterya: 'coffee',
    Sağlık: 'heart-pulse',
    default: 'map-pin',
  }

  // Size variants
  const sizeClasses = {
    sm: 'w-6 h-6',
    md: 'w-8 h-8',
    lg: 'w-10 h-10',
  }

  $: iconName = iconMap[category] || iconMap.default
  $: sizeClass = sizeClasses[size] || sizeClasses.md
</script>

<div class="{sizeClass} bg-emerald-100/80 border-2 border-emerald-600/70 rounded-full flex items-center justify-center shadow-lg backdrop-blur-sm">
  <Icon name={iconName} size={size === 'sm' ? 14 : size === 'md' ? 18 : 22} class="text-emerald-700" />
</div>

<style>
  /* Additional styling if needed */
</style>
