import { Injectable, NotFoundException, BadRequestException } from '@nestjs/common';
import { InjectRepository } from '@nestjs/typeorm';
import { Repository } from 'typeorm';
import { IsNull } from 'typeorm';
import { Category } from './entities/category.entity';
import { CreateCategoryDto, UpdateCategoryDto } from './dto/category.dto';

@Injectable()
export class CategoriesService {
  constructor(
    @InjectRepository(Category)
    private readonly categoriesRepository: Repository<Category>,
  ) {}

  async create(createCategoryDto: CreateCategoryDto): Promise<Category> {
    // Если передан parentId - проверяем, что родитель существует
    if (createCategoryDto.parentId) {
      const parent = await this.categoriesRepository.findOne({
        where: { id: createCategoryDto.parentId },
      });
      if (!parent) {
        throw new NotFoundException('Parent category not found');
      }
    }

    const category = this.categoriesRepository.create({
      name: createCategoryDto.name,
      parentId: createCategoryDto.parentId ?? null,
    });

    return this.categoriesRepository.save(category);
  }

  async findAll(): Promise<Category[]> {
    return this.categoriesRepository.find({
      where: { parentId: IsNull() }, // берём только основные категории
      relations: { children: true }, // подгружаем их подкатегории в поле children
      order: { id: 'ASC' },
    });
  }

  async update(id: number, updateCategoryDto: UpdateCategoryDto): Promise<Category> {
    // Находим категорию по id
    const category = await this.categoriesRepository.findOne({ where: { id } });

    // Нет категории - 404
    if (!category) {
      throw new NotFoundException('Category not found');
    }

    // Если передан parentId - проверяем, что родитель существует и что категория не пытается стать родителем самой себе
    if (updateCategoryDto.parentId !== undefined) {
      if (updateCategoryDto.parentId === id) {
        throw new BadRequestException('Category cannot be its own parent');
      }

      const parent = await this.categoriesRepository.findOne({
        where: { id: updateCategoryDto.parentId },
      });
      if (!parent) {
        throw new NotFoundException('Parent category not found');
      }
    }

    // Применяем только переданные поля
    Object.assign(category, updateCategoryDto);

    return this.categoriesRepository.save(category);
  }
}