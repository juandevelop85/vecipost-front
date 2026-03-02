import React, { useState } from 'react'
import NavBar from './components/NavBar'
import Home from './pages/Home'
import Users from './pages/Users'

export type Route = 'home' | 'users'

const App: React.FC = () => {
  const [route, setRoute] = useState<Route>('home')

  return (
    <div className="app-root">
      <NavBar route={route} onNavigate={setRoute} />
      <main className="container">
        {route === 'home' && <Home />}
        {route === 'users' && <Users />}
      </main>
    </div>
  )
}

export default App
