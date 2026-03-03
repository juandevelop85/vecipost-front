import React from 'react'
import { createRoot } from 'react-dom/client'
import { BrowserRouter, Routes, Route, Link } from 'react-router-dom'
import Home from './pages/Home'
import Users from './pages/Users'
import './styles.css'

const App = () => (
  <BrowserRouter>
    <div className="app">
      <nav className="nav">
        <Link to="/">Home</Link>
        <Link to="/users">Users</Link>
      </nav>
      <main className="main">
        <Routes>
          <Route path="/" element={<Home />} />
          <Route path="/users" element={<Users />} />
        </Routes>
      </main>
    </div>
  </BrowserRouter>
)

createRoot(document.getElementById('root')!).render(<App />)
