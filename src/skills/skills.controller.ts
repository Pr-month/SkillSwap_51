import { Controller, Post, Get, Patch, Delete, Body, Query, Param, Req, UseGuards, ParseIntPipe } from '@nestjs/common';
import { Request } from 'express';
import { SkillsService } from './skills.service';
import { CreateSkillDto, UpdateSkillDto, SkillsQueryDto } from './dto/skill.dto';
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
  create(@Req() req: Request, @Body() createSkillDto: CreateSkillDto) {
    const ownerId = req['user'].sub; // id из access-токена
    return this.skillsService.create(ownerId, createSkillDto);
  }

  @Patch(':id')
  @UseGuards(JwtAuthGuard)
  update(@Param('id', ParseIntPipe) id: number, @Req() req: Request, @Body() updateSkillDto: UpdateSkillDto) {
    const ownerId = req['user'].sub;
    return this.skillsService.update(id, ownerId, updateSkillDto);
  }

  @Delete(':id')
  @UseGuards(JwtAuthGuard)
  remove(@Param('id', ParseIntPipe) id: number, @Req() req: Request) {
    const ownerId = req['user'].sub;
    return this.skillsService.remove(id, ownerId);
  }
}