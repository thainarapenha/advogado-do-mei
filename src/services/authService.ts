import { api } from "./api"
import { setToken, removeToken } from "./authStorage"

export interface Customer {
  id: number
  name: string
  email: string
  created_at: string
  updated_at: string
}

interface AuthResponse {
  token: string
  customer: Customer
}

interface LoginData {
  email: string
  password: string
}

interface RegisterData {
  name: string
  email: string
  password: string
}

export const login = async (data: LoginData) => {
  const response = await api<AuthResponse>("/customers/login", {
    method: "POST",
    body: JSON.stringify(data),
  })

  setToken(response.token)

  return response.customer
}

export const register = async (data: RegisterData) => {
  const response = await api<AuthResponse>("/customers/register", {
    method: "POST",
    body: JSON.stringify(data),
  })

  setToken(response.token)

  return response.customer
}

export const logout = () => {
  removeToken()
}
