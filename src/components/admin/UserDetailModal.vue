<script setup lang="ts">
import { computed } from 'vue'
import { CloseOutlined, UserOutlined } from '@ant-design/icons-vue'
import type { UserDetailModalProps } from '@/types/user'
import dayjs from 'dayjs'

const props = defineProps<UserDetailModalProps>()

const emit = defineEmits<{
  close: []
  edit: [user: any]
}>()

const isVisible = computed({
  get: () => props.visible,
  set: (value: boolean) => {
    if (!value) {
      handleClose()
    }
  }
})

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

const getFirstName = (name?: string) => {
  if (!name) return '-'
  const parts = name.trim().replace(/\s+/g, ' ').split(' ')
  return parts[0] || '-'
}

const getLastName = (name?: string) => {
  if (!name) return '-'
  const parts = name.trim().replace(/\s+/g, ' ').split(' ')
  return parts.slice(1).join(' ') || '-'
}
</script>

<template>
  <a-modal v-model:open="isVisible" title="Lihat User" :footer="null" width="600px" centered @cancel="handleClose"
    :maskClosable="false">
    <template #closeIcon>
      <CloseOutlined class="text-red-500 text-lg hover:text-red-600" />
    </template>

    <div v-if="user" class="p-4">
      <div class="text-center mb-6">
        <div class="mb-4">
          <h3 class="text-lg font-bold text-black mb-2">Foto Profil</h3>
          <div class="flex justify-center">
            <a-avatar :size="100" :src="`data:image/jpeg;base64,${user.photo}`" class="border-4 border-gray-200">
              <template #icon>
                <UserOutlined />
              </template>
            </a-avatar>
          </div>
        </div>
      </div>

      <div class="grid grid-cols-1 md:grid-cols-2 gap-6">
        <div class="space-y-4">
          <div>
            <div class="block text-sm font-bold text-black mb-1">
              Nama Depan
            </div>
            <div class="p-3">
              <span class="text-gray-900">{{ getFirstName(user.name) }}</span>
            </div>
          </div>

          <div>
            <div class="block text-sm font-bold text-black mb-1">
              Jenis Kelamin
            </div>
            <div class="p-3">
              <span class="text-gray-900">{{ getGenderText(user.gender) }}</span>
            </div>
          </div>

          <div>
            <div class="block text-sm font-bold text-black mb-1">
              Email
            </div>
            <div class="p-3">
              <span class="text-gray-900">{{ user.email || '-' }}</span>
            </div>
          </div>

          <div>
            <div class="block text-sm font-bold text-black mb-1">
              Alamat
            </div>
            <div class="p-3 min-h-[80px]">
              <span class="text-gray-900">{{ user.address || '-' }}</span>
            </div>
          </div>
        </div>

        <div class="space-y-4">
          <div>
            <div class="block text-sm font-bold text-black mb-1">
              Nama Belakang
            </div>
            <div class="p-3">
              <span class="text-gray-900">{{ getLastName(user.name) }}</span>
            </div>
          </div>

          <div>
            <div class="block text-sm font-bold text-black mb-1">
              Tanggal Lahir
            </div>
            <div class="p-3">
              <span class="text-gray-900">{{ formatDate(user.date_of_birth) }}</span>
            </div>
          </div>

          <div>
            <div class="block text-sm font-bold text-black mb-1">
              No. Handphone
            </div>
            <div class="p-3">
              <span class="text-gray-900">{{ user.phone || '-' }}</span>
            </div>
          </div>
        </div>
      </div>

      <div class="mt-8 flex justify-center">
        <a-button type="primary" size="large" block :style="{
          backgroundColor: '#FD5725',
          borderColor: '#FD5725'
        }" @click="handleEdit">
          Edit
        </a-button>
      </div>
    </div>

    <div v-else class="p-8 text-center">
      <a-spin size="large" />
      <p class="mt-4 text-gray-500">Loading user data...</p>
    </div>
  </a-modal>
</template>