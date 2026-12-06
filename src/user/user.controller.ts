import { Controller, Get, Post, Body, ParseUUIDPipe, Put, Param } from '@nestjs/common';
import {  UsersService } from './user.service.js';
import { createuserdto } from './dto/create-user.dto.js'; 
import { AssignRolesDto } from '../roles/dto/assign-roles.dto.js';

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

  @Get(':userId/roles')
    getRoles(@Param('userId', ParseUUIDPipe) userId: string) {
        return this.userService.getRoles(userId);
    }

    @Put(':userId/roles')
    assignRoles(
        @Param('userId', ParseUUIDPipe) userId: string,
        @Body() dto: AssignRolesDto,
    ) {
        return this.userService.assignRoles(userId, dto);
    }
}