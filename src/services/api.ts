import { getToken } from "./authStorage"

const VITE_API_URL = import.meta.env["VITE_API_URL"]

if (!VITE_API_URL) {
  throw new Error("VITE_API_URL não foi configurada.")
}

export const api = async <T>(
  endpoint: string,
  options: RequestInit = {},
): Promise<T> => {
  const headers = new Headers(options.headers)
  const token = getToken()

  headers.set("Content-Type", "application/json")

  if (token) {
    headers.set("Authorization", `Bearer ${token}`)
  }

  const response = await fetch(`${VITE_API_URL}${endpoint}`, {
    ...options,
    headers,
  })

  const data = await response.json().catch(() => null)

  if (!response.ok) {
    throw new Error(
      data?.error || data?.message || "Erro ao comunicar com a API.",
    )
  }

  return data as T
}
