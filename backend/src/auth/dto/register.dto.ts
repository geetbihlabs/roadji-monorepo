import { IsEmail, IsString, MinLength, MaxLength, Matches, IsEnum } from 'class-validator';

export class RegisterDto {
  @IsString()
  @MinLength(2)
  name: string;

  @IsEmail()
  email: string;

  @IsString()
  @MinLength(10)
  @MaxLength(10)
  @Matches(/^[6-9]\d{9}$/, { message: 'Phone must be a valid 10-digit Indian mobile number' })
  phone: string;

  @IsString()
  @MinLength(6)
  password: string;

  @IsEnum(['CUSTOMER', 'HOST'])
  role: 'CUSTOMER' | 'HOST';
}
