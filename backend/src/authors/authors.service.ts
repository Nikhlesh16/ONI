import { Injectable, NotFoundException } from '@nestjs/common'
import { PrismaService } from '../prisma.service'

@Injectable()
export class AuthorsService {
  constructor(private prisma: PrismaService) {}

  create(data: { name: string; bio?: string }) {
    return this.prisma.author.create({ data })
  }

  findAll() {
    return this.prisma.author.findMany({ include: { books: true } })
  }

  async findById(id: string) {
    const author = await this.prisma.author.findUnique({ 
      where: { id }, 
      include: { books: true } 
    })
    if (!author) throw new NotFoundException('Author not found')
    return author
  }

  update(id: string, data: { name?: string; bio?: string }) {
    return this.prisma.author.update({ where: { id }, data })
  }

  async delete(id: string) {
    // First get all books by this author
    const books = await this.prisma.book.findMany({ where: { authorId: id } })
    // Delete all borrows for each book
    for (const book of books) {
      await this.prisma.borrow.deleteMany({ where: { bookId: book.id } })
    }
    // Delete all books by this author
    await this.prisma.book.deleteMany({ where: { authorId: id } })
    // Finally delete the author
    return this.prisma.author.delete({ where: { id } })
  }
}
