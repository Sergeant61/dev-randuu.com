<script lang="ts">
  // IProps
  interface IProps {
    searchValue: string | null
    onChange?: (value: string | null) => void
    placeholder?: string
    showFilterButton?: boolean
    onFilterClick?: () => void
  }

  let { searchValue = $bindable(), onChange, placeholder = 'Ara...', showFilterButton = true, onFilterClick }: IProps = $props()

  // Debounce için timer
  let debounceTimer: NodeJS.Timeout

  // Arama değeri değiştiğinde debounce ile onChange'i çağır
  $effect(() => {
    if (onChange) {
      // Önceki timer'ı temizle
      clearTimeout(debounceTimer)

      // Yeni timer başlat
      debounceTimer = setTimeout(() => {
        onChange(searchValue)
      }, 700)
    }
  })

  // Component unmount olduğunda timer'ı temizle
  $effect(() => {
    return () => {
      clearTimeout(debounceTimer)
    }
  })
</script>

<div class="flex flex-col sm:flex-row gap-4 justify-between items-start sm:items-center">
  <!-- Arama Kutusu -->
  <div class="relative flex-1 max-w-md">
    <div class="absolute inset-y-0 left-0 pl-3 flex items-center pointer-events-none">
      <svg class="h-5 w-5 text-gray-400" fill="none" viewBox="0 0 24 24" stroke="currentColor">
        <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M21 21l-6-6m2-5a7 7 0 11-14 0 7 7 0 0114 0z" />
      </svg>
    </div>
    <input type="text" bind:value={searchValue} {placeholder} class="block w-full pl-10 pr-3 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-transparent" />
  </div>

  <!-- Filtre Butonu -->
  {#if showFilterButton}
    <button onclick={onFilterClick} class="inline-flex items-center px-4 py-2 border border-gray-300 rounded-lg shadow-sm text-sm font-medium text-gray-700 bg-white hover:bg-gray-50 focus:outline-none focus:ring-2 focus:ring-blue-500">
      <svg class="h-5 w-5 mr-2" fill="none" viewBox="0 0 24 24" stroke="currentColor">
        <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M3 4a1 1 0 011-1h16a1 1 0 011 1v2.586a1 1 0 01-.293.707l-6.414 6.414a1 1 0 00-.293.707V17l-4 2v-6.586a1 1 0 00-.293-.707L3.293 7.293A1 1 0 013 6.586V4z" />
      </svg>
      Filtrele
    </button>
  {/if}
</div>
