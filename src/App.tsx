import React from 'react'
import ItemsList from './components/ItemsList'

export default function App() {
  return (
    <div className="app-container">
      <header>
        <h1>Example Frontend</h1>
        <p>Simple React + TypeScript UI that consumes backend APIs at /api/*</p>
      </header>
      <main>
        <ItemsList />
      </main>
      <footer>
        <small>Frontend UI — demo</small>
      </footer>
    </div>
  )
}
