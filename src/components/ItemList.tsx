import React, { useEffect, useState } from 'react';
import { getItems, createItem, deleteItem } from '../api/client';

type Item = {
  id: string;
  text: string;
};

export default function ItemList(): JSX.Element {
  const [items, setItems] = useState<Item[]>([]);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const [newText, setNewText] = useState('');

  useEffect(() => {
    load();
  }, []);

  async function load() {
    setLoading(true);
    setError(null);
    try {
      const data = await getItems();
      setItems(data);
    } catch (err: any) {
      setError(err?.message || 'Failed to load items');
    } finally {
      setLoading(false);
    }
  }

  async function handleAdd(e: React.FormEvent) {
    e.preventDefault();
    if (!newText.trim()) return;
    const tempId = `temp-${Date.now()}`;
    const optimistic: Item = { id: tempId, text: newText };
    setItems(prev => [optimistic, ...prev]);
    setNewText('');
    try {
      const created = await createItem({ text: optimistic.text });
      // replace temp id with real id
      setItems(prev => prev.map(it => (it.id === tempId ? created : it)));
    } catch (err: any) {
      setError(err?.message || 'Failed to create');
      // rollback
      setItems(prev => prev.filter(it => it.id !== tempId));
    }
  }

  async function handleDelete(id: string) {
    const original = items;
    setItems(prev => prev.filter(it => it.id !== id));
    try {
      await deleteItem(id);
    } catch (err: any) {
      setError(err?.message || 'Failed to delete');
      setItems(original);
    }
  }

  return (
    <section className="card">
      <form onSubmit={handleAdd} className="add-form">
        <input
          value={newText}
          onChange={e => setNewText(e.target.value)}
          placeholder="Add new item"
        />
        <button type="submit">Add</button>
      </form>

      {loading && <div className="muted">Loading...</div>}
      {error && <div className="error">Error: {error}</div>}

      <ul className="items">
        {items.map(item => (
          <li key={item.id} className="item">
            <span>{item.text}</span>
            <button className="danger" onClick={() => handleDelete(item.id)}>
              Delete
            </button>
          </li>
        ))}
        {!loading && items.length === 0 && <div className="muted">No items yet</div>}
      </ul>
    </section>
  );
}
