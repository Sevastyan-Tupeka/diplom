import { IsEmail, IsOptional, IsString } from 'class-validator';

export class LoginDto {
  @IsEmail()
  email: string;

  @IsString()
  userPassword: string;

  @IsString()
  name: string;

  @IsOptional()
  role?: 'admin' | 'user';
}
