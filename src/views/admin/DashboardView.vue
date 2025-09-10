<script setup lang="ts">
import UserDetailModal from '@/components/admin/UserDetailModal.vue'
import UserEditModal from '@/components/admin/UserEditModal.vue'
import type { User } from '@/types/user'
import {
  EditOutlined,
  EyeOutlined,
  LogoutOutlined,
  MenuOutlined,
  PlusOutlined,
  UserOutlined
} from '@ant-design/icons-vue'
import type { TableColumnsType, TableProps } from 'ant-design-vue'
import { computed, onMounted } from 'vue'
import { useRouter } from 'vue-router'
import { useAuthStore, useUserStore, useAppStore } from '@/stores'

const router = useRouter()
const authStore = useAuthStore()
const userStore = useUserStore()
const appStore = useAppStore()

// Initialize stores
onMounted(() => {
  userStore.initialize()
  appStore.setPageTitle('User Aktif')
  appStore.setBreadcrumbs([
    { label: 'Dashboard', path: '/admin/dashboard' },
    { label: 'User Aktif' }
  ])
})

const columns: TableColumnsType = [
  {
    title: 'Account ID',
    dataIndex: 'account_id',
    key: 'account_id',
    width: 120,
    align: 'center'
  },
  {
    title: 'Name',
    dataIndex: 'name',
    key: 'name',
    width: 200
  },
  {
    title: 'Date',
    dataIndex: 'date',
    key: 'date',
    width: 120,
    align: 'center'
  },
  {
    title: 'Status',
    dataIndex: 'status',
    key: 'status',
    width: 120,
    align: 'center'
  },
  {
    title: 'Action',
    key: 'actions',
    width: 150,
    align: 'center',
    fixed: 'right',
  }
]

const paginationConfig = computed(() => ({
  current: userStore.pagination.current,
  pageSize: userStore.pagination.pageSize,
  total: userStore.pagination.total,
  showSizeChanger: true,
  showQuickJumper: true,
  showTotal: (total: number, range: [number, number]) =>
    `${range[0]}-${range[1]} of ${total} items`,
  pageSizeOptions: ['10', '20', '50', '100']
}))

const getStatusColor = (status: string) => {
  switch (status) {
    case 'registered':
      return 'green'
    case 'active':
      return 'blue'
    case 'inactive':
      return 'red'
    default:
      return 'default'
  }
}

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

const handleTableChange: TableProps['onChange'] = (pagination) => {
  if (pagination?.current || pagination?.pageSize) {
    userStore.setPagination({
      current: pagination?.current || userStore.pagination.current,
      pageSize: pagination?.pageSize || userStore.pagination.pageSize
    })
    userStore.fetchUsers(userStore.pagination.current, userStore.pagination.pageSize)
  }
}

const handleView = (record: User) => {
  userStore.openDetailModal(record)
}

const handleEdit = (record: User) => {
  userStore.openEditModal(record)
}

const handleSaveUser = async (userData: any) => {
  if (userStore.selectedUser?.id) {
    const result = await userStore.updateUser(userStore.selectedUser.id, userData)
    if (result.success) {
      userStore.closeEditModal()
    }
  }
}

const handleLogout = () => {
  authStore.logout()
}
</script>

<style scoped>
/* Custom styling for active menu item */
:deep(.ant-menu-item-selected) {
  background-color: #f97316 !important;
  color: white !important;
}

:deep(.ant-menu-item-selected .ant-menu-item-icon) {
  color: white !important;
}

:deep(.ant-menu-item-selected span) {
  color: white !important;
}

/* Custom table styling */
:deep(.ant-table-thead > tr > th) {
  background-color: #f9fafb;
  font-weight: 600;
  color: #374151;
}

:deep(.ant-table-tbody > tr:hover > td) {
  background-color: #fef3f2;
}

/* Custom pagination styling */
:deep(.ant-pagination-item-active) {
  border-color: #f97316;
}

:deep(.ant-pagination-item-active a) {
  color: #f97316;
}

:deep(.ant-pagination-item:hover a) {
  color: #f97316;
}

:deep(.ant-pagination-next:hover .ant-pagination-item-link),
:deep(.ant-pagination-prev:hover .ant-pagination-item-link) {
  color: #f97316;
  border-color: #f97316;
}

/* Tag styling */
:deep(.ant-tag) {
  border-radius: 12px;
  font-weight: 500;
  font-size: 12px;
}
</style>


<template>
  <div class="min-h-screen bg-gray-50">
    <!-- Header -->
    <div class="bg-white shadow-sm border-b">
      <div class="flex items-center justify-between px-6 py-4">
        <div class="flex items-center space-x-4">
          <img src="/src/assets/logo-bei 1.png" alt="Bullion Ecosystem" class="h-8 w-auto" />
        </div>
        <div class="flex items-center space-x-4">
          <a-button type="text" @click="handleLogout">
            <template #icon>
              <LogoutOutlined />
            </template>
            Logout
          </a-button>
        </div>
      </div>
    </div>

    <!-- Main Content -->
    <div class="flex">
      <!-- Sidebar -->
      <div class="w-64 bg-white shadow-sm min-h-screen">
        <a-menu v-model:selected-keys="userStore.selectedKeys" mode="inline" class="border-r-0"
          :style="{ height: '100%', borderRight: 0 }">
          <a-menu-item key="users" class="bg-orange-500 text-white">
            <template #icon>
              <UserOutlined class="text-white" />
            </template>
            <span class="text-white font-medium">User Aktif</span>
          </a-menu-item>
          <a-menu-item key="menu2">
            <template #icon>
              <MenuOutlined />
            </template>
            <span>Menu 2</span>
          </a-menu-item>
          <a-menu-item key="menu3">
            <template #icon>
              <MenuOutlined />
            </template>
            <span>Menu 3</span>
          </a-menu-item>
          <a-menu-item key="menu4">
            <template #icon>
              <MenuOutlined />
            </template>
            <span>Menu 4</span>
          </a-menu-item>
          <a-menu-item key="menu5">
            <template #icon>
              <MenuOutlined />
            </template>
            <span>Menu 5</span>
          </a-menu-item>
        </a-menu>
      </div>

      <!-- Content Area -->
      <div class="flex-1 p-6">
        <div class="bg-white rounded-lg shadow-sm">
          <!-- Page Header -->
          <div class="px-6 py-4 border-b border-gray-200 flex justify-between items-center">
            <h2 class="text-2xl font-bold text-gray-900">User Aktif</h2>
            <a-button type="primary" size="large" :style="{
              backgroundColor: '#FD5725',
            }">
              <template #icon>
                <PlusOutlined />
              </template>
              Tambah User
            </a-button>
          </div>

          <div class="p-6">
            <a-table :columns="columns" :data-source="userStore.users" :loading="userStore.loading"
              :pagination="paginationConfig" class="ant-table-striped" @change="handleTableChange" row-key="id"
              size="middle">
              <!-- Account ID Column -->
              <template #bodyCell="{ column, record }">
                <template v-if="column.key === 'account_id'">
                  <span class="font-mono text-sm">#{{ record.account_id }}</span>
                </template>

                <!-- Status Column -->
                <template v-else-if="column.key === 'status'">
                  <a-tag :color="getStatusColor(record.status)" class="px-3 py-1 rounded-full">
                    {{ getStatusText(record.status) }}
                  </a-tag>
                </template>

                <!-- Actions Column -->
                <template v-else-if="column.key === 'actions'">
                  <div class="flex items-center space-x-2">
                    <a-button type="text" size="small" class="text-orange-600 hover:text-orange-700 hover:bg-orange-50"
                      @click="handleView(record)">
                      <template #icon>
                        <EyeOutlined />
                      </template>
                      Lihat
                    </a-button>
                    <a-button type="text" size="small" class="text-orange-600 hover:text-orange-700 hover:bg-orange-50"
                      @click="handleEdit(record)">
                      <template #icon>
                        <EditOutlined />
                      </template>
                      Edit
                    </a-button>
                    <a-button type="text" size="small" class="text-orange-600 hover:text-orange-700 hover:bg-orange-50"
                      @click="handleEdit(record)">
                      <template #icon>
                        <EditOutlined />
                      </template>
                      Delete
                    </a-button>
                  </div>
                </template>
              </template>
            </a-table>
          </div>
        </div>
      </div>
    </div>

    <!-- User Detail Modal -->
    <UserDetailModal :visible="userStore.detailModalVisible" :user="userStore.selectedUser"
      @close="userStore.closeDetailModal" @edit="userStore.editFromDetail" />

    <!-- User Edit Modal -->
    <UserEditModal :visible="userStore.editModalVisible" :user="userStore.selectedUser"
      @close="userStore.closeEditModal" @save="handleSaveUser" />
  </div>
</template>