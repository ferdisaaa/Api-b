import { IsNotEmpty, IsOptional, IsString, MaxLength } from 'class-validator';

export class CreateRoleDto {
    @IsString()
    @IsNotEmpty()
    @MaxLength(65)
    nama: string;

    @IsString()
    @IsOptional()
    description?: string | null;
}