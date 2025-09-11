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
import type { TableColumnsType, TableProps } from 'ant-design-vue'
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

const columns: TableColumnsType = [
  {
    title: 'Account ID',
    dataIndex: '_id',
    key: '_id',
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
    dataIndex: 'date_of_birth',
    key: 'date_of_birth',
    width: 120,
    align: 'left'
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
  pageSizeOptions: ['1', '3', '5', '10', '20', '50', '100']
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
            <a-table :columns="columns" :data-source="userStore.users" :loading="userStore.loading"
              :pagination="paginationConfig" class="ant-table-striped" @change="handleTableChange" row-key="id"
              size="middle">
              <template #bodyCell="{ column, record }">
                <template v-if="column.key === 'account_id'">
                  <span class="font-mono text-sm">#{{ record.account_id }}</span>
                </template>

                <template v-else-if="column.key === 'date_of_birth'">
                  <span>{{ dayjs(record.date_of_birth).format('DD/MM/YYYY') }}</span>
                </template>

                <template v-else-if="column.key === 'status'">
                  <a-tag :color="getStatusColor(record.status)" class="px-3 py-1 rounded-full">
                    {{ getStatusText(record.status) }}
                  </a-tag>
                </template>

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
                    <a-button type="text" size="small" class="text-red-600 hover:text-red-700 hover:bg-red-50"
                      @click="handleDelete(record)">
                      <template #icon>
                        <DeleteOutlined />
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

    <UserDetailModal :visible="userStore.detailModalVisible" :user="userStore.selectedUser"
      @close="userStore.closeDetailModal" @edit="userStore.editFromDetail" />

    <UserEditModal :visible="userStore.editModalVisible" :user="userStore.selectedUser"
      @close="userStore.closeEditModal" @save="handleSaveUser" />

    <UserDeleteModal :visible="userStore.deleteModalVisible" :user="userStore.selectedUser"
      @close="userStore.closeDeleteModal" @confirm="handleDeleteUser" />
  </div>
</template>