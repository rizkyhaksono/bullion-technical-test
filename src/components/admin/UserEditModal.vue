<script setup lang="ts">
import { ref, reactive, computed, watch, h } from 'vue'
import type { FormInstance, UploadProps } from 'ant-design-vue'
import type { Rule } from 'ant-design-vue/es/form'
import {
  CloseOutlined,
  DownOutlined,
  CalendarOutlined,
} from '@ant-design/icons-vue'
import type { UserEditModalProps, UserFormData } from '@/types/user'
import dayjs, { type Dayjs } from 'dayjs'

const props = defineProps<UserEditModalProps>()

const emit = defineEmits<{
  close: []
  save: [userData: Partial<UserFormData>]
}>()

const formRef = ref<FormInstance>()
const loading = ref(false)
const fileList = ref<UploadProps['fileList']>([])
const imageUrl = ref<string>('')

const formData = reactive<Omit<UserFormData, 'date_of_birth'> & { date_of_birth: Dayjs | null }>({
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

const isVisible = computed({
  get: () => props.visible,
  set: (value: boolean) => {
    if (!value) {
      handleClose()
    }
  }
})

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

watch(
  () => props.user,
  (newUser) => {
    if (newUser) {
      const name = newUser.name || ''
      const parts = name.trim().split(/\s+/)
      formData.first_name = parts[0] || ''
      formData.last_name = parts.length > 1 ? parts.slice(1).join(' ') : ''
      formData.email = newUser.email || ''
      formData.phone = newUser.phone || ''
      formData.address = newUser.address || ''
      formData.gender = newUser.gender || 'male'
      formData.date_of_birth = newUser.date_of_birth ? dayjs(newUser.date_of_birth) : null
    }
  },
  { immediate: true }
)

const handleClose = () => {
  formRef.value?.resetFields()
  fileList.value = []
  imageUrl.value = ''
  loading.value = false
  emit('close')
}

const handleSubmit = async () => {
  try {
    loading.value = true
    await formRef.value?.validate()
    const submitData: Partial<UserFormData> = {
      first_name: formData.first_name,
      last_name: formData.last_name,
      email: formData.email,
      phone: formData.phone,
      address: formData.address,
      gender: formData.gender,
      date_of_birth: formData.date_of_birth ? `${formData.date_of_birth.format('YYYY-MM-DD')}T00:00:00.000Z` : undefined,
      photo: formData.photo
    }
    if (formData.password) submitData.password = formData.password
    emit('save', submitData)
    handleClose()
  } catch (error) {
    console.error('Form validation failed:', error)
  } finally {
    loading.value = false
  }
}
</script>

<template>
  <a-modal v-model:open="isVisible" title="Edit User" :footer="null" width="700px" centered @cancel="handleClose"
    :maskClosable="false">
    <template #closeIcon>
      <CloseOutlined class="text-red-500 text-lg hover:text-red-600" />
    </template>

    <div v-if="user" class="p-4">
      <a-form ref="formRef" :model="formData" :rules="rules" layout="vertical" @finish="handleSubmit">
        <div class="grid grid-cols-1 md:grid-cols-2 gap-4">
          <a-form-item label="Nama Depan" name="first_name">
            <a-input v-model:value="formData.first_name" placeholder="Masukkan nama depan" size="large"
              class="rounded-lg" />
          </a-form-item>

          <a-form-item label="Nama Belakang" name="last_name" class="">
            <a-input v-model:value="formData.last_name" placeholder="Masukkan nama belakang" size="large"
              class="rounded-lg" />
          </a-form-item>
        </div>

        <div class="grid grid-cols-1 md:grid-cols-2 gap-4">
          <a-form-item label="Jenis Kelamin" name="gender">
            <a-select v-model:value="formData.gender" placeholder="Pilih jenis kelamin" size="large" class="w-full"
              :suffixIcon="h(DownOutlined, { class: 'text-orange-500' })">
              <a-select-option value="male">Laki-laki</a-select-option>
              <a-select-option value="female">Perempuan</a-select-option>
            </a-select>
          </a-form-item>

          <a-form-item label="Tanggal Lahir" name="date_of_birth">
            <a-date-picker v-model:value="formData.date_of_birth" placeholder="Pilih tanggal lahir" size="large"
              class="w-full rounded-lg" format="DD/MM/YYYY"
              :suffixIcon="h(CalendarOutlined, { class: 'text-orange-500' })" />
          </a-form-item>
        </div>

        <a-form-item label="Email" name="email">
          <a-input v-model:value="formData.email" type="email" placeholder="Masukkan email" size="large"
            class="rounded-lg" />
        </a-form-item>

        <a-form-item label="No. Handphone" name="phone">
          <a-input v-model:value="formData.phone" placeholder="Masukkan nomor handphone" size="large"
            class="rounded-lg" />
        </a-form-item>

        <a-form-item label="Alamat" name="address">
          <a-textarea v-model:value="formData.address" placeholder="Masukkan alamat lengkap" :rows="3"
            class="rounded-lg" />
        </a-form-item>

        <div class="pt-4">
          <a-button type="primary" html-type="submit" size="large" :loading="loading" block
            :style="{ backgroundColor: '#FD5725', borderColor: '#FD5725' }">
            Simpan
          </a-button>
        </div>
      </a-form>
    </div>

    <div v-else class="p-8 text-center">
      <a-spin size="large" />
      <p class="mt-4 text-gray-500">Loading user data...</p>
    </div>
  </a-modal>
</template>