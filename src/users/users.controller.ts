import { Controller, Get, Post, Body, Put, Patch, Param, Delete } from '@nestjs/common';
import { UsersService } from './users.service';
import { SignupUserDto } from './dto/signup-user.dto';

@Controller('users')
export class UsersController {
  constructor(private readonly usersService: UsersService) {}

  @Post()
  signUp(@Body() signupUserDto: SignupUserDto) {
    return this.usersService.signUp(signupUserDto);
  }

    @Get()
  getAllUsers() {
    return this.usersService.getAllUsers()
  }

  @Put()
  updateEmail(@Body() body : any) {
    return this.usersService.updateEmail(body);
  }
}
