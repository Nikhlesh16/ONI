import React from 'react'
import { Outlet, Link } from 'react-router-dom'
import { useAuth } from '../context/AuthContext'

const Layout: React.FC = () => {
  const { user, logout } = useAuth()

  return (
    <div>
      <nav>
        <Link to="/books">Books</Link>
        <Link to="/authors">Authors</Link>
        <Link to="/borrows">My Borrows</Link>
        {user?.role === 'ADMIN' && <Link to="/users">Users</Link>}
        <div style={{ marginLeft: 'auto', display: 'flex', gap: '1rem', alignItems: 'center' }}>
          <span>
            {user?.name || user?.email} ({user?.role})
          </span>
          <button onClick={logout}>Logout</button>
        </div>
      </nav>
      <main>
        <Outlet />
      </main>
    </div>
  )
}

export default Layout
