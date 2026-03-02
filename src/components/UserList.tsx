import React, { useEffect, useState } from 'react'

type User = {
  id: string
  name: string
  email: string
}

export default function UserList(){
  const [users, setUsers] = useState<User[] | null>(null)
  const [loading, setLoading] = useState(false)
  const [error, setError] = useState<string | null>(null)

  useEffect(()=>{
    async function fetchUsers(){
      setLoading(true)
      setError(null)
      try{
        // Backend API contract not provided; using placeholder endpoint
        const res = await fetch('/api/users')
        if(!res.ok) throw new Error(`HTTP ${res.status}`)
        const data = await res.json()
        setUsers(data)
      }catch(err:any){
        setError(err.message)
      }finally{
        setLoading(false)
      }
    }
    fetchUsers()
  },[])

  if(loading) return <div>Loading...</div>
  if(error) return <div style={{color:'red'}}>Error: {error}</div>
  if(!users || users.length===0) return <div>No users</div>

  return (
    <ul>
      {users.map(u=> (
        <li key={u.id}>{u.name} — {u.email}</li>
      ))}
    </ul>
  )
}
