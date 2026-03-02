export async function fetchJSON<T>(input: RequestInfo, init?: RequestInit): Promise<T> {
  const res = await fetch(input, init)
  if (!res.ok) {
    const text = await res.text().catch(() => '')
    throw new Error(text || res.statusText || 'Network error')
  }
  return res.json()
}

export type UserDTO = {
  id: string
  name: string
  email?: string
}

export async function getUsers(): Promise<UserDTO[]> {
  // GET /api/users
  return fetchJSON<UserDTO[]>('/api/users')
}
