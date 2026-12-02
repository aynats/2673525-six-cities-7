import { IsEmail, IsEnum, IsOptional, IsString, Length } from 'class-validator';
import { UserType, UserTypeEnum } from '../../../types/index.js';

export class CreateUserDto {
  @IsEmail()
  public email!: string;

  @IsOptional()
  @IsString()
  public avatarUrl?: string;

  @IsString()
  @Length(1, 15)
  public name!: string;

  @IsEnum(UserTypeEnum)
  public type!: UserType;

  @IsString()
  @Length(6, 12)
  public password!: string;
}
