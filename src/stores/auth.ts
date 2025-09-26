import { defineStore } from 'pinia'
import { ref, computed } from 'vue'
import { message } from 'ant-design-vue'
import { authLogin, authRegister } from '@/services/auth/auth.service'
import type { RegistrationForm } from '@/types/auth'
import { getCookie, setCookie, removeCookie } from '@/utils/cookies'

export interface AuthUser {
  id: string
  email: string
  name: string
  role: 'admin' | 'user'
  avatar?: string
}

export const useAuthStore = defineStore('auth', () => {
  const user = ref<AuthUser | null>(null)
  const token = ref<string | null>(getCookie('bullion_token'))
  const isLoading = ref(false)
  const loginError = ref<string | null>(null)
  const registerError = ref<string | null>(null)

  const isAuthenticated = computed(() => !!token.value && !!user.value)
  const isAdmin = computed(() => user.value?.role === 'admin')
  const userDisplayName = computed(() => user.value?.name || user.value?.email || 'User')

  const setToken = (newToken: string) => {
    token.value = newToken
    setCookie('bullion_token', newToken, {
      expires: 7, // 7 days
      secure: window.location.protocol === 'https:',
      sameSite: 'lax'
    })
  }

  const setUser = (userData: AuthUser) => {
    user.value = userData
  }

  const clearAuth = () => {
    user.value = null
    token.value = null
    removeCookie('bullion_token')
  }

  const login = async (credentials: { email: string; password: string }) => {
    isLoading.value = true
    loginError.value = null

    try {
      const hashedPassword = await hashPassword(credentials.password)
      const response = await authLogin({
        email: credentials.email,
        password: hashedPassword
      })

      if (response?.data?.token) {
        setToken(response.data.token)
        const userData: AuthUser = {
          id: response.data.user?.id,
          email: credentials.email,
          name: response.data.user?.name,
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
      const hashedPassword = await hashPassword(userData.password)
      const formData = new FormData()
      formData.append('first_name', userData.firstName)
      formData.append('last_name', userData.lastName)
      formData.append('gender', userData.gender)
      formData.append('date_of_birth', (() => {
        const bd = userData.birthDate as any
        if (!bd) return ''
        if (typeof bd === 'string') return new Date(bd).toISOString()
        if (bd instanceof Date) return bd.toISOString()
        if (typeof bd.toISOString === 'function') return bd.toISOString()
        if (typeof bd.format === 'function') {
          return bd.toISOString?.() ?? bd.format('YYYY-MM-DDTHH:mm:ss.SSS[Z]')
        }
        return ''
      })())
      formData.append('email', userData.email)
      formData.append('phone', userData.phone)
      formData.append('address', userData.address)
      if (userData.profilePhoto) {
        if (userData.profilePhoto instanceof File) {
          formData.append('photo', userData.profilePhoto, userData.profilePhoto.name)
        } else if (typeof userData.profilePhoto === 'string' && userData.profilePhoto.startsWith('data:')) {
          const response = await fetch(userData.profilePhoto)
          const blob = await response.blob()
          formData.append('photo', blob, 'profile.png')
        }
      }
      formData.append('password', hashedPassword)
      const response = await authRegister(formData)
      message.success('Pendaftaran berhasil! Silakan login.')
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
    window.location.href = '/login'
  }

  const checkAuthStatus = () => {
    const storedToken = getCookie('bullion_token')
    if (storedToken) token.value = storedToken
  }

  const initializeAuth = () => {
    checkAuthStatus()
  }

  const hashPassword = async (password: string): Promise<string> => {
    const encoder = new TextEncoder()
    const data = encoder.encode(password)
    const hashBuffer = await crypto.subtle.digest('SHA-256', data)
    return Array.from(new Uint8Array(hashBuffer))
      .map(b => b.toString(16).padStart(2, '0'))
      .join('')
  }

  return {
    user,
    token,
    isLoading,
    loginError,
    registerError,

    isAuthenticated,
    isAdmin,
    userDisplayName,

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
