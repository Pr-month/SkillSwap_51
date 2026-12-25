import { Injectable } from '@nestjs/common';
import { InjectRepository } from '@nestjs/typeorm';
import { Repository } from 'typeorm';
import { Skill } from './entities/skill.entity';
import { SkillDto } from './dto/skill.dto';

@Injectable()
export class SkillsService {
  constructor(
    @InjectRepository(Skill)
    private readonly skillsRepository: Repository<Skill>,
  ) {}

  async create(ownerId: number, createSkillDto: SkillDto): Promise<Skill> {
    const skill = this.skillsRepository.create({
      ...createSkillDto,
      ownerId, // владелец из токена, а не из body
    });

    return this.skillsRepository.save(skill);
  }
}