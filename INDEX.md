# 📚 Library Management System - Complete Project

## 🎯 What You've Got

A **production-ready, full-stack Library Management System** with:

- ✅ **Backend:** NestJS + Prisma + PostgreSQL
- ✅ **Frontend:** React + TypeScript + Vite
- ✅ **Auth:** JWT with role-based access control
- ✅ **Features:** Complete CRUD for Users, Authors, Books, Borrows
- ✅ **Database:** Prisma schema with migrations & seed data
- ✅ **Docker:** PostgreSQL container setup
- ✅ **Documentation:** Multiple guides for different needs

## 📖 Documentation Files

Choose the guide that fits your needs:

| File | Purpose | Who Should Use |
|------|---------|---------------|
| **[README.md](./README.md)** | Complete project documentation | Everyone (start here) |
| **[QUICKSTART.md](./QUICKSTART.md)** | Fast setup guide (5 mins) | Developers who want to run it ASAP |
| **[DEMO.md](./DEMO.md)** | Detailed testing scenarios | Reviewers, QA testers |
| **[PROJECT_SUMMARY.md](./PROJECT_SUMMARY.md)** | Project overview & file structure | Project managers, reviewers |
| **[COMMANDS.md](./COMMANDS.md)** | Command reference & troubleshooting | Developers during development |
| **[INDEX.md](./INDEX.md)** | This file - navigation hub | Everyone (navigation) |

## ⚡ Quick Start (TL;DR)

```powershell
# 1. Start database
docker-compose up -d

# 2. Setup backend
cd backend
npm install; npx prisma generate; npx prisma migrate dev --name init; npm run prisma:seed
npm run start:dev

# 3. Setup frontend (new terminal)
cd frontend
npm install
npm run dev

# 4. Open browser
# http://localhost:3000
# Login: admin@example.com / password
```

## 🏗️ Project Structure

```
G:\SIM\ONI\
│
├── 📁 backend/              ← NestJS API (port 3001)
│   ├── prisma/             ← Database schema & seed
│   ├── src/                ← Source code
│   │   ├── auth/          ← JWT authentication
│   │   ├── users/         ← User management
│   │   ├── authors/       ← Author CRUD
│   │   ├── books/         ← Book CRUD + search
│   │   ├── borrows/       ← Borrow/return logic
│   │   └── *.ts           ← Main app files
│   └── *.json             ← Config files
│
├── 📁 frontend/             ← React app (port 3000)
│   ├── src/
│   │   ├── api/           ← API client & types
│   │   ├── components/    ← Reusable components
│   │   ├── context/       ← Auth state
│   │   ├── pages/         ← Page components
│   │   └── *.tsx          ← Main app files
│   └── *.json             ← Config files
│
├── 📄 docker-compose.yml    ← PostgreSQL container
├── 📄 .env.example          ← Environment template
│
└── 📚 Documentation/
    ├── README.md           ← Main documentation
    ├── QUICKSTART.md       ← 5-minute setup
    ├── DEMO.md             ← Testing guide
    ├── PROJECT_SUMMARY.md  ← Project overview
    ├── COMMANDS.md         ← Command reference
    └── INDEX.md            ← This file
```

## 🎨 Features

### For Regular Users
- ✅ Login/logout with JWT
- ✅ View all books with search & filter
- ✅ Check book availability in real-time
- ✅ Borrow available books
- ✅ Return borrowed books
- ✅ View personal borrow history

### For Admins
- ✅ All user features PLUS:
- ✅ Create/edit/delete authors
- ✅ Create/edit/delete books
- ✅ View all user borrows
- ✅ Manage book inventory

## 🧪 Demo Accounts

- **Admin:** `admin@example.com` / `password`
- **User:** `user@example.com` / `password`

## 🔌 Tech Stack

**Backend:**
- NestJS (Node.js framework)
- Prisma (ORM)
- PostgreSQL (database)
- JWT (authentication)
- bcrypt (password hashing)
- TypeScript

**Frontend:**
- React 18
- TypeScript
- Vite (build tool)
- React Router (routing)
- Axios (HTTP client)
- Context API (state)

**DevOps:**
- Docker (PostgreSQL)
- npm (package manager)

## 📊 Database Schema

```
User (id, email, name, password, role)
  ↓ 1:N
Borrow (id, userId, bookId, borrowedAt, returnedAt)
  ↓ N:1
Book (id, title, description, authorId, totalCopies)
  ↓ N:1
Author (id, name, bio)
```

## 🚦 Development Workflow

1. **First Time Setup:**
   - Follow [QUICKSTART.md](./QUICKSTART.md)

2. **Daily Development:**
   ```powershell
   docker-compose up -d
   cd backend && npm run start:dev
   cd frontend && npm run dev
   ```

3. **Testing:**
   - Follow scenarios in [DEMO.md](./DEMO.md)

4. **Troubleshooting:**
   - Check [COMMANDS.md](./COMMANDS.md)

## 📝 API Endpoints Overview

```
Public:
  POST   /auth/login              - Login
  POST   /users                   - Register
  GET    /books                   - List books
  GET    /authors                 - List authors

Protected:
  GET    /users/me                - Current user
  POST   /borrows                 - Borrow book
  PUT    /borrows/:id/return      - Return book
  GET    /borrows/my              - My borrows

Admin Only:
  GET    /users                   - All users
  POST   /authors                 - Create author
  PUT    /authors/:id             - Update author
  DELETE /authors/:id             - Delete author
  POST   /books                   - Create book
  PUT    /books/:id               - Update book
  DELETE /books/:id               - Delete book
  GET    /borrows                 - All borrows
```

## 🎯 What Makes This Production-Ready

1. **Security:**
   - JWT authentication
   - Password hashing (bcrypt)
   - Role-based authorization
   - Protected routes

2. **Code Quality:**
   - TypeScript throughout
   - Modular architecture
   - Separation of concerns
   - Reusable components

3. **Developer Experience:**
   - Hot reload (backend & frontend)
   - Type safety
   - Clear error messages
   - Comprehensive docs

4. **Testing:**
   - Seed data included
   - Demo accounts ready
   - Testing scenarios documented

5. **Deployment Ready:**
   - Environment variables
   - Docker setup
   - Build scripts
   - Production considerations documented

## 🆘 Need Help?

1. **Quick setup issue?** → [QUICKSTART.md](./QUICKSTART.md)
2. **Need to test features?** → [DEMO.md](./DEMO.md)
3. **Command not working?** → [COMMANDS.md](./COMMANDS.md)
4. **Want full docs?** → [README.md](./README.md)
5. **Project overview needed?** → [PROJECT_SUMMARY.md](./PROJECT_SUMMARY.md)

## 🎉 You're Ready!

Everything is set up and ready to run. Choose your path:

- **Just want to see it work?** → Follow [QUICKSTART.md](./QUICKSTART.md)
- **Need to review/test thoroughly?** → Follow [DEMO.md](./DEMO.md)
- **Want to understand the code?** → Read [README.md](./README.md)

Happy coding! 🚀
