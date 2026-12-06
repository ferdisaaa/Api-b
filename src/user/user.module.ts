import { Module } from '@nestjs/common';
import { TypeOrmModule } from '@nestjs/typeorm';
import { User } from './entities/users-entity.js';
import { Role } from '../roles/entities/role.entity.js';
import { UsersService } from './user.service.js';
import { UserController } from './user.controller.js';

@Module({
    imports: [TypeOrmModule.forFeature([User, Role])],
    controllers: [UserController],
    providers: [UsersService],
    exports: [UsersService],
})
export class UsersModule {}