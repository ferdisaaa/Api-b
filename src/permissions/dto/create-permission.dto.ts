import { IsNotEmpty, IsOptional, IsString, MaxLength } from 'class-validator';

export class CreatePermissionDto {
    @IsString()
    @IsNotEmpty()
    @MaxLength(65)
    nama: string;

    @IsString()
    @IsOptional()
    description?: string | null;
}