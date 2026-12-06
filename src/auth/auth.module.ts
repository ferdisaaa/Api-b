import { Module } from '@nestjs/common';
import { AuthController } from './auth.controller.js';
import { AuthService } from './auth.service.js';
import { UsersModule } from '../user/user.module.js';
import { User } from '../user/entities/users-entity.js';

@Module({
  imports: [UsersModule, User],
  controllers: [AuthController],
  providers: [AuthService]
})
export class AuthModule { }