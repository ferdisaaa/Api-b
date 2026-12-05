import { Column, Entity, PrimaryGeneratedColumn } from 'typeorm';

@Entity({ name: 'role_permissions' })
export class RolePermission {
    @PrimaryGeneratedColumn('uuid')
    role_id: string;

    @Column({ type: 'uuid' })
    permission_id: string;

}