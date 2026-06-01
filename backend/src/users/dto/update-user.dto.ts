import { IsString, IsEnum, IsOptional } from 'class-validator';

export class UpdateUserDto {
  @IsOptional()
  @IsString()
  name?: string;

  @IsOptional()
  @IsString()
  avatar?: string;

  @IsOptional()
  @IsEnum(['CUSTOMER', 'HOST', 'ADMIN'])
  role?: string;

  @IsOptional()
  @IsString()
  phone?: string;
}
