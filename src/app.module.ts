import { Module } from '@nestjs/common';
import { AppController } from './app.controller';
import { AppService } from './app.service';
import { UsersModule } from './users/users.module';
import { AuthModule } from './auth/auth.module';
import { TypeOrmModule } from '@nestjs/typeorm';

@Module({
  imports: [UsersModule, AuthModule,
    TypeOrmModule.forRoot({
      type: 'postgres',
      host: 'FROM CONFIG',
      port: FROM CONFIG,
      username: 'FROM CONFIG', 
      password: 'FROM CONFIG',
      database: 'FROM CONFIG', // Взять все данные для БД из  конфига
      entities: [],
      synchronize: true,      
    })
  ],
  controllers: [AppController],
  providers: [AppService],
})
export class AppModule {}
