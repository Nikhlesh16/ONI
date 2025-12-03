import { Controller, Post, Body, Get, Param, Put, UseGuards, Req } from '@nestjs/common'
import { BorrowsService } from './borrows.service'
import { JwtGuard } from '../auth/jwt.guard'
import { RolesGuard } from '../auth/roles.guard'

@Controller('borrows')
export class BorrowsController {
  constructor(private borrows: BorrowsService) {}

  @UseGuards(JwtGuard)
  @Post()
  borrow(@Req() req: any, @Body() dto: { bookId: string }) {
    return this.borrows.borrow(req.user.sub, dto.bookId)
  }

  @UseGuards(JwtGuard)
  @Put(':id/return')
  returnBook(@Param('id') id: string) {
    return this.borrows.returnBook(id)
  }

  @UseGuards(JwtGuard)
  @Get('my')
  myBorrows(@Req() req: any) {
    return this.borrows.myBorrows(req.user.sub)
  }

  @UseGuards(JwtGuard)
  @UseGuards(new RolesGuard('ADMIN'))
  @Get()
  all() {
    return this.borrows.allBorrows()
  }
}
