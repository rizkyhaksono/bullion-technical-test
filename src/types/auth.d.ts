import type { Dayjs } from "dayjs"

export interface RegistrationForm {
  firstName: string
  lastName: string
  gender: string
  birthDate: Dayjs | null
  email: string
  phone: string
  address: string
  password: string
  confirmPassword: string
  profilePhoto: string | File
}

export interface LoginForm {
  email: string
  password: string
  remember: boolean
}