import React from 'react'
import { Link } from 'react-router-dom'

export default function Header(): JSX.Element {
  return (
    <header className="app-header">
      <div className="container">
        <h1 className="logo"><Link to="/">Frontend App</Link></h1>
        <nav>
          <Link to="/">Dashboard</Link>
        </nav>
      </div>
    </header>
  )
}
