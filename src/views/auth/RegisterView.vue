<script setup lang="ts">
import { ref, reactive, h } from 'vue'
import { useRouter } from 'vue-router'
import { message } from 'ant-design-vue'
import type { UploadProps, FormInstance } from 'ant-design-vue'
import dayjs from 'dayjs'
import {
  CalendarOutlined,
  DownOutlined,
  EyeOutlined,
  EyeInvisibleOutlined,
  CloudUploadOutlined
} from '@ant-design/icons-vue'
import { useAuthStore } from '@/stores/auth'
import type { RegistrationForm } from '@/types/auth'
import type { Rule } from 'ant-design-vue/es/form'

const router = useRouter()
const authStore = useAuthStore()
const formRef = ref<FormInstance>()

const form = reactive<RegistrationForm>({
  firstName: '',
  lastName: '',
  gender: 'male',
  birthDate: null,
  email: '',
  phone: '',
  address: '',
  password: '',
  confirmPassword: '',
  profilePhoto: ''
})

const fileList = ref<UploadProps['fileList']>([])
const imageUrl = ref<string>('')
const selectedFile = ref<File | null>(null)

const rules: Record<string, Rule[]> = {
  firstName: [
    { required: true, message: 'Nama depan wajib diisi', trigger: 'blur' },
    { min: 2, message: 'Nama depan minimal 2 karakter', trigger: 'blur' }
  ],
  lastName: [
    { required: true, message: 'Nama belakang wajib diisi', trigger: 'blur' },
    { min: 2, message: 'Nama belakang minimal 2 karakter', trigger: 'blur' }
  ],
  gender: [
    { required: true, message: 'Jenis kelamin wajib dipilih', trigger: 'change' }
  ],
  birthDate: [
    { required: true, message: 'Tanggal lahir wajib diisi', trigger: 'change' },
    {
      validator: async (_rule, value) => {
        if (value) {
          const age = dayjs().diff(value, 'year')
          if (age < 17 || age > 100) {
            throw new Error('Usia harus antara 17-100 tahun')
          }
        }
      },
      trigger: 'change'
    }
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
    { required: true, message: 'Password wajib diisi', trigger: 'blur' },
    {
      pattern: /^(?=.*[a-z])(?=.*\d)[A-Za-z\d]{7,}$/,
      message: 'Password harus mengandung huruf kecil, dan angka',
      trigger: 'blur'
    }
  ],
  confirmPassword: [
    { required: true, message: 'Konfirmasi password wajib diisi', trigger: 'blur' },
    {
      validator: async (_rule, value) => {
        if (value && value !== form.password) {
          throw new Error('Password tidak cocok')
        }
      },
      trigger: 'blur'
    }
  ]
}

const beforeUpload = (file: File) => {
  const isValidType = ['image/jpeg', 'image/png', 'image/gif', 'image/webp'].includes(file.type)
  if (!isValidType) {
    message.error('Format file harus JPG, PNG, GIF, atau WebP!')
    return false
  }

  const isLt10M = file.size / 1024 / 1024 < 10
  if (!isLt10M) {
    message.error('Ukuran file maksimal 10MB!')
    return false
  }
  return true
}

const handlePhotoChange = (info: any) => {
  if (info.file) {
    const file = info.file.originFileObj || info.file

    selectedFile.value = file
    form.profilePhoto = file

    const reader = new FileReader()
    reader.addEventListener('load', () => {
      imageUrl.value = reader.result as string
    })
    reader.readAsDataURL(file)
  }
}

const handleSubmit = async (values: any) => {
  try {
    const result = await authStore.register({
      firstName: values.firstName,
      lastName: values.lastName,
      gender: values.gender,
      birthDate: values.birthDate,
      email: values.email,
      phone: values.phone,
      address: values.address,
      password: values.password,
      confirmPassword: values.confirmPassword,
      profilePhoto: selectedFile.value || (typeof form.profilePhoto === 'string' ? form.profilePhoto : '')
    })

    if (result.success) {
      router.push('/login')
    }
  } catch (error: any) {
    message.error(error.message || 'Terjadi kesalahan saat mendaftar')
  }
}

const handleFinishFailed = (errorInfo: any) => {
  console.log('Form validation failed:', errorInfo)
  message.error('Mohon lengkapi semua field yang diperlukan')
}
</script>

<template>
  <div class="min-h-screen flex">
    <div class="hidden lg:flex lg:w-1/2 bg-[#2E74B2] relative overflow-hidden">
      <div class="absolute">
        <img src="/src/assets/logomark-bei-white 1.png" alt="Logo Mark Bei" draggable="false" />
      </div>
      <div class="relative z-10 flex flex-col justify-start items-start p-10 text-white w-full">
        <img src="/src/assets/logo-bei-white 1.png" alt="Bullion Ecosystem" class="h-12 w-auto" draggable="false" />
      </div>
    </div>

    <div class="w-full lg:w-1/2 flex items-center justify-center p-6 lg:p-8 bg-white">
      <div class="w-full max-w-md">
        <div class="text-start mb-8">
          <h2 class="text-3xl font-bold text-gray-900 mb-2">Daftar</h2>
        </div>

        <a-form ref="formRef" :model="form" :rules="rules" layout="vertical" @finish="handleSubmit"
          @finish-failed="handleFinishFailed">
          <!-- Name Fields Row -->
          <a-row :gutter="16">
            <a-col :span="12">
              <a-form-item label="Nama Depan" name="firstName">
                <a-input v-model:value="form.firstName" placeholder="Masukkan nama depan" size="large" />
              </a-form-item>
            </a-col>
            <a-col :span="12">
              <a-form-item label="Nama Belakang" name="lastName">
                <a-input v-model:value="form.lastName" placeholder="Masukkan nama belakang" size="large" />
              </a-form-item>
            </a-col>
          </a-row>

          <!-- Gender and Birth Date Row -->
          <a-row :gutter="16">
            <a-col :span="12">
              <a-form-item label="Jenis Kelamin" name="gender">
                <a-select v-model:value="form.gender" placeholder="Pilih jenis kelamin" size="large"
                  :suffix-icon="h(DownOutlined)">
                  <a-select-option value="male">Laki-laki</a-select-option>
                  <a-select-option value="female">Perempuan</a-select-option>
                </a-select>
              </a-form-item>
            </a-col>
            <a-col :span="12">
              <a-form-item label="Tanggal Lahir" name="birthDate">
                <a-date-picker v-model:value="form.birthDate" placeholder="Masukkan tanggal lahir" size="large"
                  style="width: 100%" :suffix-icon="h(CalendarOutlined)" />
              </a-form-item>
            </a-col>
          </a-row>

          <!-- Email Field -->
          <a-form-item label="Email" name="email">
            <a-input v-model:value="form.email" type="email" placeholder="Masukkan email" size="large" />
          </a-form-item>

          <!-- Phone Number Field -->
          <a-form-item label="No. Handphone" name="phone">
            <a-input v-model:value="form.phone" placeholder="Masukkan no handphone" size="large" />
          </a-form-item>

          <!-- Address Field -->
          <a-form-item label="Alamat" name="address">
            <a-textarea v-model:value="form.address" placeholder="Masukkan alamat" :rows="3" />
          </a-form-item>

          <!-- Password Fields Row -->
          <a-row :gutter="16">
            <a-col :span="12">
              <a-form-item label="Password" name="password">
                <a-input-password v-model:value="form.password" placeholder="Masukkan password" size="large"
                  :icon-render="(visible: boolean) => visible ? h(EyeOutlined) : h(EyeInvisibleOutlined)" />
              </a-form-item>
            </a-col>
            <a-col :span="12">
              <a-form-item label="Konfirmasi Password" name="confirmPassword">
                <a-input-password v-model:value="form.confirmPassword" placeholder="Konfirmasi password" size="large"
                  :icon-render="(visible: boolean) => visible ? h(EyeOutlined) : h(EyeInvisibleOutlined)" />
              </a-form-item>
            </a-col>
          </a-row>

          <!-- Profile Photo Field -->
          <a-form-item label="Foto Profil" name="profilePhoto">
            <a-upload v-model:file-list="fileList" name="profilePhoto" list-type="picture-card" class="upload-photo"
              :show-upload-list="false" :before-upload="beforeUpload" @change="handlePhotoChange">
              <div v-if="imageUrl">
                <img :src="imageUrl" alt="avatar" style="width: 100%" />
              </div>
              <div v-else class="upload-placeholder">
                <cloud-upload-outlined />
                <div style="margin-top: 8px">Pilih foto profil</div>
              </div>
            </a-upload>
            <p class="text-xs text-gray-500 mt-2">PNG, JPG, GIF hingga 10MB</p>
          </a-form-item>

          <!-- Submit Button -->
          <a-form-item class="mb-0">
            <a-button type="primary" html-type="submit" size="large" block :loading="authStore.isLoading" :style="{
              backgroundColor: '#2E74B2',
              borderColor: '#2E74B2',
            }">
              {{ authStore.isLoading ? 'Mendaftarkan...' : 'Tambah' }}
            </a-button>
          </a-form-item>

          <!-- Login Link -->
          <div class="text-center mt-6">
            <span class="text-gray-600">Sudah punya akun? </span>
            <router-link to="/login" class="text-blue-600 hover:text-blue-500 font-medium">
              Masuk di sini
            </router-link>
          </div>
        </a-form>
      </div>
    </div>
  </div>
</template>
