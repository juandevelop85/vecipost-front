import React, { useEffect, useState } from 'react'

type Item = { id: string; name: string }

export default function Items(){
  const [items, setItems] = useState<Item[] | null>(null)
  const [loading, setLoading] = useState(false)
  const [error, setError] = useState<string | null>(null)

  useEffect(()=>{
    setLoading(true)
    fetch('/api/items')
      .then(res => {
        if(!res.ok) throw new Error('Failed to fetch')
        return res.json()
      })
      .then(data => setItems(data))
      .catch(err => setError(String(err)))
      .finally(()=>setLoading(false))
  },[])

  if(loading) return <div>Loading...</div>
  if(error) return <div>Error: {error}</div>

  return (
    <div>
      <h1>Items</h1>
      {items && items.length>0 ? (
        <ul>
          {items.map(it => <li key={it.id}>{it.name}</li>)}
        </ul>
      ) : (
        <div>No items</div>
      )}
    </div>
  )
}
