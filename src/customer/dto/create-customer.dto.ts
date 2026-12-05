import { IsEmail, IsNotEmpty, IsString, IsOptional, MaxLength } from 'class-validator';

export class CreateCustomerDto {
  @IsNotEmpty({ message: 'Nama customer harus diisi' })
  @IsString({ message: 'Nama customer harus berupa teks' })
  @MaxLength(100, { message: 'Nama maksimal 100 karakter' })
  name: string;

  @IsNotEmpty({ message: 'Email harus diisi' })
  @IsEmail({}, { message: 'Format email tidak valid' })
  email: string;

  @IsOptional()
  @IsString({ message: 'Nomor telepon harus berupa teks' })
  phone?: string;
}