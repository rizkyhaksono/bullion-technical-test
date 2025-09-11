import { defineStore } from 'pinia'
import { ref } from 'vue'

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
  const pageTitle = ref('Bullion Ecosystem')

  const setPageTitle = (title: string) => {
    pageTitle.value = title
    document.title = `${title} - Bullion Ecosystem`
  }

  return {
    pageTitle,
    setPageTitle,
  }
})
