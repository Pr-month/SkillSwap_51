import { Injectable, NotFoundException, ForbiddenException } from '@nestjs/common';
import { unlink } from 'fs/promises';
import { join } from 'path';
import { InjectRepository } from '@nestjs/typeorm';
import { Repository } from 'typeorm';
import { Skill } from './entities/skill.entity';
import { CreateSkillDto, UpdateSkillDto, SkillsQueryDto } from './dto/skill.dto';

@Injectable()
export class SkillsService {
  constructor(
    @InjectRepository(Skill)
    private readonly skillsRepository: Repository<Skill>,
  ) {}

  // Создание навыка
  async create(ownerId: number, createSkillDto: CreateSkillDto): Promise<Skill> {
    const skill = this.skillsRepository.create({
      ...createSkillDto,
      ownerId, // владелец из токена, а не из body
    });

    return this.skillsRepository.save(skill);
  }

  // Получение списка навыков с пагинацией, поиском и фильтром по категории
  async findAll(query: SkillsQueryDto) {
    const { page, limit, search, category } = query;

    // Начинаем строить запрос к таблице skills
    const qb = this.skillsRepository
      .createQueryBuilder('skill')
      // Присоединяем категорию навыка и её родителя - по ним тоже ищем
      .leftJoinAndSelect('skill.category', 'category')
      .leftJoinAndSelect('category.parent', 'parent')
      // Присоединяем владельца, чтобы вернуть его в ответе
      .leftJoinAndSelect('skill.owner', 'owner');

    // Если передан search - ищем по названию навыка, имени категории и имени родительской категории (регистр не важен)
    if (search) {
      qb.where(
        '(LOWER(skill.title) LIKE LOWER(:search) OR LOWER(category.name) LIKE LOWER(:search) OR LOWER(parent.name) LIKE LOWER(:search))',
        { search: `%${search}%` },
      );
    }

    // Если передана категория - оставляем только навыки этой категории
    if (category) {
      qb.andWhere('skill.categoryId = :category', { category });
    }

    // Пагинация - пропускаем (page - 1) * limit записей и берём limit
    qb.skip((page - 1) * limit).take(limit);

    // Выполняем запрос - получаем навыки и общее количество подходящих записей
    const [data, total] = await qb.getManyAndCount();

    // Считаем, сколько всего страниц
    const totalPages = Math.ceil(total / limit);

    // Если запрошенная страница больше общего числа страниц - 404; общее число страниц > 0 - чтобы пустой список не давал 404 на первой странице
    if (page > totalPages && totalPages > 0) {
      throw new NotFoundException('Page not found');
    }

    return { data, page, totalPages };
  }

  // Обновление навыка
  async update(id: number, ownerId: number, updateSkillDto: UpdateSkillDto): Promise<Skill> {
    // Находим навык по id
    const skill = await this.skillsRepository.findOne({ where: { id } });

    // Нет навыка - 404
    if (!skill) {
      throw new NotFoundException('Skill not found');
    }

    // Навык принадлежит другому пользователю - 403
    if (skill.ownerId !== ownerId) {
      throw new ForbiddenException('You can only update your own skills');
    }

    // Применяем только переданные поля
    Object.assign(skill, updateSkillDto);

    return this.skillsRepository.save(skill);
  }

  // Удаление навыка
  async remove(id: number, ownerId: number): Promise<{ message: string }> {
    // Находим навык по id
    const skill = await this.skillsRepository.findOne({ where: { id } });

    // Нет навыка - 404
    if (!skill) {
      throw new NotFoundException('Skill not found');
    }

    // Навык принадлежит другому пользователю - 403
    if (skill.ownerId !== ownerId) {
      throw new ForbiddenException('You can only delete your own skills');
    }

    // Удаляем изображение из public/uploads
    const filename = skill.image.split('/').pop();
    if (filename) {
      const filePath = join(process.cwd(), 'public', 'uploads', filename);
      await unlink(filePath).catch(() => {}); // если файла уже нет - игнорируем, чтобы не блокировать удаление навыка
    }

    // Удаляем навык из БД
    await this.skillsRepository.remove(skill);

    return { message: 'Skill deleted' };
  }
}