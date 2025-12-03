import api from './client'

export interface User {
  id: string
  email: string
  name?: string
  role: 'USER' | 'ADMIN'
  createdAt?: string
  borrows?: Borrow[]
}

export const authAPI = {
  login: async (email: string, password: string) => {
    const res = await api.post('/auth/login', { email, password })
    return res.data
  },
  me: async () => {
    const res = await api.get('/users/me')
    return res.data as User
  }
}

export const usersAPI = {
  create: async (data: { email: string; password: string; name?: string }) => {
    const res = await api.post('/users', data)
    return res.data
  },
  list: async () => {
    const res = await api.get('/users')
    return res.data
  },
  listWithBorrows: async () => {
    const res = await api.get('/users/with-borrows')
    return res.data as User[]
  }
}

export interface Author {
  id: string
  name: string
  bio?: string
  books?: Book[]
}

export const authorsAPI = {
  list: async () => {
    const res = await api.get('/authors')
    return res.data as Author[]
  },
  get: async (id: string) => {
    const res = await api.get(`/authors/${id}`)
    return res.data as Author
  },
  create: async (data: { name: string; bio?: string }) => {
    const res = await api.post('/authors', data)
    return res.data
  },
  update: async (id: string, data: { name?: string; bio?: string }) => {
    const res = await api.put(`/authors/${id}`, data)
    return res.data
  },
  delete: async (id: string) => {
    await api.delete(`/authors/${id}`)
  }
}

export interface Book {
  id: string
  title: string
  description?: string
  author?: Author
  authorId: string
  totalCopies: number
  borrows?: any[]
}

export const booksAPI = {
  list: async (search?: string, authorId?: string) => {
    const params: any = {}
    if (search) params.search = search
    if (authorId) params.authorId = authorId
    const res = await api.get('/books', { params })
    return res.data as Book[]
  },
  get: async (id: string) => {
    const res = await api.get(`/books/${id}`)
    return res.data as Book
  },
  availability: async (id: string) => {
    const res = await api.get(`/books/${id}/availability`)
    return res.data as { total: number; borrowed: number; available: number }
  },
  create: async (data: { title: string; description?: string; authorId: string; totalCopies?: number }) => {
    const res = await api.post('/books', data)
    return res.data
  },
  update: async (id: string, data: { title?: string; description?: string; authorId?: string; totalCopies?: number }) => {
    const res = await api.put(`/books/${id}`, data)
    return res.data
  },
  delete: async (id: string) => {
    await api.delete(`/books/${id}`)
  }
}

export interface Borrow {
  id: string
  userId: string
  bookId: string
  borrowedAt: string
  returnedAt?: string
  user?: User
  book?: Book
}

export const borrowsAPI = {
  borrow: async (bookId: string) => {
    const res = await api.post('/borrows', { bookId })
    return res.data
  },
  returnBook: async (borrowId: string) => {
    const res = await api.put(`/borrows/${borrowId}/return`)
    return res.data
  },
  myBorrows: async () => {
    const res = await api.get('/borrows/my')
    return res.data as Borrow[]
  },
  allBorrows: async () => {
    const res = await api.get('/borrows')
    return res.data as Borrow[]
  }
}
