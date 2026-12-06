import { ArrayUnique, IsArray, IsUUID } from 'class-validator';

export class AssignRolesDto {
    @IsArray()
    @ArrayUnique()
    @IsUUID('4', { each: true })
    roleIds: string[];
}