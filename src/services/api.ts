export type Item = {
  id: string
  title: string
  createdAt: string
}

const BASE = import.meta.env.VITE_API_BASE ?? ''

async function handleRes(res: Response) {
  if (!res.ok) {
    const text = await res.text().catch(() => '')
    throw new Error(text || res.statusText)
  }
  return res.json()
}

export async function getItems(): Promise<Item[]> {
  const res = await fetch(`${BASE}/api/items`)
  return handleRes(res)
}

export async function createItem(payload: { title: string }): Promise<Item> {
  const res = await fetch(`${BASE}/api/items`, {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify(payload)
  })
  return handleRes(res)
}
