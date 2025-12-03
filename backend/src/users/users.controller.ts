import { Controller, Post, Body, Get, UseGuards, Req } from '@nestjs/common'
import { UsersService } from './users.service'
import { JwtGuard } from '../auth/jwt.guard'
import { RolesGuard } from '../auth/roles.guard'

class CreateUserDto {
  email!: string
  password!: string
  name?: string
}

@Controller('users')
export class UsersController {
  constructor(private usersService: UsersService) {}

  @UseGuards(JwtGuard, new RolesGuard('ADMIN'))
  @Post()
  async create(@Body() dto: CreateUserDto) {
    return this.usersService.create(dto)
  }

  @UseGuards(JwtGuard)
  @Get('me')
  async me(@Req() req: any) {
    return this.usersService.findById(req.user.sub)
  }

  @UseGuards(JwtGuard, new RolesGuard('ADMIN'))
  @Get()
  async list() {
    return this.usersService.findAll()
  }

  @UseGuards(JwtGuard, new RolesGuard('ADMIN'))
  @Get('with-borrows')
  async listWithBorrows() {
    return this.usersService.findAllWithBorrows()
  }
}
