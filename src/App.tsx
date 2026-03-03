import React, { useEffect, useState } from 'react'
import Header from './components/Header'
import ItemList from './components/ItemList'
import NewItemForm from './components/NewItemForm'
import { getItems, createItem, type Item } from './services/api'

export default function App(): JSX.Element {
  const [items, setItems] = useState<Item[]>([])
  const [loading, setLoading] = useState<boolean>(true)
  const [error, setError] = useState<string | null>(null)

  const fetchItems = async () => {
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
    fetchItems()
  }, [])

  const handleCreate = async (title: string) => {
    try {
      const newItem = await createItem({ title })
      setItems((prev) => [newItem, ...prev])
    } catch (err: any) {
      setError(err?.message || 'Could not create item')
    }
  }

  return (
    <div className="app-root">
      <Header />
      <main className="container">
        <section className="panel">
          <h2>Items</h2>
          <NewItemForm onCreate={handleCreate} />

          {loading && <div className="info">Loading...</div>}
          {error && <div className="error">{error}</div>}
          {!loading && !error && <ItemList items={items} />}
        </section>
      </main>
    </div>
  )
}
