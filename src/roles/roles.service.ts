import {
    BadRequestException,
    ConflictException,
    Injectable,
    NotFoundException,
} from '@nestjs/common';
import { InjectRepository } from '@nestjs/typeorm';
import { In, Repository } from 'typeorm';
import { Role } from './entities/role.entity.js';
import { Permission } from '../permissions/entities/permissions.entity.js';
import { CreateRoleDto } from './dto/create-role.dto.js';
import { UpdateRoleDto } from './dto/update-role.dto.js';
import { AssignPermissionsDto } from '../permissions/dto/assign-permissions.dto.js';

@Injectable()
export class RolesService {
    constructor(
        @InjectRepository(Role)
        private readonly roleRepository: Repository<Role>,
        @InjectRepository(Permission)
        private readonly permissionRepository: Repository<Permission>,
    ) {}

    async getPermissions(roleId: string) {
        const role = await this.roleRepository.findOne({
            where: { id: roleId },
            relations: { permissions: true },
        });
        if (!role) {
            throw new NotFoundException('Role tidak ditemukan');
        }

        return {
            statusCode: 200,
            data: {
                roleId: role.id,
                nama: role.nama,
                permissions: role.permissions,
            },
        };
    }

    async assignPermissions(roleId: string, dto: AssignPermissionsDto) {
        const role = await this.roleRepository.findOne({
            where: { id: roleId },
            relations: { permissions: true },
        });
        if (!role) {
            throw new NotFoundException('Role tidak ditemukan');
        }

        const uniqueIds = [...new Set(dto.permissionIds)];
        const permissions = uniqueIds.length
            ? await this.permissionRepository.find({
                  where: { id: In(uniqueIds) },
              })
            : [];

        if (permissions.length !== uniqueIds.length) {
            const foundIds = new Set(permissions.map((p) => p.id));
            const missingIds = uniqueIds.filter((id) => !foundIds.has(id));
            throw new BadRequestException({
                message: 'Sebagian permissionId tidak ditemukan',
                missingIds,
            });
        }

        role.permissions = permissions;
        const saved = await this.roleRepository.save(role);

        return {
            statusCode: 200,
            message: 'Permission pada role berhasil diperbarui',
            data: {
                roleId: saved.id,
                nama: saved.nama,
                permissions: saved.permissions,
            },
        };
    }

    async create(dto: CreateRoleDto) {
        const existing = await this.roleRepository.findOne({
            where: { nama: dto.nama.trim() },
        });
        if (existing) {
            throw new ConflictException('Nama role sudah digunakan');
        }

        const role = this.roleRepository.create({
            nama: dto.nama.trim(),
            description: dto.description ?? null,
        });
        const saved = await this.roleRepository.save(role);

        return {
            statusCode: 201,
            message: 'Role berhasil dibuat',
            data: saved,
        };
    }

    async findAll() {
        const roles = await this.roleRepository.find({
            relations: { permissions: true },
            order: { createdAt: 'DESC' },
        });

        return {
            statusCode: 200,
            data: roles,
        };
    }

    async findOne(id: string) {
        const role = await this.roleRepository.findOne({
            where: { id },
            relations: { permissions: true },
        });
        if (!role) {
            throw new NotFoundException('Role tidak ditemukan');
        }

        return {
            statusCode: 200,
            data: role,
        };
    }

    async update(id: string, dto: UpdateRoleDto) {
        const role = await this.roleRepository.findOne({ where: { id } });
        if (!role) {
            throw new NotFoundException('Role tidak ditemukan');
        }

        if (dto.nama !== undefined) {
            const trimmedNama = dto.nama.trim();
            const duplicate = await this.roleRepository.findOne({
                where: { nama: trimmedNama },
            });
            if (duplicate && duplicate.id !== id) {
                throw new ConflictException('Nama role sudah digunakan');
            }
            role.nama = trimmedNama;
        }

        if (dto.description !== undefined) {
            role.description = dto.description;
        }

        const updated = await this.roleRepository.save(role);

        return {
            statusCode: 200,
            message: 'Role berhasil diperbarui',
            data: updated,
        };
    }

    async remove(id: string) {
        const role = await this.roleRepository.findOne({ where: { id } });
        if (!role) {
            throw new NotFoundException('Role tidak ditemukan');
        }

        await this.roleRepository.softRemove(role);

        return {
            statusCode: 200,
            message: 'Role berhasil dihapus',
        };
    }

    
}