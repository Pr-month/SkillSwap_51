import { Controller, Post, Get, Body, Query, Req, UseGuards } from '@nestjs/common';
import { Request } from 'express';
import { SkillsService } from './skills.service';
import { SkillDto } from './dto/skill.dto';
import { SkillsQueryDto } from './dto/skills-query.dto';
import { JwtAuthGuard } from '../auth/guards/jwt-auth.guard';

@Controller('skills')
export class SkillsController {
  constructor(private readonly skillsService: SkillsService) {}

  @Get()
  findAll(@Query() query: SkillsQueryDto) {
    return this.skillsService.findAll(query);
  }

  @Post()
  @UseGuards(JwtAuthGuard)
  create(@Req() req: Request, @Body() createSkillDto: SkillDto) {
    const ownerId = req['user'].sub; // id из access-токена
    return this.skillsService.create(ownerId, createSkillDto);
  }
}