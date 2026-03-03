export type Item = {
  id: string
  name: string
}

const handleResp = async (resp: Response) => {
  if (!resp.ok) {
    const text = await resp.text()
    throw new Error(text || resp.statusText)
  }
  return resp.status !== 204 ? resp.json() : null
}

export const getItems = async (): Promise<Item[]> => {
  const resp = await fetch('/api/items')
  return handleResp(resp)
}

export const createItem = async (payload: { name: string }): Promise<Item> => {
  const resp = await fetch('/api/items', {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify(payload),
  })
  return handleResp(resp)
}

export const deleteItem = async (id: string): Promise<void> => {
  const resp = await fetch(`/api/items/${encodeURIComponent(id)}`, {
    method: 'DELETE',
  })
  return handleResp(resp)
}
