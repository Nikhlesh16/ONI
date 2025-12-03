import { Injectable, NotFoundException } from '@nestjs/common'
import { PrismaService } from '../prisma.service'
import * as bcrypt from 'bcrypt'

@Injectable()
export class UsersService {
  constructor(private prisma: PrismaService) {}

  async create(data: { email: string; password: string; name?: string }) {
    const hashed = await bcrypt.hash(data.password, 10)
    const user = await this.prisma.user.create({ 
      data: { ...data, password: hashed } 
    })
    const { password, ...result } = user
    return result
  }

  async findAll() {
    return this.prisma.user.findMany({ 
      select: { id: true, email: true, name: true, role: true, createdAt: true } 
    })
  }

  async findById(id: string) {
    const user = await this.prisma.user.findUnique({ where: { id } })
    if (!user) throw new NotFoundException('User not found')
    const { password, ...result } = user
    return result
  }

  async findAllWithBorrows() {
    const users = await this.prisma.user.findMany({
      select: {
        id: true,
        email: true,
        name: true,
        role: true,
        createdAt: true,
        borrows: {
          select: {
            id: true,
            bookId: true,
            borrowedAt: true,
            returnedAt: true,
            book: {
              select: {
                title: true,
                author: {
                  select: {
                    name: true
                  }
                }
              }
            }
          }
        }
      }
    })
    return users
  }
}
