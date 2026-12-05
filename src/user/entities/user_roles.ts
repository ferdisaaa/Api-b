import { Column, Entity, PrimaryGeneratedColumn, } from 'typeorm';

@Entity({ name: 'user_roles' })
export class user {
    @PrimaryGeneratedColumn('uuid')
    user_id: string;

    @Column({ type: 'uuid', })
    role_id: string;

}