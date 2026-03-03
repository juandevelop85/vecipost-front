import React from 'react'
import { Routes, Route, Link } from 'react-router-dom'
import Dashboard from './components/Dashboard'
import Header from './components/Header'

export default function App(): JSX.Element {
  return (
    <div className="app-root">
      <Header />
      <main>
        <Routes>
          <Route path="/" element={<Dashboard />} />
          <Route path="*" element={<div style={{padding:20}}>Page not found. <Link to="/">Go home</Link></div>} />
        </Routes>
      </main>
    </div>
  )
}
