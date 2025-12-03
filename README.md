# Library Management System

A complete full-stack library management application built with **NestJS**, **Prisma**, **PostgreSQL**, and **React + TypeScript**.

## Features

### Authentication & Authorization
- JWT-based authentication
- Role-based access control (USER, ADMIN)
- Protected routes and API endpoints
- Secure password hashing with bcrypt

### User Features
- Login/logout
- View all books with search and filter
- Check book availability in real-time
- Borrow books
- Return borrowed books
- View personal borrow history

### Admin Features
- All user features
- Create, edit, and delete authors
- Create, edit, and delete books
- View all user borrows
- Manage book inventory (total copies)

## Technology Stack

### Backend
- **NestJS** - Progressive Node.js framework
- **Prisma** - Next-generation ORM
- **PostgreSQL** - Relational database
- **JWT** - Secure authentication tokens
- **bcrypt** - Password hashing
- **TypeScript** - Type-safe development

### Frontend
- **React 18** - UI library
- **TypeScript** - Type safety
- **Vite** - Fast build tool
- **React Router** - Client-side routing
- **Axios** - HTTP client
- **Context API** - State management

## Project Structure

```
.
├── backend/
│   ├── prisma/
│   │   ├── schema.prisma      # Database schema
│   │   └── seed.ts            # Seed data
│   ├── src/
│   │   ├── auth/              # Authentication module
│   │   ├── users/             # Users module
│   │   ├── authors/           # Authors module
│   │   ├── books/             # Books module
│   │   ├── borrows/           # Borrows module
│   │   ├── app.module.ts      # Root module
│   │   ├── prisma.service.ts  # Prisma service
│   │   └── main.ts            # Entry point
│   ├── .env                   # Environment variables
│   ├── package.json
│   └── tsconfig.json
├── frontend/
│   ├── src/
│   │   ├── api/               # API client & types
│   │   ├── components/        # Reusable components
│   │   ├── context/           # Auth context
│   │   ├── pages/             # Page components
│   │   ├── App.tsx            # Root component
│   │   ├── main.tsx           # Entry point
│   │   └── index.css          # Global styles
│   ├── package.json
│   ├── tsconfig.json
│   └── vite.config.ts
├── docker-compose.yml         # PostgreSQL container
├── .env.example               # Environment template
├── README.md                  # This file
└── DEMO.md                    # Testing guide
```

## Getting Started

### Prerequisites

- [Node.js](https://nodejs.org/) (v16 or higher)
- [Docker Desktop](https://www.docker.com/products/docker-desktop) (for PostgreSQL)
- npm or yarn

### Installation & Setup

#### 1. Clone or navigate to the project

```powershell
cd "G:\SIM\ONI"
```

#### 2. Start PostgreSQL Database

```powershell
docker-compose up -d
```

This starts a PostgreSQL container on port 5432.

#### 3. Setup Backend

```powershell
cd backend
npm install
```

The `.env` file is already configured. If needed, copy from `.env.example`:

```powershell
cp ..\.env.example .env
```

Generate Prisma client:

```powershell
npx prisma generate
```

Run database migrations:

```powershell
npx prisma migrate dev --name init
```

Seed the database with sample data:

```powershell
npm run prisma:seed
```

This creates:
- Admin user: `admin@example.com` / `password`
- Regular user: `user@example.com` / `password`
- 2 authors (Jane Austen, George Orwell)
- 2 books (Pride and Prejudice, 1984)

Start the backend server:

```powershell
npm run start:dev
```

Backend runs on **http://localhost:3001**

#### 4. Setup Frontend (in a new terminal)

```powershell
cd frontend
npm install
npm run dev
```

Frontend runs on **http://localhost:3000**

### Access the Application

Open your browser to **http://localhost:3000**

**Demo Accounts:**
- Admin: `admin@example.com` / `password`
- User: `user@example.com` / `password`

## API Endpoints

### Public Endpoints

- `POST /auth/login` - Login and get JWT token
- `POST /users` - Register new user
- `GET /books` - List all books (with search & filter)
- `GET /authors` - List all authors

### Protected Endpoints (Requires JWT)

- `GET /users/me` - Get current user info
- `POST /borrows` - Borrow a book
- `PUT /borrows/:id/return` - Return a borrowed book
- `GET /borrows/my` - Get my borrowed books

### Admin-Only Endpoints

- `GET /users` - List all users
- `POST /authors` - Create author
- `PUT /authors/:id` - Update author
- `DELETE /authors/:id` - Delete author
- `POST /books` - Create book
- `PUT /books/:id` - Update book
- `DELETE /books/:id` - Delete book
- `GET /borrows` - Get all borrows

## Database Schema

### Models

- **User** - id, email, name, password (hashed), role (USER/ADMIN)
- **Author** - id, name, bio
- **Book** - id, title, description, authorId, totalCopies
- **Borrow** - id, userId, bookId, borrowedAt, returnedAt

### Relationships

- Book → Author (many-to-one)
- Borrow → User (many-to-one)
- Borrow → Book (many-to-one)

## Testing

See **[DEMO.md](./DEMO.md)** for a comprehensive testing guide including:
- Step-by-step testing scenarios
- Expected behavior
- API testing examples
- Troubleshooting tips

## Development Scripts

### Backend

```powershell
npm run start          # Start production build
npm run start:dev      # Start with hot-reload
npm run prisma:generate # Generate Prisma client
npm run prisma:migrate # Run migrations
npm run prisma:seed    # Seed database
```

### Frontend

```powershell
npm run dev      # Start dev server
npm run build    # Build for production
npm run preview  # Preview production build
```

## Production Considerations

For production deployment, consider:

1. **Environment Variables:**
   - Use strong JWT secret
   - Configure secure database credentials
   - Set appropriate CORS origins

2. **Database:**
   - Use managed PostgreSQL (AWS RDS, Azure Database, etc.)
   - Enable SSL connections
   - Regular backups

3. **Backend:**
   - Build TypeScript: `npm run build`
   - Use process manager (PM2, systemd)
   - Enable rate limiting
   - Add request validation

4. **Frontend:**
   - Build production bundle: `npm run build`
   - Serve with Nginx or CDN
   - Enable HTTPS
   - Configure API base URL via environment variable

## Troubleshooting

**"Port 5432 already in use":**
- Stop existing PostgreSQL service or change port in `docker-compose.yml`

**Backend errors on start:**
- Ensure `.env` file exists in backend folder
- Run `npx prisma generate` again
- Check database connection string

**Frontend can't connect to API:**
- Verify backend is running on port 3001
- Check for CORS errors in browser console
- Ensure API base URL is correct in `frontend/src/api/client.ts`

**Database reset:**
```powershell
docker-compose down -v
docker-compose up -d
cd backend
npx prisma migrate dev
npm run prisma:seed
```

## License

MIT

## Support

For issues or questions, refer to:
- NestJS: https://docs.nestjs.com
- Prisma: https://www.prisma.io/docs
- React: https://react.dev
