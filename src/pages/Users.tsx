import React, { useEffect, useState } from 'react'
import axios from 'axios'

type User = {
  id: number
  name: string
  email: string
}

const Users: React.FC = () => {
  const [users, setUsers] = useState<User[] | null>(null)
  const [loading, setLoading] = useState(false)
  const [error, setError] = useState<string | null>(null)

  useEffect(() => {
    const fetchUsers = async () => {
      setLoading(true)
      setError(null)
      try {
        const res = await axios.get<User[]>('/api/users')
        setUsers(res.data)
      } catch (err: any) {
        setError(err.message || 'Failed to fetch')
      } finally {
        setLoading(false)
      }
    }
    fetchUsers()
  }, [])

  return (
    <div>
      <h1>Users</h1>
      {loading && <p>Loading...</p>}
      {error && <p style={{ color: 'red' }}>{error}</p>}
      {users && (
        <ul>
          {users.map(u => (
            <li key={u.id}>{u.name} — {u.email}</li>
          ))}
        </ul>
      )}
      {!loading && !users && <p>No users found.</p>}
    </div>
  )
}

export default Users
