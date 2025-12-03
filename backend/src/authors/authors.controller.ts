import { Controller, Get, Post, Body, Param, Put, Delete, UseGuards } from '@nestjs/common'
import { AuthorsService } from './authors.service'
import { JwtGuard } from '../auth/jwt.guard'
import { RolesGuard } from '../auth/roles.guard'

@Controller('authors')
export class AuthorsController {
  constructor(private authors: AuthorsService) {}

  @Get()
  list() {
    return this.authors.findAll()
  }

  @Get(':id')
  get(@Param('id') id: string) {
    return this.authors.findById(id)
  }

  @UseGuards(JwtGuard, new RolesGuard('ADMIN'))
  @Post()
  create(@Body() dto: { name: string; bio?: string }) {
    return this.authors.create(dto)
  }

  @UseGuards(JwtGuard, new RolesGuard('ADMIN'))
  @Put(':id')
  update(@Param('id') id: string, @Body() dto: { name?: string; bio?: string }) {
    return this.authors.update(id, dto)
  }

  @UseGuards(JwtGuard, new RolesGuard('ADMIN'))
  @Delete(':id')
  remove(@Param('id') id: string) {
    return this.authors.delete(id)
  }
}
