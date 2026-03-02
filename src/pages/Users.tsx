import React, { useEffect, useState } from 'react'
import { getUsers } from '../services/api'

type User = {
  id: string
  name: string
  email?: string
}

const Users: React.FC = () => {
  const [users, setUsers] = useState<User[] | null>(null)
  const [loading, setLoading] = useState(false)
  const [error, setError] = useState<string | null>(null)

  useEffect(() => {
    let cancelled = false
    setLoading(true)
    getUsers()
      .then((u) => {
        if (!cancelled) setUsers(u)
      })
      .catch((err) => {
        if (!cancelled) setError(err?.message || 'Failed to fetch users')
      })
      .finally(() => {
        if (!cancelled) setLoading(false)
      })

    return () => {
      cancelled = true
    }
  }, [])

  return (
    <section>
      <h1>Users</h1>
      {loading && <p>Loading...</p>}
      {error && <p className="error">Error: {error}</p>}
      {!loading && !error && (
        <ul className="users-list">
          {users && users.length > 0 ? (
            users.map((u) => (
              <li key={u.id} className="user-item">
                <div className="user-name">{u.name}</div>
                {u.email && <div className="user-email">{u.email}</div>}
              </li>
            ))
          ) : (
            <li>No users found.</li>
          )}
        </ul>
      )}
    </section>
  )
}

export default Users
