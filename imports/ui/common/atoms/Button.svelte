<script lang="ts">
  import { Button as FlowbiteButton } from 'flowbite-svelte'
  import type { Snippet } from 'svelte'

  interface IProps {
    variant?: 'primary' | 'secondary' | 'outline' | 'ghost' | 'danger' | 'warning'
    size?: 'sm' | 'md' | 'lg'
    disabled?: boolean
    class?: string
    onclick?: () => void
    children: Snippet
    type?: 'button' | 'submit' | 'reset'
    form?: string
  }

  let { variant = 'primary', size = 'md', disabled = false, class: className = '', onclick, children, type = 'button', form }: IProps = $props()

  // Flowbite-svelte color mapping and custom classes
  const getFlowbiteColor = (variant: IProps['variant']) => {
    switch (variant) {
      case 'primary':
        return 'green'
      case 'secondary':
        return 'light'
      case 'outline':
        return 'alternative'
      case 'ghost':
        return 'light'
      case 'danger':
        return 'red'
      case 'warning':
        return 'yellow'
      default:
        return 'green'
    }
  }

  const getCustomClasses = (variant: IProps['variant'], className: string) => {
    const baseClasses = 'rounded-xl gap-2'
    switch (variant) {
      case 'primary':
        return `${baseClasses} !bg-emerald-600 hover:!bg-emerald-500 focus:!ring-emerald-300 ${className}`
      case 'secondary':
        return `${baseClasses} !bg-emerald-50 hover:!bg-emerald-100 !text-emerald-700 !border-emerald-200 focus:!ring-emerald-300 ${className}`
      case 'ghost':
        return `${baseClasses} !bg-transparent hover:!bg-neutral-100 !text-neutral-600 hover:!text-neutral-900 ${className}`
      case 'danger':
        return `${baseClasses} !bg-red-600 hover:!bg-red-500 focus:!ring-red-300 ${className}`
      case 'warning':
        return `${baseClasses} !bg-yellow-600 hover:!bg-yellow-500 focus:!ring-yellow-300 ${className}`
      default:
        return `${baseClasses} ${className}`
    }
  }
</script>

<FlowbiteButton color={getFlowbiteColor(variant)} {size} {disabled} {type} {form} class={getCustomClasses(variant, className)} {onclick}>
  {@render children()}
</FlowbiteButton>
