import { Injectable, BadRequestException, NotFoundException } from '@nestjs/common'
import { PrismaService } from '../prisma.service'

@Injectable()
export class BorrowsService {
  constructor(private prisma: PrismaService) {}

  async borrow(userId: string, bookId: string) {
    const book = await this.prisma.book.findUnique({ where: { id: bookId }, include: { borrows: true } })
    if (!book) throw new NotFoundException('Book not found')
    const active = book.borrows.filter((b: any) => !b.returnedAt).length
    if (active >= book.totalCopies) throw new BadRequestException('No copies available')
    return this.prisma.borrow.create({ data: { userId, bookId } })
  }

  async returnBook(borrowId: string) {
    return this.prisma.borrow.update({ where: { id: borrowId }, data: { returnedAt: new Date() } })
  }

  async myBorrows(userId: string) {
    return this.prisma.borrow.findMany({ where: { userId }, include: { book: { include: { author: true } } } })
  }

  async allBorrows() {
    return this.prisma.borrow.findMany({ include: { user: true, book: { include: { author: true } } } })
  }
}
