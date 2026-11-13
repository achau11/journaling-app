import { useEffect, useState } from 'react'

const checkHealth = async () => {
  const res = await fetch('/api/health')
  const data = await res.json()

  if(!res.ok || data?.status !== 'ok')
    throw new Error('API health check failed')
} 

function App() {
  const [message, setMessage] = useState('')

  useEffect(() => {
    checkHealth()
      .then(() => setMessage("Connected"))
      .catch(() => setMessage("API request failed"))
  }, [])

  return <p>{message}</p>
}

export default App
