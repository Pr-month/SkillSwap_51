import { PartialType } from '@nestjs/mapped-types';
import { Type } from 'class-transformer';
import { IsString, IsNotEmpty, MinLength, MaxLength, IsOptional, IsInt, IsPositive } from 'class-validator';

// DTO для создания категории (POST /categories)
export class CreateCategoryDto {
  @IsString()
  @IsNotEmpty()
  @MinLength(2)
  @MaxLength(100)
  name!: string;

  // parentId (id родительской категории) - если не передан или null → основная категория, передан → подкатегория
  @IsOptional()
  @Type(() => Number)
  @IsInt()
  @IsPositive()
  parentId?: number;
}

// DTO для обновления категории (PATCH /categories/:id) - все поля CreateCategoryDto становятся необязательными
export class UpdateCategoryDto extends PartialType(CreateCategoryDto) {}