# Verification & Commands Cheat Sheet

## Initial Setup Commands

### 1. Start Database
```powershell
docker-compose up -d
docker ps  # Verify PostgreSQL is running
```

### 2. Backend Setup
```powershell
cd backend
npm install
npx prisma generate
npx prisma migrate dev --name init
npm run prisma:seed
npm run start:dev
```

### 3. Frontend Setup (New Terminal)
```powershell
cd frontend
npm install
npm run dev
```

## Verification Commands

### Check Backend is Running
```powershell
# Should return "Cannot GET /"
curl http://localhost:3001

# Test login endpoint
curl -X POST http://localhost:3001/auth/login -H "Content-Type: application/json" -d '{\"email\":\"user@example.com\",\"password\":\"password\"}'
```

### Check Database
```powershell
cd backend
npx prisma studio  # Opens GUI at http://localhost:5555
```

### Check Frontend
Open browser: http://localhost:3000

## Common Operations

### Reset Database
```powershell
cd backend
npx prisma migrate reset  # Resets and re-seeds
```

### View Database Schema
```powershell
cd backend
npx prisma db pull
npx prisma format
```

### Stop Everything
```powershell
# Stop Docker
docker-compose down

# Stop backend (Ctrl+C in terminal)
# Stop frontend (Ctrl+C in terminal)
```

### Clean Restart
```powershell
# Remove all data
docker-compose down -v

# Start fresh
docker-compose up -d
cd backend
npx prisma migrate dev
npm run prisma:seed
npm run start:dev
```

## API Testing Examples

### Login
```powershell
curl -X POST http://localhost:3001/auth/login -H "Content-Type: application/json" -d '{\"email\":\"admin@example.com\",\"password\":\"password\"}'
```

### Get Books (No Auth)
```powershell
curl http://localhost:3001/books
```

### Get Current User (With Token)
```powershell
curl http://localhost:3001/users/me -H "Authorization: Bearer YOUR_TOKEN_HERE"
```

### Create Author (Admin Only)
```powershell
curl -X POST http://localhost:3001/authors -H "Content-Type: application/json" -H "Authorization: Bearer ADMIN_TOKEN" -d '{\"name\":\"Test Author\",\"bio\":\"Test bio\"}'
```

### Borrow Book
```powershell
curl -X POST http://localhost:3001/borrows -H "Content-Type: application/json" -H "Authorization: Bearer USER_TOKEN" -d '{\"bookId\":\"BOOK_ID_HERE\"}'
```

## File Locations Quick Reference

- Backend: `G:\SIM\ONI\backend`
- Frontend: `G:\SIM\ONI\frontend`
- Database: PostgreSQL in Docker (port 5432)
- Backend API: http://localhost:3001
- Frontend UI: http://localhost:3000

## Troubleshooting Commands

### Backend won't start
```powershell
cd backend
rm -rf node_modules
npm install
npx prisma generate
```

### Frontend won't start
```powershell
cd frontend
rm -rf node_modules
npm install
```

### Database connection issues
```powershell
docker-compose down
docker-compose up -d
# Wait 5 seconds
cd backend
npx prisma db push
```

### Check logs
```powershell
# Docker logs
docker-compose logs -f

# Backend logs - visible in terminal where you ran npm run start:dev
# Frontend logs - visible in terminal where you ran npm run dev
```

## Production Build Commands

### Backend
```powershell
cd backend
npm run build
npm start
```

### Frontend
```powershell
cd frontend
npm run build
npm run preview  # Preview production build
```

## Development Workflow

1. **Start services:**
   ```powershell
   docker-compose up -d
   cd backend && npm run start:dev
   cd frontend && npm run dev
   ```

2. **Make changes:**
   - Backend: Files auto-reload (ts-node)
   - Frontend: Hot module replacement (Vite)

3. **Add database changes:**
   ```powershell
   # Edit prisma/schema.prisma
   npx prisma migrate dev --name description_of_change
   npx prisma generate
   ```

4. **Test changes:**
   - Open http://localhost:3000
   - Use browser DevTools
   - Check terminal logs

## Useful Prisma Commands

```powershell
npx prisma studio           # Visual database editor
npx prisma format           # Format schema
npx prisma validate         # Validate schema
npx prisma migrate dev      # Create migration
npx prisma migrate reset    # Reset database
npx prisma db push          # Push schema without migration
npx prisma generate         # Generate Prisma Client
```

## Testing Checklist

- [ ] Database starts successfully
- [ ] Backend starts on port 3001
- [ ] Frontend starts on port 3000
- [ ] Login with user account works
- [ ] Login with admin account works
- [ ] Books page loads and shows books
- [ ] Search and filter work
- [ ] Borrowing a book works
- [ ] Returning a book works
- [ ] Admin can create/edit/delete authors
- [ ] Admin can create/edit/delete books
- [ ] User cannot access admin features
- [ ] Logout works correctly

All done! 🎉
