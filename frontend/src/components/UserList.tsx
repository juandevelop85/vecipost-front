import React, { useEffect, useState } from 'react'
import axios from 'axios'

type User = {
  id: number
  name: string
  email: string
}

export default function UserList(){
  const [users, setUsers] = useState<User[] | null>(null)
  const [loading, setLoading] = useState(false)
  const [error, setError] = useState<string | null>(null)

  useEffect(() => {
    setLoading(true)
    axios.get('/api/users')
      .then(res => setUsers(res.data))
      .catch(err => setError(err.message || 'Failed to load'))
      .finally(() => setLoading(false))
  }, [])

  if(loading) return <div>Loading...</div>
  if(error) return <div className="error">Error: {error}</div>
  if(!users || users.length === 0) return <div>No users found.</div>

  return (
    <div className="user-list">
      {users.map(u => (
        <div key={u.id} className="user-card">
          <h3>{u.name}</h3>
          <p>{u.email}</p>
        </div>
      ))}
    </div>
  )
}
