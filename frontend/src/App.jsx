import { useEffect, useState } from 'react'

const API = (import.meta.env.VITE_API_URL || 'http://localhost:5000').replace(/\/$/, '')

export default function App() {
  const [notes, setNotes] = useState([])
  const [title, setTitle] = useState('')
  const [content, setContent] = useState('')
  const [loading, setLoading] = useState(true)
  const [error, setError] = useState('')

  async function load() {
    try {
      const res = await fetch(`${API}/api/notes`)
      if (!res.ok) throw new Error()
      setNotes(await res.json())
      setError('')
    } catch {
      setError('Cannot reach the server. If the site was idle, wait a minute and refresh.')
    } finally { setLoading(false) }
  }
  useEffect(() => { load() }, [])

  async function addNote(e) {
    e.preventDefault()
    if (!title.trim() || !content.trim()) return
    try {
      const res = await fetch(`${API}/api/notes`, {
        method: 'POST', headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ title, content }),
      })
      if (!res.ok) throw new Error()
      const note = await res.json()
      setNotes([note, ...notes]); setTitle(''); setContent(''); setError('')
    } catch { setError('Could not save the note. Try again.') }
  }

  async function removeNote(id) {
    try {
      const res = await fetch(`${API}/api/notes/${id}`, { method: 'DELETE' })
      if (!res.ok) throw new Error()
      setNotes(notes.filter(n => n._id !== id))
    } catch { setError('Could not delete the note. Try again.') }
  }

  return (
    <div className="page">
      <header>
        <h1>NoteNest</h1>
        <p>Write it down. It stays here.</p>
      </header>

      <form className="composer" onSubmit={addNote}>
        <input value={title} onChange={e => setTitle(e.target.value)} placeholder="Note title" maxLength={100} />
        <textarea value={content} onChange={e => setContent(e.target.value)} placeholder="What do you want to remember?" rows={4} maxLength={2000} />
        <button type="submit" disabled={!title.trim() || !content.trim()}>Add note</button>
      </form>

      {error && <div className="error" role="alert">{error}</div>}

      {loading ? <p className="muted">Loading notes…</p>
        : notes.length === 0 ? <p className="muted">No notes yet. Add your first one above.</p>
        : (
          <section className="grid">
            {notes.map(n => (
              <article className="card" key={n._id}>
                <h2>{n.title}</h2>
                <p>{n.content}</p>
                <footer>
                  <time>{new Date(n.createdAt).toLocaleDateString()}</time>
                  <button className="del" onClick={() => removeNote(n._id)} aria-label={`Delete ${n.title}`}>Delete</button>
                </footer>
              </article>
            ))}
          </section>
        )}
    </div>
  )
}
