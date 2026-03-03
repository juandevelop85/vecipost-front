export type Todo = {
  id: number
  title: string
  completed: boolean
}

const API_BASE = import.meta.env.VITE_API_BASE || ''

async function handleResponse<T>(res: Response): Promise<T> {
  if (!res.ok) {
    const text = await res.text()
    throw new Error(text || res.statusText)
  }
  return (await res.json()) as T
}

export async function fetchTodos(): Promise<Todo[]> {
  const res = await fetch(`${API_BASE}/api/todos`)
  return handleResponse<Todo[]>(res)
}

export async function createTodo(title: string): Promise<Todo> {
  const res = await fetch(`${API_BASE}/api/todos`, {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify({ title })
  })
  return handleResponse<Todo>(res)
}

export async function toggleTodo(id: number, completed: boolean): Promise<Todo> {
  const res = await fetch(`${API_BASE}/api/todos/${id}`, {
    method: 'PATCH',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify({ completed })
  })
  return handleResponse<Todo>(res)
}

export async function deleteTodo(id: number): Promise<void> {
  const res = await fetch(`${API_BASE}/api/todos/${id}`, { method: 'DELETE' })
  if (!res.ok) throw new Error('Failed to delete')
}
