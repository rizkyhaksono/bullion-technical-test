<script setup lang="ts">
import { ref, reactive, h } from 'vue'
import { useRouter } from 'vue-router'
import { message } from 'ant-design-vue'
import type { Rule } from 'ant-design-vue/es/form'
import type { FormInstance } from 'ant-design-vue'
import {
  EyeOutlined,
  EyeInvisibleOutlined
} from '@ant-design/icons-vue'
import { useAuthStore } from '@/stores/auth'
import type { LoginForm } from '@/types/auth'

const router = useRouter()
const authStore = useAuthStore()
const formRef = ref<FormInstance>()

const form = reactive<LoginForm>({
  email: '',
  password: '',
  remember: false
})

const rules: Record<string, Rule[]> = {
  email: [
    { required: true, message: 'Email wajib diisi', trigger: 'blur' },
    { type: 'email', message: 'Format email tidak valid', trigger: 'blur' }
  ],
  password: [
    { required: true, message: 'Password wajib diisi', trigger: 'blur' }
  ]
}

const handleSubmit = async (values: any) => {
  try {
    const result = await authStore.login({
      email: values.email,
      password: values.password
    })

    if (result.success) {
      router.push('/admin/dashboard')
    }
  } catch (error: any) {
    message.error(error.message || 'Email atau password salah')
  }
}
</script>

<template>
  <div class="min-h-screen flex">
    <div class="hidden lg:flex lg:w-1/2 bg-[#FD5725] relative overflow-hidden">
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
          <h2 class="text-3xl font-bold text-gray-900 mb-2">Login Admin</h2>
        </div>

        <a-form ref="formRef" :model="form" :rules="rules" layout="vertical" @finish="handleSubmit">
          <!-- Email Field -->
          <a-form-item label="Email" name="email">
            <a-input v-model:value="form.email" type="email" placeholder="Masukkan email" size="large" />
          </a-form-item>

          <!-- Password Field -->
          <a-form-item label="Password" name="password">
            <a-input-password v-model:value="form.password" placeholder="Masukkan password" size="large"
              :icon-render="(visible) => visible ? h(EyeOutlined) : h(EyeInvisibleOutlined)" />
          </a-form-item>

          <!-- Remember Me and Forgot Password -->
          <div class="flex items-center justify-between mb-6">
            <a-checkbox v-model:checked="form.remember">
              Ingat saya
            </a-checkbox>
            <a href="#" class="text-orange-600 hover:text-orange-500 font-medium">
              Lupa password?
            </a>
          </div>

          <!-- Submit Button -->
          <a-form-item class="mb-0">
            <a-button type="primary" html-type="submit" size="large" block :loading="authStore.isLoading" :style="{
              backgroundColor: '#FD5725',
              borderColor: '#FD5725'
            }">
              {{ authStore.isLoading ? 'Masuk...' : 'Masuk' }}
            </a-button>
          </a-form-item>

          <!-- Register Link -->
          <div class="text-center mt-6">
            <span class="text-gray-600">Belum punya akun? </span>
            <router-link to="/" class="text-orange-600 hover:text-orange-500 font-medium">
              Daftar di sini
            </router-link>
          </div>
        </a-form>
      </div>
    </div>
  </div>
</template>