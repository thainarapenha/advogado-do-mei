import { api } from "./api"
import type { Customer } from "./authService"

export const getCurrentCustomer = () => {
  return api<Customer>("/customers/me")
}
