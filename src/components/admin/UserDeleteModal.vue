<script setup lang="ts">
import { computed, ref } from 'vue'
import { ExclamationCircleOutlined } from '@ant-design/icons-vue'
import type { UserDeleteModalProps } from '@/types/user'

const props = defineProps<UserDeleteModalProps>()

const emit = defineEmits<{
  close: []
  confirm: [userId: string]
}>()

const isDeleting = ref(false)

const userDisplayName = computed(() => {
  if (!props.user) return ''
  return props.user.name || `${props.user.first_name} ${props.user.last_name}`.trim()
})

const userAccountId = computed(() => {
  return props.user?.account_id || ''
})

const handleCancel = () => {
  if (!isDeleting.value) {
    emit('close')
  }
}

const handleConfirm = async () => {
  if (!props.user?._id || isDeleting.value) return

  try {
    isDeleting.value = true
    await emit('confirm', props.user._id)
  } finally {
    isDeleting.value = false
  }
}
</script>

<template>
  <a-modal :open="visible" title="Konfirmasi Hapus User" :confirm-loading="isDeleting" :closable="!isDeleting"
    :mask-closable="!isDeleting" @cancel="handleCancel" :footer="null" width="480px" centered>
    <div class="py-4">
      <!-- Warning Icon -->
      <div class="flex items-center justify-center mb-6">
        <div class="flex items-center justify-center w-16 h-16 bg-red-100 rounded-full">
          <ExclamationCircleOutlined class="text-3xl text-red-600" />
        </div>
      </div>

      <!-- Content -->
      <div class="text-center mb-6">
        <h3 class="text-lg font-semibold text-gray-900 mb-2">
          Hapus User Ini?
        </h3>
        <p class="text-sm text-gray-600 mb-4">
          Apakah Anda yakin ingin menghapus user ini? Tindakan ini tidak dapat dibatalkan.
        </p>

        <!-- User Info Card -->
        <div class="bg-gray-50 rounded-lg p-4 mb-4 border border-gray-200">
          <div class="flex items-center space-x-3">
            <div class="flex-shrink-0">
              <div class="w-10 h-10 bg-orange-100 rounded-full flex items-center justify-center">
                <span class="text-sm font-medium text-orange-600">
                  {{ userDisplayName.charAt(0).toUpperCase() }}
                </span>
              </div>
            </div>
            <div class="flex-1 text-left">
              <p class="text-sm font-medium text-gray-900">
                {{ userDisplayName }}
              </p>
              <p class="text-xs text-gray-500">
                Account ID: #{{ userAccountId }}
              </p>
              <p class="text-xs text-gray-500">
                {{ user?.email }}
              </p>
            </div>
          </div>
        </div>

        <p class="text-xs text-red-600 font-medium">
          ⚠️ Data user yang dihapus tidak dapat dikembalikan
        </p>
      </div>

      <!-- Action Buttons -->
      <div class="flex justify-end gap-2">
        <a-button size="large" :disabled="isDeleting" @click="handleCancel" class="min-w-[100px]">
          Batal
        </a-button>
        <a-button type="primary" danger size="large" :loading="isDeleting" @click="handleConfirm" class="min-w-[100px]">
          <template v-if="!isDeleting">
            Hapus User
          </template>
          <template v-else>
            Menghapus...
          </template>
        </a-button>
      </div>
    </div>
  </a-modal>
</template>

<style scoped>
/* Custom styling for the modal */
:deep(.ant-modal-header) {
  border-bottom: 1px solid #f0f0f0;
  padding: 16px 24px;
}

:deep(.ant-modal-title) {
  font-weight: 600;
  color: #374151;
}

:deep(.ant-modal-body) {
  padding: 0 24px 24px 24px;
}

/* Button styling */
:deep(.ant-btn-primary.ant-btn-dangerous) {
  background-color: #dc2626;
  border-color: #dc2626;
}

:deep(.ant-btn-primary.ant-btn-dangerous:hover) {
  background-color: #b91c1c;
  border-color: #b91c1c;
}

:deep(.ant-btn-primary.ant-btn-dangerous:focus) {
  background-color: #b91c1c;
  border-color: #b91c1c;
}

/* Loading state styling */
:deep(.ant-btn-loading) {
  pointer-events: none;
}
</style>