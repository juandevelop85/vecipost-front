import React, { useState } from 'react'

export default function NewItemForm({ onCreate }: { onCreate: (title: string) => void }) {
  const [title, setTitle] = useState('')
  const [submitting, setSubmitting] = useState(false)

  const submit = async (e: React.FormEvent) => {
    e.preventDefault()
    if (!title.trim()) return
    setSubmitting(true)
    try {
      await onCreate(title.trim())
      setTitle('')
    } finally {
      setSubmitting(false)
    }
  }

  return (
    <form onSubmit={submit} className="new-item-form">
      <input
        type="text"
        placeholder="Enter item title"
        value={title}
        onChange={(e) => setTitle(e.target.value)}
        disabled={submitting}
      />
      <button type="submit" disabled={submitting || !title.trim()}>
        {submitting ? 'Adding...' : 'Add'}
      </button>
    </form>
  )
}
