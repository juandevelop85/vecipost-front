import React, { useEffect, useState } from 'react'
import { getJSON } from '../lib/api'

type HealthResponse = {
  status: string
  time?: string
}

export default function Dashboard(): JSX.Element {
  const [health, setHealth] = useState<HealthResponse | null>(null)
  const [loading, setLoading] = useState(true)
  const [error, setError] = useState<string | null>(null)

  useEffect(() => {
    let mounted = true
    setLoading(true)
    getJSON<HealthResponse>('/api/health')
      .then(res => {
        if (!mounted) return
        setHealth(res)
        setError(null)
      })
      .catch(err => {
        if (!mounted) return
        setError((err && err.message) || 'Failed to fetch health')
        setHealth(null)
      })
      .finally(() => mounted && setLoading(false))

    return () => { mounted = false }
  }, [])

  return (
    <section className="container" style={{padding:20}}>
      <h2>Dashboard</h2>
      {loading && <p>Loading status...</p>}
      {error && <div className="error">Error: {error}</div>}
      {health && (
        <div className="card">
          <p><strong>Status:</strong> {health.status}</p>
          {health.time && <p><strong>Server time:</strong> {health.time}</p>}
        </div>
      )}
      <div style={{marginTop:20}}>
        <p>This is a minimal frontend shell. It attempts to GET /api/health. If your backend exposes a different endpoint, update src/lib/api.ts accordingly.</p>
      </div>
    </section>
  )
}
