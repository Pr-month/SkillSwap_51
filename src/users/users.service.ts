import { ConflictException, Inject, Injectable } from '@nestjs/common';
import { InjectRepository } from '@nestjs/typeorm';
import { Repository } from 'typeorm';
import { User } from './entities/user.entity';
import { RegisterUserDto } from './dto/register-user.dto';
import { appConfig } from 'src/config/app.config';
import { ConfigType } from '@nestjs/config';
import * as bcrypt from 'bcrypt';

@Injectable()
export class UsersService {
  constructor(
    @InjectRepository(User) private usersRepository: Repository<User>,
    @Inject(appConfig.KEY) private config: ConfigType<typeof appConfig>,
  ) {}

  findAll(): Promise<User[]> {
    return this.usersRepository.find();
  }

  // Поиск по email с паролем
  async findByEmailWithPassword(email: string): Promise<User | null> {
    return this.usersRepository
      .createQueryBuilder('user')
      .addSelect('user.password') // обязательно, т.к. select: false
      .where('user.email = :email', { email })
      .getOne();
  }

  // Сохранение refresh-токена
  async updateRefreshToken(
    userId: number,
    refreshToken: string | null,
  ): Promise<void> {
    await this.usersRepository.update(userId, { refreshToken });
  }

  // Поиск пользователя по id
  async findOneById(id: number): Promise<User | null> {
    return this.usersRepository.findOne({ where: { id } });
  }

  async register(registerDto: RegisterUserDto) {
    const existingUser = await this.usersRepository.findOne({
      where: { email: registerDto.email },
    });

    if (existingUser) {
      throw new ConflictException('Данный пользователь уже зарегестрирован');
    }

    const hashedPassword = await bcrypt.hash(
      registerDto.password,
      this.config.hashSalt,
    );
    const user = this.usersRepository.create({
      ...registerDto,
      password: hashedPassword,
    });

    await this.usersRepository.save(user);
  }
}
