import { Module } from '@nestjs/common'
import { PrismaService } from './prisma.service'
import { AuthModule } from './auth/auth.module'
import { UsersModule } from './users/users.module'
import { AuthorsModule } from './authors/authors.module'
import { BooksModule } from './books/books.module'
import { BorrowsModule } from './borrows/borrows.module'

@Module({
  imports: [AuthModule, UsersModule, AuthorsModule, BooksModule, BorrowsModule],
  providers: [PrismaService],
  exports: [PrismaService]
})
export class AppModule {}
