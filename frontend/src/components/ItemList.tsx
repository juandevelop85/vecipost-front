import React, { useEffect, useState } from 'react'
import { getItems, createItem, deleteItem, Item } from '../api'

export default function ItemList(): JSX.Element {
  const [items, setItems] = useState<Item[]>([])
  const [loading, setLoading] = useState(false)
  const [error, setError] = useState<string | null>(null)
  const [name, setName] = useState('')
  const [description, setDescription] = useState('')

  async function loadItems() {
    setLoading(true)
    setError(null)
    try {
      const data = await getItems()
      setItems(data)
    } catch (err: any) {
      setError(err?.message ?? 'Unknown error')
    } finally {
      setLoading(false)
    }
  }

  useEffect(() => {
    loadItems()
  }, [])

  async function handleCreate(e: React.FormEvent) {
    e.preventDefault()
    if (!name.trim()) return
    try {
      const created = await createItem({ name: name.trim(), description: description.trim() || undefined })
      setItems((s) => [created, ...s])
      setName('')
      setDescription('')
    } catch (err: any) {
      setError(err?.message ?? 'Failed to create')
    }
  }

  async function handleDelete(id: string) {
    if (!confirm('Delete this item?')) return
    try {
      await deleteItem(id)
      setItems((s) => s.filter((it) => it.id !== id))
    } catch (err: any) {
      setError(err?.message ?? 'Failed to delete')
    }
  }

  return (
    <section className="items">
      <form onSubmit={handleCreate} className="create-form">
        <input
          placeholder="Item name"
          value={name}
          onChange={(e) => setName(e.target.value)}
          required
        />
        <input
          placeholder="Description (optional)"
          value={description}
          onChange={(e) => setDescription(e.target.value)}
        />
        <button type="submit">Create</button>
      </form>

      <div className="status">
        {loading && <span>Loading...</span>}
        {error && <span className="error">{error}</span>}
      </div>

      <ul className="list">
        {items.length === 0 && !loading ? (
          <li className="empty">No items yet</li>
        ) : (
          items.map((item) => (
            <li key={item.id} className="list-item">
              <div>
                <strong>{item.name}</strong>
                {item.description && <p className="desc">{item.description}</p>}
              </div>
              <div>
                <button className="danger" onClick={() => handleDelete(item.id)}>
                  Delete
                </button>
              </div>
            </li>
          ))
        )}
      </ul>

      <div className="actions">
        <button onClick={loadItems} disabled={loading}>
          Refresh
        </button>
      </div>
    </section>
  )
}
