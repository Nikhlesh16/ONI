import React, { useEffect, useState } from 'react'
import { borrowsAPI, Borrow } from '../api'
import { useAuth } from '../context/AuthContext'

const BorrowsPage: React.FC = () => {
  const { user } = useAuth()
  const [borrows, setBorrows] = useState<Borrow[]>([])

  const loadBorrows = async () => {
    const data = user?.role === 'ADMIN' ? await borrowsAPI.allBorrows() : await borrowsAPI.myBorrows()
    setBorrows(data)
  }

  useEffect(() => {
    loadBorrows()
  }, [user])

  const handleReturn = async (id: string) => {
    try {
      await borrowsAPI.returnBook(id)
      loadBorrows()
    } catch (err: any) {
      alert(err.response?.data?.message || 'Failed to return')
    }
  }

  return (
    <div>
      <h1>{user?.role === 'ADMIN' ? 'All Borrows' : 'My Borrowed Books'}</h1>
      <table>
        <thead>
          <tr>
            {user?.role === 'ADMIN' && <th>User</th>}
            <th>Book</th>
            <th>Author</th>
            <th>Borrowed At</th>
            <th>Returned At</th>
            <th>Actions</th>
          </tr>
        </thead>
        <tbody>
          {borrows.map((b) => (
            <tr key={b.id}>
              {user?.role === 'ADMIN' && <td>{b.user?.email}</td>}
              <td>{b.book?.title}</td>
              <td>{b.book?.author?.name}</td>
              <td>{new Date(b.borrowedAt).toLocaleDateString()}</td>
              <td>{b.returnedAt ? new Date(b.returnedAt).toLocaleDateString() : 'Not returned'}</td>
              <td>{!b.returnedAt && <button onClick={() => handleReturn(b.id)}>Return</button>}</td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  )
}

export default BorrowsPage
