export type Item = {
  id: string
  name: string
  description?: string
}

const jsonHeaders = { 'Content-Type': 'application/json' }

export async function getItems(): Promise<Item[]> {
  const res = await fetch('/api/items')
  if (!res.ok) throw new Error(`Failed to fetch items: ${res.status}`)
  return res.json()
}

export async function createItem(payload: { name: string; description?: string }): Promise<Item> {
  const res = await fetch('/api/items', {
    method: 'POST',
    headers: jsonHeaders,
    body: JSON.stringify(payload)
  })
  if (!res.ok) throw new Error(`Failed to create item: ${res.status}`)
  return res.json()
}

export async function deleteItem(id: string): Promise<void> {
  const res = await fetch(`/api/items/${encodeURIComponent(id)}`, {
    method: 'DELETE'
  })
  if (!res.ok) throw new Error(`Failed to delete item: ${res.status}`)
}
