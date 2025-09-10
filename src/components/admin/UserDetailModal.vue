<template>
  <a-modal v-model:open="isVisible" title="Lihat User" :footer="null" width="600px" centered @cancel="handleClose"
    :maskClosable="false">
    <!-- Close Button -->
    <template #closeIcon>
      <CloseOutlined class="text-red-500 text-lg hover:text-red-600" />
    </template>

    <div v-if="user" class="p-4">
      <!-- Profile Photo Section -->
      <div class="text-center mb-6">
        <div class="mb-4">
          <h3 class="text-lg font-semibold text-gray-800 mb-2">Foto Profil</h3>
          <div class="flex justify-center">
            <a-avatar :size="100" :src="`data:image/jpeg;base64,${user.photo}`" class="border-4 border-gray-200">
              <template #icon>
                <UserOutlined />
              </template>
            </a-avatar>
          </div>
        </div>
      </div>

      <!-- User Information Grid -->
      <div class="grid grid-cols-1 md:grid-cols-2 gap-6">
        <!-- Left Column -->
        <div class="space-y-4">
          <!-- Nama Depan -->
          <div>
            <label class="block text-sm font-medium text-gray-700 mb-1">
              Nama Depan
            </label>
            <div class="p-3 bg-gray-50 rounded-lg border">
              <span class="text-gray-900">{{ user.name.split(' ')[0] || '-' }}</span>
            </div>
          </div>

          <!-- Jenis Kelamin -->
          <div>
            <label class="block text-sm font-medium text-gray-700 mb-1">
              Jenis Kelamin
            </label>
            <div class="p-3 bg-gray-50 rounded-lg border">
              <span class="text-gray-900">{{ getGenderText(user.gender) }}</span>
            </div>
          </div>

          <!-- Email -->
          <div>
            <label class="block text-sm font-medium text-gray-700 mb-1">
              Email
            </label>
            <div class="p-3 bg-gray-50 rounded-lg border">
              <span class="text-gray-900">{{ user.email || '-' }}</span>
            </div>
          </div>

          <!-- Alamat -->
          <div>
            <label class="block text-sm font-medium text-gray-700 mb-1">
              Alamat
            </label>
            <div class="p-3 bg-gray-50 rounded-lg border min-h-[80px]">
              <span class="text-gray-900">{{ user.address || '-' }}</span>
            </div>
          </div>
        </div>

        <!-- Right Column -->
        <div class="space-y-4">
          <!-- Nama Belakang -->
          <div>
            <label class="block text-sm font-medium text-gray-700 mb-1">
              Nama Belakang
            </label>
            <div class="p-3 bg-gray-50 rounded-lg border">
              <span class="text-gray-900">{{ user.name.split(' ')[1] || '-' }}</span>
            </div>
          </div>

          <!-- Tanggal Lahir -->
          <div>
            <label class="block text-sm font-medium text-gray-700 mb-1">
              Tanggal Lahir
            </label>
            <div class="p-3 bg-gray-50 rounded-lg border">
              <span class="text-gray-900">{{ formatDate(user.date_of_birth) }}</span>
            </div>
          </div>

          <!-- No. Handphone -->
          <div>
            <label class="block text-sm font-medium text-gray-700 mb-1">
              No. Handphone
            </label>
            <div class="p-3 bg-gray-50 rounded-lg border">
              <span class="text-gray-900">{{ user.phone || '-' }}</span>
            </div>
          </div>
        </div>
      </div>

      <!-- Action Button -->
      <div class="mt-8 flex justify-center">
        <a-button type="primary" size="large"
          class="w-full md:w-auto px-12 py-2 h-12 bg-orange-500 hover:bg-orange-600 border-orange-500 hover:border-orange-600 rounded-lg font-medium"
          @click="handleEdit">
          Edit
        </a-button>
      </div>
    </div>

    <!-- Loading State -->
    <div v-else class="p-8 text-center">
      <a-spin size="large" />
      <p class="mt-4 text-gray-500">Loading user data...</p>
    </div>
  </a-modal>
</template>

<script setup lang="ts">
import { computed } from 'vue'
import { CloseOutlined, UserOutlined } from '@ant-design/icons-vue'
import type { UserDetailModalProps } from '@/types/user'
import dayjs from 'dayjs'

// Props
const props = defineProps<UserDetailModalProps>()

// Emits
const emit = defineEmits<{
  close: []
  edit: [user: any]
}>()

// Computed
const isVisible = computed({
  get: () => props.visible,
  set: (value: boolean) => {
    if (!value) {
      handleClose()
    }
  }
})

// Methods
const handleClose = () => {
  emit('close')
}

const handleEdit = () => {
  emit('edit', props.user)
  handleClose()
}

const getGenderText = (gender?: string) => {
  switch (gender) {
    case 'male':
      return 'Laki-laki'
    case 'female':
      return 'Perempuan'
    default:
      return '-'
  }
}

const formatDate = (dateString?: string) => {
  if (!dateString) return '-'
  return dayjs(dateString).format('DD MMMM YYYY')
}
</script>

<style scoped>
/* Custom modal styling */
:deep(.ant-modal-header) {
  border-bottom: 1px solid #f0f0f0;
  padding: 16px 24px;
}

:deep(.ant-modal-title) {
  font-size: 18px;
  font-weight: 600;
  color: #1f2937;
}

:deep(.ant-modal-body) {
  padding: 0;
}

:deep(.ant-modal-close) {
  top: 16px;
  right: 16px;
}

:deep(.ant-modal-close-x) {
  display: flex;
  align-items: center;
  justify-content: center;
  width: 32px;
  height: 32px;
}

/* Responsive design */
@media (max-width: 768px) {
  :deep(.ant-modal) {
    margin: 16px;
  }

  .grid {
    grid-template-columns: 1fr;
  }
}
</style>
