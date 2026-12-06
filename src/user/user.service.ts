import {
    BadRequestException,
    Injectable,
    NotFoundException,
} from '@nestjs/common';
import { InjectRepository } from '@nestjs/typeorm';
import { In, Repository } from 'typeorm';
import { User } from './entities/users-entity.js';
import { Role } from '../roles/entities/role.entity.js';
import { AssignRolesDto } from '../roles/dto/assign-roles.dto.js';

@Injectable()
export class UsersService {
  constructor(
    @InjectRepository(User)
    private readonly userRepository: Repository<User>,
    @InjectRepository(Role)
        private readonly roleRepository: Repository<Role>,
  ) { }

  async findAll() {
    return await this.userRepository.find();
  }

  async findByEmail(email: string): Promise<User | null> {
    return await this.userRepository.findOne({ where: { email } });
  }

  async newUser(userData: { nama: string; email: string; password: string }): Promise<User> {
    const user = this.userRepository.create(userData);
    return await this.userRepository.save(user);
  }

  async updatePassword(id: string, newPassword: string): Promise<void> {
    const user = await this.userRepository.findOne({ where: { id } });
    if (!user) {
      throw new NotFoundException('User tidak ditemukan');
    }
    user.password = newPassword;
    await this.userRepository.save(user);
  }

  async getRoles(userId: string) {
        const user = await this.userRepository.findOne({
            where: { id: userId },
            relations: { roles: true },
        });
        if (!user) {
            throw new NotFoundException('User tidak ditemukan');
        }

        return {
            statusCode: 200,
            data: {
                userId: user.id,
                nama: user.nama,
                roles: user.roles,
            },
        };
    }

    async assignRoles(userId: string, dto: AssignRolesDto) {
        const user = await this.userRepository.findOne({
            where: { id: userId },
            relations: { roles: true },
        });
        if (!user) {
            throw new NotFoundException('User tidak ditemukan');
        }

        const uniqueIds = [...new Set(dto.roleIds)];
        const roles = uniqueIds.length
            ? await this.roleRepository.find({
                  where: { id: In(uniqueIds) },
              })
            : [];

        if (roles.length !== uniqueIds.length) {
            const foundIds = new Set(roles.map((r) => r.id));
            const missingIds = uniqueIds.filter((id) => !foundIds.has(id));
            throw new BadRequestException({
                message: 'Sebagian roleId tidak ditemukan',
                missingIds,
            });
        }

        user.roles = roles;
        const saved = await this.userRepository.save(user);

        return {
            statusCode: 200,
            message: 'Role pada user berhasil diperbarui',
            data: {
                userId: saved.id,
                nama: saved.nama,
                roles: saved.roles,
            },
        };
    }
}