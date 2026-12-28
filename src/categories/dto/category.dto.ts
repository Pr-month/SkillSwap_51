import { IsString, IsNotEmpty, MinLength, MaxLength, IsOptional, IsInt, IsPositive } from 'class-validator';
import { Type } from 'class-transformer';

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