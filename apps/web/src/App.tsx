import { useEffect, useState } from 'react'

type JournalEntry = {
  id: string
  content: string
  createdAt: string
  updatedAt: string
}

function verifyEntry(value: unknown): value is JournalEntry {
  if (typeof value !== 'object' || value === null)
    return false

  return (
    'id' in value &&
    typeof value.id === 'string' &&
    'content' in value &&
    typeof value.content === 'string' &&
    'createdAt' in value &&
    typeof value.createdAt === 'string' &&
    'updatedAt' in value &&
    typeof value.updatedAt === 'string'
  )
}

async function fetchJournalEntries(signal: AbortSignal): Promise<JournalEntry[]> {
  const res = await fetch('/api/journal-entries', { signal })

  if (!res.ok)
    throw new Error(`Unable to load journal entries (HTTP ${res.status}).`)

  const data: unknown = await res.json()

  if (!Array.isArray(data) || !data.every(verifyEntry))
    throw new Error('The API returned an unexpected journal entry response.')

  return data
}

function App() {
  const [entries, setEntries] = useState<JournalEntry[]>([])
  const [isLoading, setIsLoading] = useState(true)
  const [loadError, setLoadError] = useState('')

  useEffect(() => {
    const controller = new AbortController()

    fetchJournalEntries(controller.signal)
      .then((data) => {
        if (!controller.signal.aborted)
          setEntries(data)
      })
      .catch((error: unknown) => {
        if (!controller.signal.aborted)
          setLoadError(error instanceof Error ? error.message : 'Unable to load journal entries.',)
      })
      .finally(() => {
        if (!controller.signal.aborted)
          setIsLoading(false)
      })

    return () => controller.abort()
  }, [])
  
    return (
    <main>
      <h1>Journal</h1>

      {isLoading && <p role="status">Loading entries…</p>}

      {loadError && <p role="alert">{loadError}</p>}

      {!isLoading && !loadError && entries.length === 0 && (
        <p>No entries yet.</p>
      )}

      <ul>
        {entries.map((entry) => (
          <li key={entry.id}>
            <article>
              <time dateTime={entry.createdAt}>
                {new Date(entry.createdAt).toLocaleString()}
              </time>

              <p
                style={{
                  whiteSpace: 'pre-wrap',
                  overflowWrap: 'anywhere',
                }}
              >
                {entry.content}
              </p>
            </article>
          </li>
        ))}
      </ul>
    </main>
  )
}

export default App
