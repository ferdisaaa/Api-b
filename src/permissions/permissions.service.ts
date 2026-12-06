import {
    ConflictException,
    Injectable,
    NotFoundException,
} from '@nestjs/common';
import { InjectRepository } from '@nestjs/typeorm';
import { Repository } from 'typeorm';
import { Permission } from './entities/permissions.entity.js';
import { CreatePermissionDto } from './dto/create-permission.dto.js';
import { UpdatePermissionDto } from './dto/update-permission.dto.js';

@Injectable()
export class PermissionsService {
    constructor(
        @InjectRepository(Permission)
        private readonly permissionRepository: Repository<Permission>,
    ) {}

    async create(dto: CreatePermissionDto) {
        const existing = await this.permissionRepository.findOne({
            where: { nama: dto.nama.trim() },
        });
        if (existing) {
            throw new ConflictException('Nama permission sudah digunakan');
        }

        const permission = this.permissionRepository.create({
            nama: dto.nama.trim(),
            description: dto.description ?? null,
        });
        const saved = await this.permissionRepository.save(permission);

        return {
            statusCode: 201,
            message: 'Permission berhasil dibuat',
            data: saved,
        };
    }

    async findAll() {
        const permissions = await this.permissionRepository.find({
            order: { createdAt: 'DESC' },
        });

        return {
            statusCode: 200,
            data: permissions,
        };
    }

    async findOne(id: string) {
        const permission = await this.permissionRepository.findOne({
            where: { id },
        });
        if (!permission) {
            throw new NotFoundException('Permission tidak ditemukan');
        }

        return {
            statusCode: 200,
            data: permission,
        };
    }

    async update(id: string, dto: UpdatePermissionDto) {
        const permission = await this.permissionRepository.findOne({
            where: { id },
        });
        if (!permission) {
            throw new NotFoundException('Permission tidak ditemukan');
        }

        if (dto.nama !== undefined) {
            const trimmedNama = dto.nama.trim();
            const duplicate = await this.permissionRepository.findOne({
                where: { nama: trimmedNama },
            });
            if (duplicate && duplicate.id !== id) {
                throw new ConflictException('Nama permission sudah digunakan');
            }
            permission.nama = trimmedNama;
        }

        if (dto.description !== undefined) {
            permission.description = dto.description;
        }

        const updated = await this.permissionRepository.save(permission);

        return {
            statusCode: 200,
            message: 'Permission berhasil diperbarui',
            data: updated,
        };
    }

    async remove(id: string) {
        const permission = await this.permissionRepository.findOne({
            where: { id },
        });
        if (!permission) {
            throw new NotFoundException('Permission tidak ditemukan');
        }

        await this.permissionRepository.softRemove(permission);

        return {
            statusCode: 200,
            message: 'Permission berhasil dihapus',
        };
    }
}