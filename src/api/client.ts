export type ItemPayload = { text: string };
export type Item = { id: string; text: string };

const handleResp = async (resp: Response) => {
  const text = await resp.text();
  const json = text ? JSON.parse(text) : null;
  if (!resp.ok) throw new Error(json?.message || resp.statusText);
  return json;
};

export async function getItems(): Promise<Item[]> {
  const resp = await fetch('/api/items');
  return handleResp(resp);
}

export async function createItem(payload: ItemPayload): Promise<Item> {
  const resp = await fetch('/api/items', {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify(payload)
  });
  return handleResp(resp);
}

export async function deleteItem(id: string): Promise<void> {
  const resp = await fetch(`/api/items/${encodeURIComponent(id)}`, {
    method: 'DELETE'
  });
  await handleResp(resp);
}
