export interface User {
  _id: string
  account_id: string
  first_name: string
  last_name: string
  name: string
  email: string
  phone: string
  address: string
  gender: 'male' | 'female'
  date_of_birth: string
  photo?: string
  status: 'registered' | 'active' | 'inactive'
  created_at: string
  updated_at?: string
}

export interface UserDetailModalProps {
  visible: boolean
  user: User | null
  onClose: () => void
}

export interface UserEditModalProps {
  visible: boolean
  user: User | null
  onClose: () => void
  onSave: (userData: Partial<User>) => Promise<void>
}

export interface UserDeleteModalProps {
  visible: boolean
  user: User | null
  onClose: () => void
  onConfirm: (userId: string) => Promise<void>
}

export interface UserFormData {
  first_name: string
  last_name: string
  name?: string
  email: string
  phone: string
  address: string
  gender: 'male' | 'female'
  date_of_birth: string
  password?: string
  confirm_password?: string
  photo?: string
}
