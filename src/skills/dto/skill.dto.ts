import { PartialType } from '@nestjs/mapped-types';
import { Type } from 'class-transformer';
import { IsString, IsNotEmpty, MinLength, MaxLength, IsInt, IsPositive, IsOptional, Min, Max } from 'class-validator';

// DTO для создания навыка (POST /skills)
export class CreateSkillDto {
  @IsString()
  @IsNotEmpty()
  @MinLength(2)
  @MaxLength(100)
  title!: string;

  @IsString()
  @IsNotEmpty()
  @MaxLength(1000)
  description!: string;

  @IsString()
  @IsNotEmpty()
  image!: string;

  @IsInt()
  @IsPositive()
  categoryId!: number;
}

// DTO для обновления навыка (PATCH /skills/:id) - все поля CreateSkillDto становятся необязательными
export class UpdateSkillDto extends PartialType(CreateSkillDto) {}

// DTO для query-параметров списка (GET /skills)
export class SkillsQueryDto {
  @IsOptional()
  @Type(() => Number)
  @IsInt()
  @Min(1)
  page: number = 1;

  @IsOptional()
  @Type(() => Number)
  @IsInt()
  @Min(1)
  @Max(100)
  limit: number = 20;

  @IsOptional()
  @IsString()
  search: string = '';

  @IsOptional()
  @Type(() => Number)
  @IsInt()
  category?: number;
}