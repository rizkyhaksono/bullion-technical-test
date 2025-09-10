import { QueryClient } from "@tanstack/vue-query"

export const BASE_API = import.meta.env.VITE_BASE_API

export const baseHeaders = () => {
  const token = localStorage.getItem('bullion_token')
  return {
    "Content-Type": "application/json",
    "Accept": "application/json",
    ...(token && { "Authorization": `Bearer ${token}` })
  }
}

export const query = new QueryClient()