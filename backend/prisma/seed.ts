import { PrismaClient } from '@prisma/client'
import * as bcrypt from 'bcrypt'

const prisma = new PrismaClient()

async function main() {
  const password = await bcrypt.hash('password', 10)

  const admin = await prisma.user.upsert({
    where: { email: 'admin@example.com' },
    update: {},
    create: {
      email: 'admin@example.com',
      name: 'Admin',
      password,
      role: 'ADMIN'
    }
  })

  const user = await prisma.user.upsert({
    where: { email: 'user@example.com' },
    update: {},
    create: {
      email: 'user@example.com',
      name: 'Regular User',
      password,
      role: 'USER'
    }
  })

  const author1 = await prisma.author.upsert({
    where: { name: 'Jane Austen' },
    update: {},
    create: { name: 'Jane Austen', bio: 'English novelist known for romance and social commentary.' }
  })

  const author2 = await prisma.author.upsert({
    where: { name: 'George Orwell' },
    update: {},
    create: { name: 'George Orwell', bio: 'English novelist, essayist, and critic.' }
  })

  const book1 = await prisma.book.upsert({
    where: { title: 'Pride and Prejudice' },
    update: {},
    create: {
      title: 'Pride and Prejudice',
      description: 'A classic novel of manners.',
      authorId: author1.id,
      totalCopies: 3
    }
  })

  const book2 = await prisma.book.upsert({
    where: { title: '1984' },
    update: {},
    create: {
      title: '1984',
      description: 'Dystopian social science fiction novel.',
      authorId: author2.id,
      totalCopies: 2
    }
  })

  // Create a sample borrow
  const existingBorrow = await prisma.borrow.findFirst({
    where: { userId: user.id, bookId: book2.id, returnedAt: null }
  })

  if (!existingBorrow) {
    await prisma.borrow.create({
      data: { userId: user.id, bookId: book2.id }
    })
  }

  console.log('Seed data created successfully!')
  console.log('Admin:', admin.email)
  console.log('User:', user.email)
}

main()
  .catch((e) => {
    console.error(e)
    process.exit(1)
  })
  .finally(async () => {
    await prisma.$disconnect()
  })
