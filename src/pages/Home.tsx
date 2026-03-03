import React, { useEffect, useState } from 'react'
import { Todo, fetchTodos, createTodo, toggleTodo, deleteTodo } from '../api/client'
import Header from '../components/Header'
import TodoList from '../components/TodoList'
import TodoForm from '../components/TodoForm'

export default function Home(): JSX.Element {
  const [todos, setTodos] = useState<Todo[]>([])
  const [loading, setLoading] = useState(true)
  const [error, setError] = useState<string | null>(null)

  useEffect(() => {
    let mounted = true
    setLoading(true)
    fetchTodos()
      .then((data) => {
        if (mounted) setTodos(data)
      })
      .catch((err) => {
        if (mounted) setError(String(err))
      })
      .finally(() => {
        if (mounted) setLoading(false)
      })
    return () => {
      mounted = false
    }
  }, [])

  async function handleAdd(title: string) {
    try {
      const t = await createTodo(title)
      setTodos((s) => [t, ...s])
    } catch (err: any) {
      setError(err?.message || 'Failed to add')
    }
  }

  async function handleToggle(id: number, completed: boolean) {
    try {
      const updated = await toggleTodo(id, completed)
      setTodos((s) => s.map((t) => (t.id === updated.id ? updated : t)))
    } catch (err: any) {
      setError(err?.message || 'Failed to update')
    }
  }

  async function handleDelete(id: number) {
    try {
      await deleteTodo(id)
      setTodos((s) => s.filter((t) => t.id !== id))
    } catch (err: any) {
      setError(err?.message || 'Failed to delete')
    }
  }

  return (
    <div className="container">
      <Header />
      <main>
        <section className="panel">
          <h2>Todos</h2>
          <TodoForm onAdd={handleAdd} />
          {loading && <p>Loading...</p>}
          {error && (
            <p className="error">Error: {error}</p>
          )}
          {!loading && !error && (
            <TodoList todos={todos} onToggle={handleToggle} onDelete={handleDelete} />
          )}
        </section>
      </main>
    </div>
  )
}
