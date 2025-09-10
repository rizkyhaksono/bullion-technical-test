// Export all Pinia stores
export { useAuthStore } from './auth'
export { useUserStore } from './user'
export { useAppStore } from './app'

// Re-export types for convenience
export type { AuthUser } from './auth'
export type { PaginationState, UserFilters } from './user'
export type { Theme, Language, AppNotification, BreadcrumbItem } from './app'
