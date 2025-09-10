import { defineStore } from 'pinia'
import { ref, computed } from 'vue'
import { useRouter } from 'vue-router'
import { message } from 'ant-design-vue'
import { useAuthLogin, useAuthRegister } from '@/services/auth/auth.service'
import type { RegistrationForm } from '@/types/auth'

export interface AuthUser {
  id: string
  email: string
  name: string
  role: 'admin' | 'user'
  avatar?: string
}

export const useAuthStore = defineStore('auth', () => {
  // State
  const user = ref<AuthUser | null>(null)
  const token = ref<string | null>(localStorage.getItem('bullion_token'))
  const isLoading = ref(false)
  const loginError = ref<string | null>(null)
  const registerError = ref<string | null>(null)

  // Computed
  const isAuthenticated = computed(() => !!token.value && !!user.value)
  const isAdmin = computed(() => user.value?.role === 'admin')
  const userDisplayName = computed(() => user.value?.name || user.value?.email || 'User')

  // Actions
  const setToken = (newToken: string) => {
    token.value = newToken
    localStorage.setItem('bullion_token', newToken)
  }

  const setUser = (userData: AuthUser) => {
    user.value = userData
  }

  const clearAuth = () => {
    user.value = null
    token.value = null
    localStorage.removeItem('bullion_token')
  }

  const login = async (credentials: { email: string; password: string }) => {
    isLoading.value = true
    loginError.value = null

    try {
      // Hash password
      const hashedPassword = await hashPassword(credentials.password)

      const loginMutation = useAuthLogin()
      const response = await loginMutation.mutateAsync({
        email: credentials.email,
        password: hashedPassword
      })

      if (response?.data?.token) {
        setToken(response.data.token)

        // Set user data from response or create default admin user
        const userData: AuthUser = {
          id: response.data.user?.id || '1',
          email: credentials.email,
          name: response.data.user?.name || 'Admin User',
          role: 'admin',
          avatar: response.data.user?.avatar
        }
        setUser(userData)

        message.success('Login berhasil!')
        return { success: true, user: userData }
      } else {
        throw new Error('Invalid response from server')
      }
    } catch (error: any) {
      loginError.value = error.message || 'Login failed'
      message.error(loginError.value)
      return { success: false, error: loginError.value }
    } finally {
      isLoading.value = false
    }
  }

  const register = async (userData: RegistrationForm) => {
    isLoading.value = true
    registerError.value = null

    try {
      const registerMutation = useAuthRegister()

      const payload = {
        first_name: userData.firstName,
        last_name: userData.lastName,
        gender: userData.gender,
        date_of_birth: userData.birthDate?.format?.('YYYY-MM-DD') || (typeof userData.birthDate === 'string' ? userData.birthDate : ''),
        email: userData.email,
        phone: userData.phone,
        address: userData.address,
        photo: userData.profilePhoto,
        password: userData.password
      }

      const response = await registerMutation.mutateAsync(payload)

      message.success('Pendaftaran berhasil! Silakan cek email untuk verifikasi.')
      return { success: true, data: response }

    } catch (error: any) {
      registerError.value = error.message || 'Registration failed'
      message.error(registerError.value)
      return { success: false, error: registerError.value }
    } finally {
      isLoading.value = false
    }
  }

  const logout = () => {
    clearAuth()
    message.success('Logout berhasil!')

    // Redirect to login page
    const router = useRouter()
    router.push('/login')
  }

  const checkAuthStatus = () => {
    const storedToken = localStorage.getItem('bullion_token')
    if (storedToken) {
      token.value = storedToken
      // You might want to validate the token with the server here
      // For now, we'll assume it's valid and set a default user
      if (!user.value) {
        setUser({
          id: '1',
          email: 'admin@example.com',
          name: 'Admin User',
          role: 'admin'
        })
      }
    }
  }

  const initializeAuth = () => {
    checkAuthStatus()
  }

  // Helper function to hash password
  const hashPassword = async (password: string): Promise<string> => {
    const encoder = new TextEncoder()
    const data = encoder.encode(password)
    const hashBuffer = await crypto.subtle.digest('SHA-256', data)
    return Array.from(new Uint8Array(hashBuffer))
      .map(b => b.toString(16).padStart(2, '0'))
      .join('')
  }

  return {
    // State
    user,
    token,
    isLoading,
    loginError,
    registerError,

    // Computed
    isAuthenticated,
    isAdmin,
    userDisplayName,

    // Actions
    login,
    register,
    logout,
    setToken,
    setUser,
    clearAuth,
    checkAuthStatus,
    initializeAuth
  }
})
