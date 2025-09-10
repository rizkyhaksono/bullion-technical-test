import { defineStore } from 'pinia'
import { ref, computed } from 'vue'

export type Theme = 'light' | 'dark' | 'auto'
export type Language = 'en' | 'id'

export interface AppNotification {
  id: string
  type: 'success' | 'error' | 'warning' | 'info'
  title: string
  message?: string
  duration?: number
  timestamp: Date
}

export interface BreadcrumbItem {
  label: string
  path?: string
  icon?: string
}

export const useAppStore = defineStore('app', () => {
  // State
  const theme = ref<Theme>('light')
  const language = ref<Language>('id')
  const sidebarCollapsed = ref(false)
  const notifications = ref<AppNotification[]>([])
  const breadcrumbs = ref<BreadcrumbItem[]>([])
  const pageTitle = ref('Bullion Ecosystem')
  const isLoading = ref(false)
  const globalError = ref<string | null>(null)

  // UI State
  const mobileMenuOpen = ref(false)
  const searchModalOpen = ref(false)
  const settingsModalOpen = ref(false)

  // Computed
  const isDarkMode = computed(() => {
    if (theme.value === 'auto') {
      return window.matchMedia('(prefers-color-scheme: dark)').matches
    }
    return theme.value === 'dark'
  })

  const unreadNotifications = computed(() =>
    notifications.value.filter(n => !n.timestamp)
  )

  const notificationCount = computed(() => unreadNotifications.value.length)

  // Actions
  const setTheme = (newTheme: Theme) => {
    theme.value = newTheme
    localStorage.setItem('bullion_theme', newTheme)

    // Apply theme to document
    if (newTheme === 'dark' || (newTheme === 'auto' && isDarkMode.value)) {
      document.documentElement.classList.add('dark')
    } else {
      document.documentElement.classList.remove('dark')
    }
  }

  const setLanguage = (newLanguage: Language) => {
    language.value = newLanguage
    localStorage.setItem('bullion_language', newLanguage)
    // Here you would typically update i18n locale
  }

  const toggleSidebar = () => {
    sidebarCollapsed.value = !sidebarCollapsed.value
    localStorage.setItem('bullion_sidebar_collapsed', String(sidebarCollapsed.value))
  }

  const setSidebarCollapsed = (collapsed: boolean) => {
    sidebarCollapsed.value = collapsed
    localStorage.setItem('bullion_sidebar_collapsed', String(collapsed))
  }

  const toggleMobileMenu = () => {
    mobileMenuOpen.value = !mobileMenuOpen.value
  }

  const setMobileMenuOpen = (open: boolean) => {
    mobileMenuOpen.value = open
  }

  const addNotification = (notification: Omit<AppNotification, 'id' | 'timestamp'>) => {
    const newNotification: AppNotification = {
      ...notification,
      id: Date.now().toString(),
      timestamp: new Date(),
      duration: notification.duration || 5000
    }

    notifications.value.unshift(newNotification)

    // Auto remove after duration
    if (newNotification.duration && newNotification.duration > 0) {
      setTimeout(() => {
        removeNotification(newNotification.id)
      }, newNotification.duration)
    }
  }

  const removeNotification = (id: string) => {
    const index = notifications.value.findIndex(n => n.id === id)
    if (index > -1) {
      notifications.value.splice(index, 1)
    }
  }

  const clearNotifications = () => {
    notifications.value = []
  }

  const setBreadcrumbs = (items: BreadcrumbItem[]) => {
    breadcrumbs.value = items
  }

  const addBreadcrumb = (item: BreadcrumbItem) => {
    breadcrumbs.value.push(item)
  }

  const setPageTitle = (title: string) => {
    pageTitle.value = title
    document.title = `${title} - Bullion Ecosystem`
  }

  const setLoading = (loading: boolean) => {
    isLoading.value = loading
  }

  const setGlobalError = (error: string | null) => {
    globalError.value = error
  }

  const openSearchModal = () => {
    searchModalOpen.value = true
  }

  const closeSearchModal = () => {
    searchModalOpen.value = false
  }

  const openSettingsModal = () => {
    settingsModalOpen.value = true
  }

  const closeSettingsModal = () => {
    settingsModalOpen.value = false
  }

  // Initialize app settings from localStorage
  const initializeApp = () => {
    // Load theme
    const savedTheme = localStorage.getItem('bullion_theme') as Theme
    if (savedTheme && ['light', 'dark', 'auto'].includes(savedTheme)) {
      setTheme(savedTheme)
    }

    // Load language
    const savedLanguage = localStorage.getItem('bullion_language') as Language
    if (savedLanguage && ['en', 'id'].includes(savedLanguage)) {
      setLanguage(savedLanguage)
    }

    // Load sidebar state
    const savedSidebarState = localStorage.getItem('bullion_sidebar_collapsed')
    if (savedSidebarState !== null) {
      setSidebarCollapsed(savedSidebarState === 'true')
    }
  }

  // Reset app state (useful for logout)
  const resetAppState = () => {
    notifications.value = []
    breadcrumbs.value = []
    pageTitle.value = 'Bullion Ecosystem'
    globalError.value = null
    mobileMenuOpen.value = false
    searchModalOpen.value = false
    settingsModalOpen.value = false
  }

  return {
    // State
    theme,
    language,
    sidebarCollapsed,
    notifications,
    breadcrumbs,
    pageTitle,
    isLoading,
    globalError,
    mobileMenuOpen,
    searchModalOpen,
    settingsModalOpen,

    // Computed
    isDarkMode,
    unreadNotifications,
    notificationCount,

    // Actions
    setTheme,
    setLanguage,
    toggleSidebar,
    setSidebarCollapsed,
    toggleMobileMenu,
    setMobileMenuOpen,
    addNotification,
    removeNotification,
    clearNotifications,
    setBreadcrumbs,
    addBreadcrumb,
    setPageTitle,
    setLoading,
    setGlobalError,
    openSearchModal,
    closeSearchModal,
    openSettingsModal,
    closeSettingsModal,
    initializeApp,
    resetAppState
  }
})
