<script lang="ts">
  import { onMount } from 'svelte'
  import Pagination from '../../common/components/Pagination.svelte'
  import Search from '../../common/components/Search.svelte'

  // State yönetimi
  let filtering = $state<{ keyword: string | null }>({ keyword: null })
  let pagination = $state({
    currentPage: 1,
    pageItems: 10,
    totalCount: 0,
    totalPages: 0,
  })

  let users = $state<IInsertUser[]>([])

  const getUsers = async () => {
    const obj = {
      options: {
        pagination,
        filtering,
      },
    }

    try {
      // // TODO: Handle loading
      // const result = await Methods.admin.users.list(obj)
      // pagination = result.options.pagination
      // users = result.datas
    } catch (error) {
      console.log(error)
      // TODO: Handle error
    } finally {
      // TODO: Handle loading
    }
  }

  onMount(async () => {
    console.log('Users mounted')

    await getUsers()
  })

  function handleSearchChange(value: string | null) {
    if (value === filtering.keyword) {
      return
    }

    filtering.keyword = value
    pagination.currentPage = 1
    getUsers()
  }

  // Sayfa değiştir
  function changePage(page: number) {
    pagination.currentPage = page
    getUsers()
  }

  // Kullanıcı düzenle
  function editUser(userId: string) {
    console.log('Editing user:', userId)
  }

  // Kullanıcı sil
  function deleteUser(userId: string) {
    console.log('Deleting user:', userId)
  }

  // Status badge rengi
  function getStatusColor(status: string) {
    switch (status) {
      case 'active':
        return 'bg-green-100 text-green-800'
      case 'inactive':
        return 'bg-red-100 text-red-800'
      case 'pending':
        return 'bg-yellow-100 text-yellow-800'
      default:
        return 'bg-gray-100 text-gray-800'
    }
  }
</script>

<div class="p-6 bg-white">
  <!-- Başlık -->
  <div class="mb-6">
    <h1 class="text-2xl font-bold text-gray-900">Kullanıcılar</h1>
    <p class="text-gray-600">Sistem kullanıcılarını yönetin</p>
  </div>

  <!-- Arama ve Filtre Bölümü -->
  <div class="mb-6">
    <Search bind:searchValue={filtering.keyword} onChange={handleSearchChange} placeholder="Kullanıcı ara..." />
  </div>

  <!-- Data Table -->
  <div class="bg-white shadow-sm rounded-lg border border-gray-200">
    <div class="overflow-x-auto">
      <table class="min-w-full divide-y divide-gray-200">
        <thead class="bg-gray-50">
          <tr>
            <th class="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider"> Kullanıcı </th>
            <th class="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider"> E-posta </th>
            <th class="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider"> Rol </th>
            <th class="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider"> Durum </th>
            <th class="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider"> Kayıt Tarihi </th>
            <th class="px-6 py-3 text-right text-xs font-medium text-gray-500 uppercase tracking-wider"> İşlemler </th>
          </tr>
        </thead>
        <tbody class="bg-white divide-y divide-gray-200">
          {#each users as user (user._id)}
            <tr class="hover:bg-gray-50">
              <td class="px-6 py-4 whitespace-nowrap">
                <div class="flex items-center">
                  <div class="h-10 w-10 flex-shrink-0">
                    <div class="h-10 w-10 rounded-full bg-gray-300 flex items-center justify-center">
                      <span class="text-sm font-medium text-gray-700">
                        {user.profile.firstName.charAt(0)}
                      </span>
                    </div>
                  </div>
                  <div class="ml-4">
                    <div class="text-sm font-medium text-gray-900">{user.profile.firstName} {user.profile.lastName}</div>
                  </div>
                </div>
              </td>
              <td class="px-6 py-4 whitespace-nowrap">
                <div class="text-sm text-gray-900">{user.emails[0].address}</div>
              </td>
              <td class="px-6 py-4 whitespace-nowrap">
                <span class="text-sm text-gray-900">-</span>
              </td>
              <td class="px-6 py-4 whitespace-nowrap">
                <span class="inline-flex px-2 py-1 text-xs font-semibold rounded-full {getStatusColor(user.profile.status)}">
                  {user.profile.status === 'active' ? 'Aktif' : user.profile.status === 'inactive' ? 'Pasif' : 'Beklemede'}
                </span>
              </td>
              <td class="px-6 py-4 whitespace-nowrap text-sm text-gray-900">
                {user.createdAt}
              </td>
              <td class="px-6 py-4 whitespace-nowrap text-right text-sm font-medium">
                <div class="flex justify-end space-x-2">
                  <button onclick={() => editUser(user._id!)} class="text-blue-600 hover:text-blue-900"> Düzenle </button>
                  <button onclick={() => deleteUser(user._id!)} class="text-red-600 hover:text-red-900"> Sil </button>
                </div>
              </td>
            </tr>
          {/each}
        </tbody>
      </table>
    </div>

    <!-- Eğer veri yoksa -->
    {#if pagination.totalCount === 0}
      <div class="text-center py-8">
        <svg class="mx-auto h-12 w-12 text-gray-400" fill="none" viewBox="0 0 24 24" stroke="currentColor">
          <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M20 13V6a2 2 0 00-2-2H6a2 2 0 00-2 2v7m16 0v5a2 2 0 01-2 2H6a2 2 0 01-2-2v-5m16 0h-2M4 13h2m13-8l-4 4m0 0l-4-4m4 4V3" />
        </svg>
        <h3 class="mt-2 text-sm font-medium text-gray-900">Kullanıcı bulunamadı</h3>
        <p class="mt-1 text-sm text-gray-500">Arama kriterlerinizi değiştirmeyi deneyin.</p>
      </div>
    {/if}

    <Pagination {pagination} onPageChange={changePage} />
  </div>
</div>
