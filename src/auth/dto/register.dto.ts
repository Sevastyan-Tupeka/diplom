import { IsEmail, IsOptional, IsString } from 'class-validator';

export class RegisterDto {
  @IsEmail()
  email: string;

  @IsString()
  userPassword: string;

  @IsString()
  name: string;

  @IsOptional()
  role?: 'admin' | 'user';
}
