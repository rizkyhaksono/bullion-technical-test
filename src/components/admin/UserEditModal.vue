<template>
  <a-modal v-model:open="isVisible" title="Edit User" :footer="null" width="700px" centered @cancel="handleClose"
    :maskClosable="false">
    <!-- Close Button -->
    <template #closeIcon>
      <CloseOutlined class="text-red-500 text-lg hover:text-red-600" />
    </template>

    <div v-if="user" class="p-4">
      <a-form ref="formRef" :model="formData" :rules="rules" layout="vertical" @finish="handleSubmit" class="space-y-4">
        <!-- Name Fields Row -->
        <div class="grid grid-cols-1 md:grid-cols-2 gap-4">
          <a-form-item label="Nama Depan" name="first_name" class="mb-4">
            <a-input v-model:value="formData.name" placeholder="Masukkan nama depan" size="large" class="rounded-lg" />
          </a-form-item>

          <a-form-item label="Nama Belakang" name="last_name" class="mb-4">
            <a-input v-model:value="formData.last_name" placeholder="Masukkan nama belakang" size="large"
              class="rounded-lg" />
          </a-form-item>
        </div>

        <!-- Gender and Birth Date Row -->
        <div class="grid grid-cols-1 md:grid-cols-2 gap-4">
          <a-form-item label="Jenis Kelamin" name="gender" class="mb-4">
            <a-select v-model:value="formData.gender" placeholder="Pilih jenis kelamin" size="large" class="w-full"
              :suffixIcon="h(DownOutlined, { class: 'text-orange-500' })">
              <a-select-option value="male">Laki-laki</a-select-option>
              <a-select-option value="female">Perempuan</a-select-option>
            </a-select>
          </a-form-item>

          <a-form-item label="Tanggal Lahir" name="date_of_birth" class="mb-4">
            <a-date-picker v-model:value="formData.date_of_birth" placeholder="Pilih tanggal lahir" size="large"
              class="w-full rounded-lg" format="DD/MM/YYYY"
              :suffixIcon="h(CalendarOutlined, { class: 'text-orange-500' })" />
          </a-form-item>
        </div>

        <!-- Email Field -->
        <a-form-item label="Email" name="email" class="mb-4">
          <a-input v-model:value="formData.email" type="email" placeholder="Masukkan email" size="large"
            class="rounded-lg" />
        </a-form-item>

        <!-- Phone Field -->
        <a-form-item label="No. Handphone" name="phone" class="mb-4">
          <a-input v-model:value="formData.phone" placeholder="Masukkan nomor handphone" size="large"
            class="rounded-lg" />
        </a-form-item>

        <!-- Address Field -->
        <a-form-item label="Alamat" name="address" class="mb-4">
          <a-textarea v-model:value="formData.address" placeholder="Masukkan alamat lengkap" :rows="3"
            class="rounded-lg" />
        </a-form-item>

        <!-- Password Fields Row -->
        <div class="grid grid-cols-1 md:grid-cols-2 gap-4">
          <a-form-item label="Password" name="password" class="mb-4">
            <a-input-password v-model:value="formData.password" placeholder="••••••••••" size="large" class="rounded-lg"
              :iconRender="passwordIconRender" />
          </a-form-item>

          <a-form-item label="Konfirmasi Password" name="confirm_password" class="mb-4">
            <a-input-password v-model:value="formData.confirm_password" placeholder="••••••••••" size="large"
              class="rounded-lg" :iconRender="passwordIconRender" />
          </a-form-item>
        </div>

        <!-- Photo Upload Field -->
        <a-form-item label="Foto Profil" name="photo" class="mb-6">
          <a-upload v-model:file-list="fileList" name="photo" list-type="picture-card" class="avatar-uploader"
            :show-upload-list="false" :before-upload="beforeUpload" @change="handlePhotoChange">
            <div v-if="imageUrl" class="relative">
              <img :src="imageUrl" alt="avatar" class="w-full h-full object-cover rounded" />
              <div
                class="absolute inset-0 bg-black bg-opacity-50 flex items-center justify-center opacity-0 hover:opacity-100 transition-opacity rounded">
                <CloudUploadOutlined class="text-white text-xl" />
              </div>
            </div>
            <div v-else class="flex flex-col items-center justify-center p-4">
              <CloudUploadOutlined class="text-orange-500 text-2xl mb-2" />
              <div class="text-sm text-gray-600">
                <span class="text-orange-500 font-medium">Pilih foto profil</span>
              </div>
              <div class="text-xs text-gray-400 mt-1">PNG, JPG, GIF</div>
            </div>
          </a-upload>
        </a-form-item>

        <!-- Submit Button -->
        <div class="pt-4">
          <a-button type="primary" html-type="submit" size="large" :loading="loading"
            class="w-full h-12 bg-orange-500 hover:bg-orange-600 border-orange-500 hover:border-orange-600 rounded-lg font-medium text-white">
            Simpan
          </a-button>
        </div>
      </a-form>
    </div>

    <!-- Loading State -->
    <div v-else class="p-8 text-center">
      <a-spin size="large" />
      <p class="mt-4 text-gray-500">Loading user data...</p>
    </div>
  </a-modal>
</template>

<script setup lang="ts">
import { ref, reactive, computed, watch, h } from 'vue'
import { message } from 'ant-design-vue'
import type { FormInstance, UploadProps, Rule } from 'ant-design-vue'
import {
  CloseOutlined,
  DownOutlined,
  CalendarOutlined,
  EyeOutlined,
  EyeInvisibleOutlined,
  CloudUploadOutlined
} from '@ant-design/icons-vue'
import type { UserEditModalProps, UserFormData } from '@/types/user'
import dayjs, { type Dayjs } from 'dayjs'

// Props
const props = defineProps<UserEditModalProps>()

// Emits
const emit = defineEmits<{
  close: []
  save: [userData: Partial<UserFormData>]
}>()

// Refs
const formRef = ref<FormInstance>()
const loading = ref(false)
const fileList = ref<UploadProps['fileList']>([])
const imageUrl = ref<string>('')

// Form data
const formData = reactive<UserFormData & { date_of_birth: Dayjs | null }>({
  first_name: '',
  last_name: '',
  email: '',
  phone: '',
  address: '',
  gender: 'male',
  date_of_birth: null,
  password: '',
  confirm_password: '',
  photo: ''
})

// Computed
const isVisible = computed({
  get: () => props.visible,
  set: (value: boolean) => {
    if (!value) {
      handleClose()
    }
  }
})

// Validation rules
const rules: Record<string, Rule[]> = {
  first_name: [
    { required: true, message: 'Nama depan wajib diisi', trigger: 'blur' },
    { min: 2, message: 'Nama depan minimal 2 karakter', trigger: 'blur' }
  ],
  last_name: [
    { required: true, message: 'Nama belakang wajib diisi', trigger: 'blur' },
    { min: 2, message: 'Nama belakang minimal 2 karakter', trigger: 'blur' }
  ],
  gender: [
    { required: true, message: 'Jenis kelamin wajib dipilih', trigger: 'change' }
  ],
  date_of_birth: [
    { required: true, message: 'Tanggal lahir wajib diisi', trigger: 'change' }
  ],
  email: [
    { required: true, message: 'Email wajib diisi', trigger: 'blur' },
    { type: 'email', message: 'Format email tidak valid', trigger: 'blur' }
  ],
  phone: [
    { required: true, message: 'Nomor handphone wajib diisi', trigger: 'blur' },
    { pattern: /^[0-9+\-\s()]{10,15}$/, message: 'Format nomor handphone tidak valid', trigger: 'blur' }
  ],
  address: [
    { required: true, message: 'Alamat wajib diisi', trigger: 'blur' },
    { min: 10, message: 'Alamat minimal 10 karakter', trigger: 'blur' }
  ],
  password: [
    { min: 8, message: 'Password minimal 8 karakter', trigger: 'blur' }
  ],
  confirm_password: [
    {
      validator: (rule: any, value: string) => {
        if (formData.password && value && value !== formData.password) {
          return Promise.reject('Password tidak cocok')
        }
        return Promise.resolve()
      },
      trigger: 'blur'
    }
  ]
}

// Watch for user changes
watch(
  () => props.user,
  (newUser) => {
    if (newUser) {
      // Populate form with user data
      formData.first_name = newUser.first_name || ''
      formData.last_name = newUser.last_name || ''
      formData.email = newUser.email || ''
      formData.phone = newUser.phone || ''
      formData.address = newUser.address || ''
      formData.gender = newUser.gender || 'male'
      formData.date_of_birth = newUser.date_of_birth ? dayjs(newUser.date_of_birth) : null
      formData.password = ''
      formData.confirm_password = ''

      // Set image URL if photo exists
      if (newUser.photo) {
        imageUrl.value = newUser.photo
      }
    }
  },
  { immediate: true }
)

// Methods
const handleClose = () => {
  // Reset form
  formRef.value?.resetFields()
  fileList.value = []
  imageUrl.value = ''
  loading.value = false
  emit('close')
}

const handleSubmit = async () => {
  try {
    loading.value = true

    // Validate form
    await formRef.value?.validate()

    // Prepare data for submission
    const submitData: Partial<UserFormData> = {
      first_name: formData.first_name,
      last_name: formData.last_name,
      email: formData.email,
      phone: formData.phone,
      address: formData.address,
      gender: formData.gender,
      date_of_birth: formData.date_of_birth?.format('YYYY-MM-DD'),
      photo: formData.photo
    }

    // Only include password if it's been set
    if (formData.password) {
      submitData.password = formData.password
    }

    // Emit save event
    emit('save', submitData)

    message.success('User berhasil diupdate!')
    handleClose()

  } catch (error) {
    console.error('Form validation failed:', error)
  } finally {
    loading.value = false
  }
}

const beforeUpload = (file: File): boolean => {
  const isImage = file.type.startsWith('image/')
  if (!isImage) {
    message.error('File harus berupa gambar!')
    return false
  }

  const isLt10M = file.size / 1024 / 1024 < 10
  if (!isLt10M) {
    message.error('Ukuran file maksimal 10MB!')
    return false
  }

  // Allow file but prevent auto upload (we handle it manually)
  return true
}

const handlePhotoChange = (info: any) => {
  if (info.file) {
    // Create preview URL
    const reader = new FileReader()
    reader.onload = (e) => {
      imageUrl.value = e.target?.result as string
      formData.photo = e.target?.result as string
    }
    reader.readAsDataURL(info.file)
  }
}

const passwordIconRender = (visible: boolean) => {
  return h(visible ? EyeOutlined : EyeInvisibleOutlined, {
    class: 'text-orange-500'
  })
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
  max-height: 70vh;
  overflow-y: auto;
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

/* Form styling */
:deep(.ant-form-item-label > label) {
  font-weight: 600;
  color: #374151;
}

:deep(.ant-input),
:deep(.ant-input-password),
:deep(.ant-select-selector),
:deep(.ant-picker) {
  border-radius: 8px;
  border: 1px solid #d1d5db;
}

:deep(.ant-input:focus),
:deep(.ant-input-password:focus),
:deep(.ant-select-focused .ant-select-selector),
:deep(.ant-picker:focus) {
  border-color: #f97316;
  box-shadow: 0 0 0 2px rgba(249, 115, 22, 0.1);
}

/* Upload styling */
:deep(.avatar-uploader .ant-upload) {
  width: 120px;
  height: 120px;
  border: 2px dashed #d1d5db;
  border-radius: 8px;
  display: flex;
  align-items: center;
  justify-content: center;
  transition: all 0.3s;
}

:deep(.avatar-uploader .ant-upload:hover) {
  border-color: #f97316;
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

/* Custom scrollbar */
:deep(.ant-modal-body)::-webkit-scrollbar {
  width: 6px;
}

:deep(.ant-modal-body)::-webkit-scrollbar-track {
  background: #f1f1f1;
}

:deep(.ant-modal-body)::-webkit-scrollbar-thumb {
  background: #c1c1c1;
  border-radius: 3px;
}

:deep(.ant-modal-body)::-webkit-scrollbar-thumb:hover {
  background: #a8a8a8;
}
</style>
