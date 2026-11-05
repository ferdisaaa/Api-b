import { Controller, Get, Post, Body } from '@nestjs/common';
import {  UsersService } from './user.service.js';
import { createuserdto } from './dto/create-user.dto.js'; 

@Controller('users')
export class UserController {
  constructor(private readonly userService: UsersService) {}

  @Get()
  findAll() {
    return this.userService.findAll(); 
  }

  @Post()
  create(@Body() createUserDto: createuserdto) {
    return this.userService.newUser(createUserDto); 
  }
}