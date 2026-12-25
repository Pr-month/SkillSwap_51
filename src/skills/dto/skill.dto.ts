import { IsString, IsNotEmpty, MinLength, MaxLength } from 'class-validator';

export class SkillDto {
  @IsString()
  @IsNotEmpty()
  @MinLength(2)
  @MaxLength(100)
  title: string;

  @IsString()
  @IsNotEmpty()
  @MaxLength(1000)
  description: string;

  @IsString()
  image: string;

  @IsString()
  @IsNotEmpty()
  categoryId: string;
}