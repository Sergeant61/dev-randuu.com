<script lang="ts">
  import Icon from './Icon.svelte'

  interface IProps {
    value?: string
    placeholder?: string
    class?: string
    onSearch?: (query: string) => void
  }

  let { value = $bindable(''), placeholder = 'Ara...', class: className = '', onSearch }: IProps = $props()

  function handleSearch() {
    if (onSearch) {
      onSearch(value)
    }
  }

  function handleInputKeydown(event: KeyboardEvent) {
    if (event.key === 'Enter') {
      handleSearch()
    }
  }

  // Custom classes for emerald theme and rounded corners
  const customClasses = `rounded-xl focus:!ring-emerald-300 focus:!border-emerald-300 pl-10 pr-16 ${className}`
</script>

<div class="relative">
  <div class="absolute left-3 top-1/2 transform -translate-y-1/2 w-5 h-5 text-neutral-500 pointer-events-none">
    <Icon name="search" size={20} class="text-neutral-500" />
  </div>
  <input
    type="search"
    bind:value
    {placeholder}
    class="{customClasses} block w-full p-2.5 text-sm text-gray-900 border border-gray-300 bg-gray-50 focus:ring-blue-500 focus:border-blue-500 dark:bg-gray-700 dark:border-gray-600 dark:placeholder-gray-400 dark:text-white dark:focus:ring-blue-500 dark:focus:border-blue-500"
    onkeydown={handleInputKeydown}
  />
  <button class="absolute right-3 top-1/2 transform -translate-y-1/2 text-xs text-neutral-500 hover:text-neutral-800 transition-colors" onclick={handleSearch}> Ara </button>
</div>
