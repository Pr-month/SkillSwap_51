import {
  IsNotEmpty,
  ArrayNotEmpty,
  ArrayUnique,
  IsArray,
  IsDateString,
  IsEmail,
  IsEnum,
  IsInt,
  IsOptional,
  IsPositive,
  IsString,
  Matches,
  MinLength,
} from 'class-validator';
import { userGender } from '../../common/enums/users.enums';

export class RegisterUserDto {
  @IsNotEmpty()
  @IsEmail()
  email!: string;

  @IsNotEmpty()
  @IsString()
  @MinLength(8)
  @Matches(/\S/)
  password!: string;

  @IsString()
  @Matches(/\S/)
  name!: string;

  @IsDateString({ strict: true })
  @Matches(/^\d{4}-\d{2}-\d{2}$/)
  birthdate!: string;

  @IsOptional()
  @IsEnum(userGender)
  gender?: userGender;

  @IsString()
  @Matches(/\S/)
  city!: string;

  @IsOptional()
  @IsString()
  @Matches(/\S/)
  avatar?: string;

  @IsInt()
  @IsPositive()
  wantToLearnCategoryId!: number;

  @IsArray()
  @ArrayNotEmpty()
  @ArrayUnique()
  @IsInt({ each: true })
  @IsPositive({ each: true })
  wantToLearnSubcategoryIds!: number[];

  @IsString()
  @Matches(/\S/)
  skillName!: string;

  @IsInt()
  @IsPositive()
  skillCategoryId!: number;

  @IsInt()
  @IsPositive()
  skillSubcategoryId!: number;

  @IsString()
  @Matches(/\S/)
  skillDescription!: string;

  @IsOptional()
  @IsArray()
  @IsString({ each: true })
  @Matches(/\S/, { each: true })
  skillImages?: string[];
}
