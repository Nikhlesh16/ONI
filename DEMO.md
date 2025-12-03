# Library Management System - Demo Testing Script

This guide provides step-by-step instructions for reviewers to test all features of the application.

## Prerequisites

- Docker installed and running
- Node.js (v16+) and npm installed

## Setup

1. **Start PostgreSQL database:**

```powershell
docker-compose up -d
```

2. **Setup Backend:**

```powershell
cd backend
npm install
npx prisma generate
npx prisma migrate dev --name init
npm run prisma:seed
```

This creates:
- Admin account: `admin@example.com` / `password`
- User account: `user@example.com` / `password`
- Sample authors: Jane Austen, George Orwell
- Sample books: Pride and Prejudice (3 copies), 1984 (2 copies)
- One sample borrow for the user

3. **Start Backend Server:**

```powershell
npm run start:dev
```

Backend runs on `http://localhost:3001`

4. **Setup Frontend (in a new terminal):**

```powershell
cd frontend
npm install
npm run dev
```

Frontend runs on `http://localhost:3000`

## Testing Scenarios

### 1. Login Flow

1. Open browser to `http://localhost:3000`
2. You'll be redirected to login page
3. Login as regular user: `user@example.com` / `password`
4. Verify redirect to Books page
5. Check that navbar shows user email and role (USER)

### 2. View Books (User)

1. On Books page, verify you see 2 books:
   - Pride and Prejudice (Available: 3/3)
   - 1984 (Available: 1/2) - one copy already borrowed by user
2. Test search: type "pride" in search box, verify filtering works
3. Test author filter: select "George Orwell", verify only 1984 shows
4. Clear filters to see all books

### 3. Borrow a Book (User)

1. Click "Borrow" button on "Pride and Prejudice"
2. Verify success alert
3. Verify book availability now shows 2/3
4. Try to borrow when available copies = 0 (after 3 borrows), verify error

### 4. View Borrowed Books (User)

1. Click "My Borrows" in navbar
2. Verify you see your borrowed book(s) including:
   - Book title
   - Author name
   - Borrowed date
   - Return status
3. Click "Return" button on one of your active borrows
4. Verify "Returned At" column updates

### 5. Authors Page (User)

1. Click "Authors" in navbar
2. Verify you see 2 authors with their bios
3. Verify book count shows for each author
4. Verify no "Add Author" or "Edit/Delete" buttons (user doesn't have permissions)

### 6. Logout and Login as Admin

1. Click "Logout" button
2. Login as admin: `admin@example.com` / `password`
3. Verify navbar shows role as ADMIN

### 7. Manage Authors (Admin)

1. Click "Authors" in navbar
2. Click "Add Author" button
3. Fill in:
   - Name: "Mark Twain"
   - Bio: "American writer and humorist"
4. Click "Save"
5. Verify new author appears in list
6. Click "Edit" on Mark Twain
7. Update bio and save
8. Verify changes reflected
9. (Optional) Delete an author without books

### 8. Manage Books (Admin)

1. Click "Books" in navbar
2. Click "Add Book" button
3. Fill in:
   - Title: "Adventures of Huckleberry Finn"
   - Description: "A classic American novel"
   - Author: Select "Mark Twain"
   - Total Copies: 5
4. Click "Save"
5. Verify new book appears
6. Click "Edit" on the new book
7. Update total copies to 3 and save
8. Verify availability updates
9. Click "Delete" on the book
10. Confirm deletion

### 9. View All Borrows (Admin)

1. Click "My Borrows" in navbar (shows "All Borrows" for admin)
2. Verify table shows borrows from all users including:
   - User email
   - Book title
   - Author name
   - Borrow/return dates
3. Test returning a book for another user

### 10. API Testing (Optional)

Test endpoints with curl or Postman:

**Login:**
```powershell
curl -X POST http://localhost:3001/auth/login -H "Content-Type: application/json" -d '{\"email\":\"admin@example.com\",\"password\":\"password\"}'
```

**List Books (no auth needed):**
```powershell
curl http://localhost:3001/books
```

**Create Book (admin only - use token from login):**
```powershell
curl -X POST http://localhost:3001/books -H "Content-Type: application/json" -H "Authorization: Bearer YOUR_TOKEN" -d '{\"title\":\"Test Book\",\"authorId\":\"AUTHOR_ID\",\"totalCopies\":2}'
```

## Expected Behavior Summary

✅ **Authentication:**
- JWT tokens stored in localStorage
- Protected routes redirect to login
- Logout clears token and redirects

✅ **Authorization:**
- Regular users can view, search, borrow, and return books
- Admins can additionally create, edit, and delete authors and books
- Admin sees all borrows; users see only their own

✅ **Books:**
- Search and filter work correctly
- Availability calculated in real-time
- Cannot borrow when no copies available

✅ **Error Handling:**
- User-friendly error messages
- Validation on forms
- API errors displayed to user

## Troubleshooting

**Backend won't start:**
- Ensure PostgreSQL is running: `docker ps`
- Check .env file exists in backend folder
- Run `npx prisma generate` again

**Frontend won't connect:**
- Verify backend is running on port 3001
- Check browser console for CORS errors
- Ensure frontend is running on port 3000

**Database issues:**
- Reset database: `docker-compose down -v` then restart setup
- Re-run migrations: `npx prisma migrate reset`
