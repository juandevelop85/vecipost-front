import React from 'react'
import type { Item } from '../services/api'

export default function ItemList({ items }: { items: Item[] }): JSX.Element {
  if (items.length === 0) {
    return <div className="muted">No items yet.</div>
  }

  return (
    <ul className="item-list">
      {items.map((it) => (
        <li key={it.id} className="item">
          <div className="item-title">{it.title}</div>
          <div className="item-meta">{new Date(it.createdAt).toLocaleString()}</div>
        </li>
      ))}
    </ul>
  )
}
