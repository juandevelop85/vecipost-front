import React, { useEffect, useState } from 'react'
import { getItems, createItem, deleteItem } from '../services/api'

export type Item = {
  id: string
  name: string
}

export default function ItemsList(): JSX.Element {
  const [items, setItems] = useState<Item[]>([])
  const [loading, setLoading] = useState<boolean>(true)
  const [error, setError] = useState<string | null>(null)
  const [newName, setNewName] = useState<string>('')

  const load = async () => {
    setLoading(true)
    setError(null)
    try {
      const data = await getItems()
      setItems(data)
    } catch (err: any) {
      setError(err?.message || 'Failed to load items')
    } finally {
      setLoading(false)
    }
  }

  useEffect(() => {
    load()
  }, [])

  const onCreate = async (e?: React.FormEvent) => {
    e?.preventDefault()
    if (!newName.trim()) return
    try {
      const created = await createItem({ name: newName })
      setItems((s) => [created, ...s])
      setNewName('')
    } catch (err: any) {
      setError(err?.message || 'Failed to create item')
    }
  }

  const onDelete = async (id: string) => {
    if (!confirm('Delete this item?')) return
    try {
      await deleteItem(id)
      setItems((s) => s.filter((it) => it.id !== id))
    } catch (err: any) {
      setError(err?.message || 'Failed to delete item')
    }
  }

  return (
    <section className="items">
      <form onSubmit={onCreate} className="create-form">
        <input
          value={newName}
          onChange={(e) => setNewName(e.target.value)}
          placeholder="New item name"
          aria-label="New item name"
        />
        <button type="submit">Create</button>
      </form>

      {loading && <p>Loading...</p>}
      {error && <div className="error">{error}</div>}

      {!loading && !items.length && <p>No items yet.</p>}

      <ul className="items-list">
        {items.map((it) => (
          <li key={it.id}>
            <span>{it.name}</span>
            <div className="actions">
              <button onClick={() => onDelete(it.id)} aria-label={`Delete ${it.name}`}>
                Delete
              </button>
            </div>
          </li>
        ))}
      </ul>
    </section>
  )
}
