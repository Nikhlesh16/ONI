import React, { useEffect, useState } from 'react'
import { authorsAPI, Author } from '../api'
import { useAuth } from '../context/AuthContext'

const AuthorsPage: React.FC = () => {
  const { user } = useAuth()
  const [authors, setAuthors] = useState<Author[]>([])
  const [showForm, setShowForm] = useState(false)
  const [editAuthor, setEditAuthor] = useState<Author | null>(null)

  const loadAuthors = async () => {
    const data = await authorsAPI.list()
    setAuthors(data)
  }

  useEffect(() => {
    loadAuthors()
  }, [])

  const handleSave = async (e: React.FormEvent) => {
    e.preventDefault()
    const form = e.target as HTMLFormElement
    const data = {
      name: (form.elements.namedItem('name') as HTMLInputElement).value,
      bio: (form.elements.namedItem('bio') as HTMLTextAreaElement).value
    }
    try {
      if (editAuthor) {
        await authorsAPI.update(editAuthor.id, data)
      } else {
        await authorsAPI.create(data)
      }
      setShowForm(false)
      setEditAuthor(null)
      loadAuthors()
    } catch (err: any) {
      alert(err.response?.data?.message || 'Failed to save')
    }
  }

  const handleDelete = async (id: string) => {
    if (!confirm('Delete this author?')) return
    try {
      await authorsAPI.delete(id)
      loadAuthors()
    } catch (err: any) {
      alert(err.response?.data?.message || 'Failed to delete')
    }
  }

  return (
    <div>
      <h1>Authors</h1>
      {user?.role === 'ADMIN' && (
        <button
          onClick={() => {
            setShowForm(true)
            setEditAuthor(null)
          }}
          style={{ marginBottom: '1rem' }}
        >
          Add Author
        </button>
      )}
      {(showForm || editAuthor) && (
        <form onSubmit={handleSave} style={{ marginBottom: '2rem' }}>
          <h3>{editAuthor ? 'Edit Author' : 'Add Author'}</h3>
          <input name="name" placeholder="Name" defaultValue={editAuthor?.name} required />
          <textarea name="bio" placeholder="Bio" rows={3} defaultValue={editAuthor?.bio || ''} />
          <div style={{ display: 'flex', gap: '1rem' }}>
            <button type="submit">Save</button>
            <button
              type="button"
              onClick={() => {
                setShowForm(false)
                setEditAuthor(null)
              }}
            >
              Cancel
            </button>
          </div>
        </form>
      )}
      <div className="author-list">
        {authors.map((author) => (
          <div key={author.id} className="author-card">
            <h3>{author.name}</h3>
            <p>{author.bio}</p>
            <p>
              <strong>Books:</strong> {author.books?.length || 0}
            </p>
            {user?.role === 'ADMIN' && (
              <div style={{ display: 'flex', gap: '0.5rem', marginTop: '1rem' }}>
                <button onClick={() => setEditAuthor(author)}>Edit</button>
                <button className="danger" onClick={() => handleDelete(author.id)}>
                  Delete
                </button>
              </div>
            )}
          </div>
        ))}
      </div>
    </div>
  )
}

export default AuthorsPage
