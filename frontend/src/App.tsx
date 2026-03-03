import React from 'react'
import ItemList from './components/ItemList'

export default function App(): JSX.Element {
  return (
    <div className="app-container">
      <header>
        <h1>Items Dashboard</h1>
        <p>Simple React + TypeScript frontend that consumes backend APIs.</p>
      </header>

      <main>
        <ItemList />
      </main>

      <footer>
        <small>Frontend demo — connects to /api endpoints</small>
      </footer>
    </div>
  )
}
