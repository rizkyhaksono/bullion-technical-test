import { getCookie } from '@/utils/cookies'

export const BASE_API = import.meta.env.VITE_BASE_API

export const baseHeaders = () => {
  const token = getCookie('bullion_token')
  return {
    "Content-Type": "application/json",
    "Accept": "application/json",
    ...(token && { "Authorization": `Bearer ${token}` })
  }
}