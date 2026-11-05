import { Module } from '@nestjs/common';
import { TypeOrmModule } from '@nestjs/typeorm'; 
import { UsersService } from './user.service.js';
import { UserController } from './user.controller.js';
import { User } from './entities/users-entity.js'; 
@Module({
  imports: [
    TypeOrmModule.forFeature([User]) 
  ],
  controllers: [UserController],
  providers: [UsersService],
  exports: [UsersService],
})
export class UserModule {}