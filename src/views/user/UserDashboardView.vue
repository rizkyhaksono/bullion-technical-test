<script setup lang="ts">
import {
  LogoutOutlined,
  UserOutlined
} from '@ant-design/icons-vue'
import { onMounted } from 'vue'
import { useAuthStore, useAppStore } from '@/stores'

const authStore = useAuthStore()
const appStore = useAppStore()

onMounted(() => {
  appStore.setPageTitle('User Dashboard')
})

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
        <a-menu mode="inline" class="border-r-0" :style="{ height: '100%', borderRight: 0 }">
          <a-menu-item key="users" class="bg-orange-500 text-white">
            <template #icon>
              <UserOutlined class="text-white" />
            </template>
            <span class="text-white font-medium">User Dashboard</span>
          </a-menu-item>
        </a-menu>
      </div>

      <div class="flex-1 p-6">
        <h1 class="text-2xl font-semibold mb-4">Welcome to the User Dashboard</h1>
        <p class="text-gray-600">This is a placeholder for user-specific content.</p>
      </div>
    </div>

  </div>
</template>