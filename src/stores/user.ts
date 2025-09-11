import { defineStore } from 'pinia'
import { ref, computed } from 'vue'
import { message } from 'ant-design-vue'
import {
  adminGetUsers,
  adminGetUserById,
  adminUpdateUser,
  adminDeleteUser
} from '@/services/admin/user.service'
import type { User } from '@/types/user'

export interface PaginationState {
  current: number
  pageSize: number
  total: number
}

export interface UserFilters {
  search?: string
  status?: string
  gender?: string
  dateRange?: [string, string]
}

export const useUserStore = defineStore('users', () => {
  const users = ref<User[]>([])
  const selectedUser = ref<User | null>(null)
  const isLoading = ref(false)
  const error = ref<string | null>(null)

  const pagination = ref<PaginationState>({
    current: 1,
    pageSize: 3,
    total: 0
  })

  const filters = ref<UserFilters>({})

  const detailModalVisible = ref(false)
  const editModalVisible = ref(false)
  const deleteModalVisible = ref(false)
  const createModalVisible = ref(false)

  const selectedKeys = ref<string[]>(['dashboard'])

  const filteredUsers = computed(() => {
    let result = users.value
    if (filters.value.search) {
      const searchTerm = filters.value.search.toLowerCase()
      result = result.filter(user =>
        user.name.toLowerCase().includes(searchTerm) ||
        user.email.toLowerCase().includes(searchTerm) ||
        user.account_id.toLowerCase().includes(searchTerm)
      )
    }
    if (filters.value.status) result = result.filter(user => user.status === filters.value.status)
    if (filters.value.gender) result = result.filter(user => user.gender === filters.value.gender)
    return result
  })

  const paginatedUsers = computed(() => {
    const start = (pagination.value.current - 1) * pagination.value.pageSize
    const end = start + pagination.value.pageSize
    return filteredUsers.value.slice(start, end)
  })

  const totalFilteredUsers = computed(() => filteredUsers.value.length)

  const fetchUsers = async (page: number = 1, size: number = 10) => {
    isLoading.value = true
    error.value = null
    try {
      const offset = (page - 1) * size
      const response = await adminGetUsers(offset, size)
      if (response?.data?.err_message === "akses ditolak") {
        window.location.href = '/user/dashboard'
        return message.error("Akses ditolak. Silakan login kembali.")
      }
      if (response?.data) {
        const transformedUsers = response.data.map((user: any, index: number) => ({
          _id: user._id || `user-${index}`,
          account_id: user.account_id || `${20000 + index}`,
          first_name: user.first_name || '',
          last_name: user.last_name || '',
          name: `${user.first_name || ''} ${user.last_name || ''}`.trim() || user.name || 'Unknown',
          email: user.email || '',
          phone: user.phone || '',
          address: user.address || '',
          gender: user.gender || 'male',
          date_of_birth: user.date_of_birth || '',
          photo: user.photo || '',
          status: user.status || 'registered',
          created_at: user.created_at || '',
          updated_at: user.updated_at || ''
        }))
        users.value = transformedUsers
        pagination.value.total = response.total || transformedUsers.length
        pagination.value.current = page
        pagination.value.pageSize = size
      }
    } catch (err: any) {
      error.value = err.message || 'Failed to fetch users'
      message.error(error.value)
    } finally {
      isLoading.value = false
    }
  }

  const fetchUserById = async (id: string) => {
    isLoading.value = true
    error.value = null
    try {
      const response = await adminGetUserById(id)
      if (response?.data) {
        const user = response.data
        selectedUser.value = {
          _id: user.id,
          account_id: user.account_id,
          first_name: user.first_name,
          last_name: user.last_name,
          name: `${user.first_name} ${user.last_name}`.trim(),
          email: user.email,
          phone: user.phone,
          address: user.address,
          gender: user.gender,
          date_of_birth: user.date_of_birth,
          photo: user.photo,
          status: user.status,
          created_at: user.created_at,
          updated_at: user.updated_at
        }
      }
    } catch (err: any) {
      error.value = err.message || 'Failed to fetch user'
      message.error(error.value)
    } finally {
      isLoading.value = false
    }
  }

  const updateUser = async (id: string, userData: Partial<User>) => {
    isLoading.value = true
    error.value = null

    try {
      const updateData = {
        id: userData._id || id,
        first_name: userData.first_name || '',
        last_name: userData.last_name || '',
        gender: userData.gender || 'male',
        date_of_birth: userData.date_of_birth || '',
        email: userData.email || '',
        phone: userData.phone || '',
        address: userData.address || ''
      }
      await adminUpdateUser(updateData)
      const userIndex = users.value.findIndex(u => u._id === id)
      if (userIndex !== -1) users.value[userIndex] = { ...users.value[userIndex], ...userData }
      if (selectedUser.value?._id === id) selectedUser.value = { ...selectedUser.value, ...userData }
      fetchUsers(pagination.value.current, pagination.value.pageSize)
      message.success('User berhasil diupdate!')
      return { success: true }
    } catch (err: any) {
      error.value = err.message || 'Failed to update user'
      message.error(error.value)
      return { success: false, error: error.value }
    } finally {
      isLoading.value = false
    }
  }

  const deleteUser = async (id: string) => {
    isLoading.value = true
    error.value = null
    try {
      await adminDeleteUser(id)
      users.value = users.value.filter(u => u._id !== id)
      if (selectedUser.value?._id === id) selectedUser.value = null
      pagination.value.total = Math.max(0, pagination.value.total - 1)
      fetchUsers(pagination.value.current, pagination.value.pageSize)
      message.success('User berhasil dihapus!')
      return { success: true }
    } catch (err: any) {
      error.value = err.message || 'Failed to delete user'
      message.error(error.value)
      return { success: false, error: error.value }
    } finally {
      isLoading.value = false
    }
  }

  const setSelectedUser = (user: User | null) => {
    selectedUser.value = user
  }

  const setPagination = (newPagination: Partial<PaginationState>) => {
    pagination.value = { ...pagination.value, ...newPagination }
  }

  const setFilters = (newFilters: Partial<UserFilters>) => {
    filters.value = { ...filters.value, ...newFilters }
    pagination.value.current = 1
  }

  const clearFilters = () => {
    filters.value = {}
    pagination.value.current = 1
  }

  const openDetailModal = (user: User) => {
    selectedUser.value = user
    detailModalVisible.value = true
  }

  const closeDetailModal = () => {
    detailModalVisible.value = false
    selectedUser.value = null
  }

  const openEditModal = (user: User) => {
    selectedUser.value = user
    editModalVisible.value = true
  }

  const closeEditModal = () => {
    editModalVisible.value = false
    selectedUser.value = null
  }

  const openDeleteModal = (user: User) => {
    selectedUser.value = user
    deleteModalVisible.value = true
  }

  const closeDeleteModal = () => {
    deleteModalVisible.value = false
    selectedUser.value = null
  }

  const openCreateModal = () => {
    selectedUser.value = null
    createModalVisible.value = true
  }

  const closeCreateModal = () => {
    createModalVisible.value = false
    selectedUser.value = null
  }

  const editFromDetail = (user: User) => {
    closeDetailModal()
    openEditModal(user)
  }

  const initialize = () => {
    fetchUsers(pagination.value.current, pagination.value.pageSize)
  }

  return {
    users,
    selectedUser,
    loading: isLoading,
    error,
    pagination,
    filters,
    detailModalVisible,
    editModalVisible,
    deleteModalVisible,
    createModalVisible,
    selectedKeys,

    filteredUsers,
    paginatedUsers,
    totalFilteredUsers,

    fetchUsers,
    fetchUserById,
    updateUser,
    deleteUser,
    setSelectedUser,
    setPagination,
    setFilters,
    clearFilters,

    openDetailModal,
    closeDetailModal,
    openEditModal,
    closeEditModal,
    openDeleteModal,
    closeDeleteModal,
    openCreateModal,
    closeCreateModal,
    editFromDetail,

    initialize
  }
})
