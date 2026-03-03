export async function getJSON<T = any>(path: string): Promise<T> {
  const res = await fetch(path, {
    headers: { 'Accept': 'application/json' }
  })
  if (!res.ok) {
    const text = await res.text().catch(() => '')
    throw new Error(`Request failed (${res.status}) ${text}`)
  }
  return res.json()
}
