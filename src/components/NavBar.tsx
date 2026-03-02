import React from 'react'
import type { Route } from '../App'

interface Props {
  route: Route
  onNavigate: (r: Route) => void
}

const NavBar: React.FC<Props> = ({ route, onNavigate }) => {
  return (
    <header className="nav">
      <div className="nav-inner">
        <div className="brand" onClick={() => onNavigate('home')}>Frontend App</div>
        <nav>
          <button className={route === 'home' ? 'active' : ''} onClick={() => onNavigate('home')}>Home</button>
          <button className={route === 'users' ? 'active' : ''} onClick={() => onNavigate('users')}>Users</button>
        </nav>
      </div>
    </header>
  )
}

export default NavBar
