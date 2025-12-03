import { Controller, Get, Post, Body, Param, Put, Delete, UseGuards, Query } from '@nestjs/common'
import { BooksService } from './books.service'
import { JwtGuard } from '../auth/jwt.guard'
import { RolesGuard } from '../auth/roles.guard'

@Controller('books')
export class BooksController {
  constructor(private books: BooksService) {}

  @Get()
  list(@Query('search') search?: string, @Query('authorId') authorId?: string) {
    return this.books.findAll(search, authorId)
  }

  @Get(':id')
  get(@Param('id') id: string) {
    return this.books.findById(id)
  }

  @Get(':id/availability')
  availability(@Param('id') id: string) {
    return this.books.availability(id)
  }

  @UseGuards(JwtGuard)
  @UseGuards(new RolesGuard('ADMIN'))
  @Post()
  create(@Body() dto: { title: string; description?: string; authorId: string; totalCopies?: number }) {
    return this.books.create(dto)
  }

  @UseGuards(JwtGuard)
  @UseGuards(new RolesGuard('ADMIN'))
  @Put(':id')
  update(@Param('id') id: string, @Body() dto: { title?: string; description?: string; authorId?: string; totalCopies?: number }) {
    return this.books.update(id, dto)
  }

  @UseGuards(JwtGuard)
  @UseGuards(new RolesGuard('ADMIN'))
  @Delete(':id')
  remove(@Param('id') id: string) {
    return this.books.delete(id)
  }
}
