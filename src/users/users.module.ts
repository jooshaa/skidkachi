import { Module } from '@nestjs/common';
import { UsersService } from './users.service';
import { UsersController } from './users.controller';
import { SequelizeModule } from '@nestjs/sequelize';
import { User } from './model/user.model';
import { MailModule } from '../mail/mail.module';
import { JwtModule, JwtService } from '@nestjs/jwt';
import { BotModule } from '../bot/bot.module';

@Module({
  imports:[SequelizeModule.forFeature([User]), MailModule, BotModule],
  controllers: [UsersController],
  providers: [UsersService, JwtService],
  exports: [UsersService]
})
export class UsersModule {}
