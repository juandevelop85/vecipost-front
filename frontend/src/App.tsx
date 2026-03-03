import React from 'react'
import UserList from './components/UserList'

export default function App(){
  return (
    <div className="app-container">
      <header>
        <h1>Users</h1>
      </header>
      <main>
        <UserList />
      </main>
    </div>
  )
}
