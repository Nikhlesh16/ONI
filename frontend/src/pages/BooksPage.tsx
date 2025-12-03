import React, { useEffect, useState } from 'react'
import { booksAPI, authorsAPI, borrowsAPI, Book, Author } from '../api'
import { useAuth } from '../context/AuthContext'

const BooksPage: React.FC = () => {
  const { user } = useAuth()
  const [books, setBooks] = useState<Book[]>([])
  const [authors, setAuthors] = useState<Author[]>([])
  const [search, setSearch] = useState('')
  const [authorFilter, setAuthorFilter] = useState('')
  const [showAddForm, setShowAddForm] = useState(false)
  const [editBook, setEditBook] = useState<Book | null>(null)

  const loadBooks = async () => {
    const data = await booksAPI.list(search || undefined, authorFilter || undefined)
    setBooks(data)
  }

  const loadAuthors = async () => {
    const data = await authorsAPI.list()
    setAuthors(data)
  }

  useEffect(() => {
    loadBooks()
    loadAuthors()
  }, [search, authorFilter])

  const handleBorrow = async (bookId: string) => {
    try {
      await borrowsAPI.borrow(bookId)
      alert('Book borrowed successfully!')
      loadBooks()
    } catch (err: any) {
      alert(err.response?.data?.message || 'Failed to borrow')
    }
  }

  const handleDelete = async (id: string) => {
    if (!confirm('Delete this book?')) return
    try {
      await booksAPI.delete(id)
      loadBooks()
    } catch (err: any) {
      alert(err.response?.data?.message || 'Failed to delete')
    }
  }

  const handleSave = async (e: React.FormEvent) => {
    e.preventDefault()
    const form = e.target as HTMLFormElement
    const data = {
      title: (form.elements.namedItem('title') as HTMLInputElement).value,
      description: (form.elements.namedItem('description') as HTMLInputElement).value,
      authorId: (form.elements.namedItem('authorId') as HTMLSelectElement).value,
      totalCopies: parseInt((form.elements.namedItem('totalCopies') as HTMLInputElement).value)
    }
    try {
      if (editBook) {
        await booksAPI.update(editBook.id, data)
      } else {
        await booksAPI.create(data)
      }
      setShowAddForm(false)
      setEditBook(null)
      loadBooks()
    } catch (err: any) {
      alert(err.response?.data?.message || 'Failed to save')
    }
  }

  const available = (book: Book) => {
    const borrowed = book.borrows?.filter((b: any) => !b.returnedAt).length || 0
    return book.totalCopies - borrowed
  }

  return (
    <div>
      <h1>Books</h1>
      <div className="filters">
        <input type="text" placeholder="Search by title or description" value={search} onChange={(e) => setSearch(e.target.value)} />
        <select value={authorFilter} onChange={(e) => setAuthorFilter(e.target.value)}>
          <option value="">All Authors</option>
          {authors.map((a) => (
            <option key={a.id} value={a.id}>
              {a.name}
            </option>
          ))}
        </select>
        {user?.role === 'ADMIN' && (
          <button
            onClick={() => {
              setShowAddForm(true)
              setEditBook(null)
            }}
          >
            Add Book
          </button>
        )}
      </div>
      {(showAddForm || editBook) && (
        <form onSubmit={handleSave} style={{ marginBottom: '2rem' }}>
          <h3>{editBook ? 'Edit Book' : 'Add Book'}</h3>
          <input name="title" placeholder="Title" defaultValue={editBook?.title} required />
          <input name="description" placeholder="Description" defaultValue={editBook?.description || ''} />
          <select name="authorId" defaultValue={editBook?.authorId} required>
            <option value="">Select Author</option>
            {authors.map((a) => (
              <option key={a.id} value={a.id}>
                {a.name}
              </option>
            ))}
          </select>
          <input name="totalCopies" type="number" placeholder="Total Copies" defaultValue={editBook?.totalCopies || 1} required />
          <div style={{ display: 'flex', gap: '1rem' }}>
            <button type="submit">Save</button>
            <button
              type="button"
              onClick={() => {
                setShowAddForm(false)
                setEditBook(null)
              }}
            >
              Cancel
            </button>
          </div>
        </form>
      )}
      <div className="book-list">
        {books.map((book) => (
          <div key={book.id} className="book-card">
            <h3>{book.title}</h3>
            <p>
              <strong>Author:</strong> {book.author?.name}
            </p>
            <p>{book.description}</p>
            <p>
              <strong>Available:</strong> {available(book)} / {book.totalCopies}
            </p>
            <div style={{ display: 'flex', gap: '0.5rem', marginTop: '1rem' }}>
              {available(book) > 0 && <button onClick={() => handleBorrow(book.id)}>Borrow</button>}
              {user?.role === 'ADMIN' && (
                <>
                  <button onClick={() => setEditBook(book)}>Edit</button>
                  <button className="danger" onClick={() => handleDelete(book.id)}>
                    Delete
                  </button>
                </>
              )}
            </div>
          </div>
        ))}
      </div>
    </div>
  )
}

export default BooksPage
