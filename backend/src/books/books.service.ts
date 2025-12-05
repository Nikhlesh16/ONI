import { Injectable, NotFoundException } from '@nestjs/common'
import { PrismaService } from '../prisma.service'

@Injectable()
export class BooksService {
  constructor(private prisma: PrismaService) {}

  create(data: { title: string; description?: string; authorId: string; totalCopies?: number }) {
    return this.prisma.book.create({ data })
  }

  async findAll(search?: string, authorId?: string) {
    const where: any = {}
    if (search) {
      where.OR = [
        { title: { contains: search, mode: 'insensitive' } },
        { description: { contains: search, mode: 'insensitive' } }
      ]
    }
    if (authorId) where.authorId = authorId
    return this.prisma.book.findMany({ where, include: { author: true, borrows: true } })
  }

  async findById(id: string) {
    const b = await this.prisma.book.findUnique({ where: { id }, include: { author: true, borrows: true } })
    if (!b) throw new NotFoundException()
    return b
  }

  update(id: string, data: { title?: string; description?: string; authorId?: string; totalCopies?: number }) {
    return this.prisma.book.update({ where: { id }, data })
  }

  async delete(id: string) {
    // Delete all borrow records first to avoid foreign key constraint
    await this.prisma.borrow.deleteMany({ where: { bookId: id } })
    return this.prisma.book.delete({ where: { id } })
  }

  async availability(id: string) {
    const book = await this.findById(id)
    const borrowed = book.borrows.filter((b: any) => !b.returnedAt).length
    return { total: book.totalCopies, borrowed, available: book.totalCopies - borrowed }
  }
}
