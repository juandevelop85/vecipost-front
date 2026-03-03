import React from 'react'
import UserList from './components/UserList'

export default function App() {
  return (
    <div style={{padding:20,fontFamily:'Arial'}}>
      <h1>User Management</h1>
      <UserList />
    </div>
  )
}
