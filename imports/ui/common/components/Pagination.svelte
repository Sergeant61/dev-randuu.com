<script lang="ts">
  import Icon from '/imports/ui/common/atoms/Icon.svelte'

  interface IProps {
    mainRef: HTMLElement
    pagination: IPagination
    onPageChange: (page: number) => void
  }

  let { mainRef = $bindable<HTMLElement>(), pagination = $bindable<IPagination>(), onPageChange = () => {} }: IProps = $props()

  // Türetilmiş değerler (her zaman pagination içinden oku)
  let visiblePages = $derived(() => {
    const current = pagination.currentPage ?? 1
    const total = pagination.totalPages ?? 0
    const pages: number[] = []

    // Maksimum 4 sayfa göster
    let start = Math.max(1, current - 2)
    let end = Math.min(total, start + 3)

    if (end - start < 3) start = Math.max(1, end - 3)

    for (let i = start; i <= end; i++) pages.push(i)
    return pages
  })

  let canGoPrevious = $derived(() => (pagination.currentPage ?? 1) > 1)
  let canGoNext = $derived(() => (pagination.currentPage ?? 1) < (pagination.totalPages ?? 0))

  // Event handlers
  function commitPage(page: number) {
    // iki yönlü binding: önce yereli güncelle
    pagination = { ...pagination, currentPage: page }
    // ardından ebeveyne haber ver
    onPageChange(page)
  }

  function handlePageChange(page: number) {
    const total = pagination.totalPages ?? 0
    const current = pagination.currentPage ?? 1
    if (page >= 1 && page <= total && page !== current) {
      commitPage(page)
      mainRef.scrollTo({ top: 0, behavior: 'smooth' })
    }
  }

  function goToFirst() {
    handlePageChange(1)
  }

  function goToPrevious() {
    handlePageChange((pagination.currentPage ?? 1) - 1)
  }

  function goToNext() {
    handlePageChange((pagination.currentPage ?? 1) + 1)
  }

  function goToLast() {
    handlePageChange(pagination.totalPages ?? 1)
  }
</script>

{#if (pagination.totalPages ?? 0) > 1}
  <div class="w-full px-2">
    <!-- Mobile-first pagination controls -->
    <div class="flex items-center justify-between sm:justify-center sm:space-x-1">
      <!-- Sol taraf - Önceki sayfa (mobilde sadece bu) -->
      <div class="flex items-center space-x-1">
        <button
          onclick={goToPrevious}
          disabled={!canGoPrevious}
          aria-label="Önceki sayfa"
          class="flex items-center px-2 py-1.5 sm:px-3 sm:py-2 text-xs sm:text-sm font-medium text-gray-500 bg-white border border-gray-300 rounded-lg hover:bg-gray-100 disabled:opacity-50 disabled:cursor-not-allowed touch-manipulation"
        >
          <Icon name="chevron-left" size={16} class="sm:w-5 sm:h-5" />
          <span class="ml-1 sm:hidden">Önceki</span>
        </button>

        <!-- Desktop için ilk sayfa butonu -->
        <button onclick={goToFirst} disabled={!canGoPrevious} aria-label="İlk sayfa" class="hidden sm:flex px-3 py-2 text-sm font-medium text-gray-500 bg-white border border-gray-300 rounded-lg hover:bg-gray-100 disabled:opacity-50 disabled:cursor-not-allowed">
          <Icon name="chevrons-left" size={20} />
        </button>
      </div>

      <!-- Orta - Sayfa numaraları -->
      <div class="flex items-center">
        <!-- Mobilde sadece mevcut sayfa bilgisi -->
        <div class="sm:hidden px-3 py-1.5 text-xs font-medium text-gray-700 bg-blue-50 border border-blue-200 rounded-lg">
          {pagination.currentPage} / {pagination.totalPages}
        </div>

        <!-- Desktop için sayfa numaraları -->
        <div class="hidden sm:flex items-center space-x-1">
          {#each visiblePages() as page (page)}
            <button
              onclick={() => handlePageChange(page)}
              class={`px-3 py-2 text-sm font-medium rounded-lg touch-manipulation ${page === pagination.currentPage ? 'text-blue-600 border border-blue-300 bg-blue-50 hover:bg-blue-100' : 'text-gray-500 bg-white border border-gray-300 hover:bg-gray-100'}`}
            >
              {page}
            </button>
          {/each}
        </div>
      </div>

      <!-- Sağ taraf - Sonraki sayfa -->
      <div class="flex items-center space-x-1">
        <button
          onclick={goToNext}
          disabled={!canGoNext}
          aria-label="Sonraki sayfa"
          class="flex items-center px-2 py-1.5 sm:px-3 sm:py-2 text-xs sm:text-sm font-medium text-gray-500 bg-white border border-gray-300 rounded-lg hover:bg-gray-100 disabled:opacity-50 disabled:cursor-not-allowed touch-manipulation"
        >
          <span class="mr-1 sm:hidden">Sonraki</span>
          <Icon name="chevron-right" size={16} class="sm:w-5 sm:h-5" />
        </button>

        <!-- Desktop için son sayfa butonu -->
        <button onclick={goToLast} disabled={!canGoNext} aria-label="Son sayfa" class="hidden sm:flex px-3 py-2 text-sm font-medium text-gray-500 bg-white border border-gray-300 rounded-lg hover:bg-gray-100 disabled:opacity-50 disabled:cursor-not-allowed">
          <Icon name="chevrons-right" size={20} />
        </button>
      </div>
    </div>
  </div>
{/if}
