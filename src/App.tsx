import React from 'react'
import { UserList } from './components/UserList'

export default function App() {
  return (
    <div className="app">
      <header>
        <h1>User Management</h1>
      </header>
      <main>
        <UserList />
      </main>
    </div>
  )
}
