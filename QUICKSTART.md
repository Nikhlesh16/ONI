# Quick Start Guide

## Prerequisites

Ensure you have installed:
- **Node.js** (v16+)
- **Docker Desktop** (running)

## Setup Steps

### 1. Start PostgreSQL

Open PowerShell in the project root (`G:\SIM\ONI`):

```powershell
docker-compose up -d
```

Verify it's running:

```powershell
docker ps
```

### 2. Setup Backend

```powershell
cd backend
npm install
npx prisma generate
npx prisma migrate dev --name init
npm run prisma:seed
```

**Expected output:**
- Migrations created
- Seed data loaded (admin@example.com, user@example.com, 2 authors, 2 books)

Start backend:

```powershell
npm run start:dev
```

Backend is now running on **http://localhost:3001**

### 3. Setup Frontend (New Terminal)

```powershell
cd frontend
npm install
npm run dev
```

Frontend is now running on **http://localhost:3000**

### 4. Login & Test

Open browser: **http://localhost:3000**

**Demo Credentials:**
- Admin: `admin@example.com` / `password`
- User: `user@example.com` / `password`

## Test the Application

1. **Login** as user
2. **View Books** - see 2 books with availability
3. **Borrow a book** - click "Borrow" button
4. **View My Borrows** - see borrowed books
5. **Return a book** - click "Return" button
6. **Logout** and login as admin
7. **Add Author** - create new author
8. **Add Book** - create new book
9. **Edit/Delete** books and authors

## API Testing

Test login endpoint:

```powershell
curl -X POST http://localhost:3001/auth/login -H "Content-Type: application/json" -d '{\"email\":\"admin@example.com\",\"password\":\"password\"}'
```

## Troubleshooting

**Backend won't start:**
```powershell
cd backend
npx prisma generate
npm run start:dev
```

**Database reset:**
```powershell
docker-compose down -v
docker-compose up -d
cd backend
npx prisma migrate dev
npm run prisma:seed
```

**Port conflicts:**
- PostgreSQL: Edit `docker-compose.yml` port
- Backend: Edit `src/main.ts` port
- Frontend: Edit `vite.config.ts` port

For detailed testing scenarios, see **DEMO.md**.
