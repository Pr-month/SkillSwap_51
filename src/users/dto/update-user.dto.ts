import { IsOptional, IsString, IsDateString, IsEnum, MinLength, MaxLength } from 'class-validator';
import { userGender } from '../../common/enums/users.enums';

export class UpdateUserDto {
  @IsOptional()
  @IsString()
  @MinLength(2)
  @MaxLength(100)
  name?: string;

  @IsOptional()
  @IsString()
  @MaxLength(500)
  about?: string;

  @IsOptional()
  @IsDateString()
  birthdate?: string;

  @IsOptional()
  @IsString()
  @MaxLength(100)
  city?: string;

  @IsOptional()
  @IsEnum(userGender)
  gender?: userGender;

  @IsOptional()
  @IsString()
  avatar?: string;
}