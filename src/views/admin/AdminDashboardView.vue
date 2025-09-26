<script setup lang="ts">
import UserDetailModal from '@/components/admin/UserDetailModal.vue'
import UserEditModal from '@/components/admin/UserEditModal.vue'
import UserDeleteModal from '@/components/admin/UserDeleteModal.vue'
import type { User } from '@/types/user'
import {
  DeleteOutlined,
  EditOutlined,
  EyeOutlined,
  LogoutOutlined,
  UserOutlined
} from '@ant-design/icons-vue'
import { computed, onMounted } from 'vue'
import { useAuthStore, useUserStore, useAppStore } from '@/stores'
import dayjs from 'dayjs'

const authStore = useAuthStore()
const userStore = useUserStore()
const appStore = useAppStore()

onMounted(() => {
  userStore.initialize()
  appStore.setPageTitle('User Aktif')
})


const getStatusText = (status: string) => {
  switch (status) {
    case 'registered':
      return 'Registered'
    case 'active':
      return 'Active'
    case 'inactive':
      return 'Inactive'
    default:
      return 'Unknown'
  }
}

const handleView = (record: User) => {
  userStore.openDetailModal(record)
}

const handleEdit = (record: User) => {
  userStore.openEditModal(record)
}

const handleDelete = (record: User) => {
  userStore.openDeleteModal(record)
}

const handleSaveUser = async (userData: any) => {
  if (userStore.selectedUser?._id) {
    const result = await userStore.updateUser(userStore.selectedUser._id, userData)
    if (result.success) {
      userStore.closeEditModal()
    }
  }
}

const handleDeleteUser = async (userId: string) => {
  console.log(userId)
  const result = await userStore.deleteUser(userId)
  if (result.success) {
    userStore.closeDeleteModal()
  }
}

const handleLogout = () => {
  authStore.logout()
}

const totalPages = computed(() =>
  Math.ceil(userStore.pagination.total / userStore.pagination.pageSize)
)

const visiblePages = computed(() => {
  const current = userStore.pagination.current
  const total = totalPages.value
  const pages = []

  if (total <= 5) {
    for (let i = 1; i <= total; i++) {
      pages.push(i)
    }
  } else if (current <= 3) {
    pages.push(1, 2, 3, 4, 5)
  } else if (current >= total - 2) {
    for (let i = total - 4; i <= total; i++) {
      pages.push(i)
    }
  } else {
    for (let i = current - 2; i <= current + 2; i++) {
      pages.push(i)
    }
  }

  return pages
})

const goToPage = (page: number) => {
  userStore.setPagination({
    current: page,
    pageSize: userStore.pagination.pageSize
  })
  userStore.fetchUsers(page, userStore.pagination.pageSize)
}

const goToPreviousPage = () => {
  if (userStore.pagination.current > 1) {
    goToPage(userStore.pagination.current - 1)
  }
}

const goToNextPage = () => {
  if (userStore.pagination.current < totalPages.value) {
    goToPage(userStore.pagination.current + 1)
  }
}
</script>

<template>
  <div class="min-h-screen bg-gray-50">
    <div class="bg-white shadow-sm border-b">
      <div class="flex items-center justify-between px-6 py-4">
        <div class="flex items-center space-x-4">
          <img src="/src/assets/logo-bei 1.png" alt="Bullion Ecosystem" class="h-8 w-auto" />
        </div>
        <div class="flex items-center space-x-4">
          <a-popconfirm title="Are you sure you want to logout?" ok-text="Yes" cancel-text="No" @confirm="handleLogout">
            <a-button type="text">
              <template #icon>
                <LogoutOutlined />
              </template>
              Logout
            </a-button>
          </a-popconfirm>
        </div>
      </div>
    </div>

    <div class="flex">
      <div class="w-64 bg-white shadow-sm min-h-screen">
        <a-menu v-model:selected-keys="userStore.selectedKeys" mode="inline" class="border-r-0"
          :style="{ height: '100%', borderRight: 0 }">
          <a-menu-item key="users" class="bg-orange-500 text-white">
            <template #icon>
              <UserOutlined class="text-white" />
            </template>
            <span class="text-white font-medium">User Aktif</span>
          </a-menu-item>
        </a-menu>
      </div>

      <div class="flex-1 p-6">
        <div class="bg-white rounded-lg shadow-sm">
          <div class="px-6 py-4 border-b border-gray-200 flex justify-between items-center">
            <h2 class="text-2xl font-bold text-gray-900">User Aktif</h2>
            <a-button type="primary" size="large" :style="{
              backgroundColor: '#FD5725',
              padding: '0 16px',
            }">
              Tambah User
            </a-button>
          </div>

          <div class="p-6">
            <!-- Loading State -->
            <div v-if="userStore.loading" class="flex justify-center items-center py-12">
              <div class="animate-spin rounded-full h-8 w-8 border-b-2 border-orange-500"></div>
            </div>

            <!-- Custom Table -->
            <div v-else class="overflow-hidden">
              <table class="w-full">
                <thead>
                  <tr class="bg-gray-50 border-b border-gray-200">
                    <th class="px-6 py-4 text-left text-sm font-semibold text-gray-700 w-32">Account ID</th>
                    <th class="px-6 py-4 text-left text-sm font-semibold text-gray-700">Name</th>
                    <th class="px-6 py-4 text-left text-sm font-semibold text-gray-700 w-32">Date</th>
                    <th class="px-6 py-4 text-center text-sm font-semibold text-gray-700 w-32">Status</th>
                    <th class="px-6 py-4 text-center text-sm font-semibold text-gray-700 w-40">Action</th>
                  </tr>
                </thead>
                <tbody class="bg-white divide-y divide-gray-100">
                  <tr v-for="(user, index) in userStore.users" :key="user._id"
                    :class="index % 2 === 0 ? 'bg-white' : 'bg-red-50'">
                    <td class="px-6 py-4 text-sm font-mono text-gray-900">
                      #{{ user.account_id }}
                    </td>
                    <td class="px-6 py-4 text-sm text-gray-900">
                      {{ user.name }}
                    </td>
                    <td class="px-6 py-4 text-sm text-gray-900">
                      {{ dayjs(user.date_of_birth).format('DD/MM/YYYY') }}
                    </td>
                    <td class="px-6 py-4 text-center">
                      <span
                        class="inline-flex items-center px-3 py-1 rounded-full text-xs font-medium bg-green-100 text-green-800">
                        {{ getStatusText(user.status) }}
                      </span>
                    </td>
                    <td class="px-6 py-4 text-center">
                      <div class="flex items-center justify-center gap-4">
                        <button @click="handleView(user)"
                          class="inline-flex items-center text-orange-600 hover:text-orange-700 text-sm font-medium">
                          <EyeOutlined class="w-4 h-4 mr-1" />
                          Lihat
                        </button>
                        <button @click="handleEdit(user)"
                          class="inline-flex items-center text-orange-600 hover:text-orange-700 text-sm font-medium">
                          <EditOutlined class="w-4 h-4 mr-1" />
                          Edit
                        </button>
                        <button @click="handleDelete(user)"
                          class="inline-flex items-center text-red-600 hover:text-red-700 text-sm font-medium">
                          <DeleteOutlined class="w-4 h-4 mr-1" />
                          Delete
                        </button>
                      </div>
                    </td>
                  </tr>
                </tbody>
              </table>

              <!-- Custom Pagination -->
              <div class="flex items-center justify-between px-6 py-4 bg-white border-t border-gray-200">
                <div class="text-sm text-gray-500">
                  {{ ((userStore.pagination.current - 1) * userStore.pagination.pageSize) + 1 }}-{{
                    Math.min(userStore.pagination.current * userStore.pagination.pageSize, userStore.pagination.total) }}
                  of
                  {{ userStore.pagination.total }} items
                </div>
                <div class="flex items-center space-x-2">
                  <button @click="goToPreviousPage" :disabled="userStore.pagination.current <= 1"
                    class="px-3 py-1 text-sm text-gray-500 hover:text-gray-700 disabled:opacity-50 disabled:cursor-not-allowed">
                    Previous
                  </button>

                  <div class="flex items-center space-x-1">
                    <button v-for="page in visiblePages" :key="page" @click="goToPage(page)" :class="[
                      'px-3 py-1 text-sm rounded',
                      page === userStore.pagination.current
                        ? 'bg-orange-500 text-white'
                        : 'text-gray-700 hover:bg-gray-100'
                    ]">
                      {{ page }}
                    </button>
                  </div>

                  <button @click="goToNextPage" :disabled="userStore.pagination.current >= totalPages"
                    class="px-3 py-1 text-sm text-gray-500 hover:text-gray-700 disabled:opacity-50 disabled:cursor-not-allowed">
                    Next
                  </button>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>

    <UserDetailModal :visible="userStore.detailModalVisible" :user="userStore.selectedUser"
      @close="userStore.closeDetailModal" @edit="userStore.editFromDetail" />

    <UserEditModal :visible="userStore.editModalVisible" :user="userStore.selectedUser"
      @close="userStore.closeEditModal" @save="handleSaveUser" />

    <UserDeleteModal :visible="userStore.deleteModalVisible" :user="userStore.selectedUser"
      @close="userStore.closeDeleteModal" @confirm="handleDeleteUser" />
  </div>
</template>