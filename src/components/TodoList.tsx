import React from 'react'
import { Todo } from '../api/client'

type Props = {
  todos: Todo[]
  onToggle: (id: number, completed: boolean) => void
  onDelete: (id: number) => void
}

export default function TodoList({ todos, onToggle, onDelete }: Props): JSX.Element {
  if (todos.length === 0) return <p>No todos yet.</p>

  return (
    <ul className="todo-list">
      {todos.map((t) => (
        <li key={t.id} className={t.completed ? 'completed' : ''}>
          <label>
            <input
              type="checkbox"
              checked={t.completed}
              onChange={(e) => onToggle(t.id, e.target.checked)}
            />
            <span className="title">{t.title}</span>
          </label>
          <button className="delete" onClick={() => onDelete(t.id)} aria-label={`Delete ${t.title}`}>
            ×
          </button>
        </li>
      ))}
    </ul>
  )
}
