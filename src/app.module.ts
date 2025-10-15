import { Module } from '@nestjs/common';
import { AppController } from './app.controller';
import { AppService } from './app.service';
import { ConfigModule } from '@nestjs/config';
import { SequelizeModule } from '@nestjs/sequelize';
import { UsersModule } from './users/users.module';
import { DistrictModule } from './district/district.module';
import { AuthModule } from './auth/auth.module';
import { MailModule } from './mail/mail.module';
import { BotModule } from './bot/bot.module';
import { TelegrafModule } from 'nestjs-telegraf';
import { BOT_NAME } from './app.constants';


@Module({
  imports: [
    ConfigModule.forRoot({ envFilePath: ".env", isGlobal: true }),
    // ServeStaticModule.forRoot({
    //   rootPath: join(__dirname, "../static")
    // }),
    SequelizeModule.forRoot({
      dialect: "postgres",
      host: process.env.PG_HOST,
      port: Number(process.env.PG_PORT),
      username: process.env.PG_USER,
      password: process.env.PG_PASSWORD,
      database: process.env.PG_DATABASE,
      // models: [Company, Driver, Builder, Machine, MachineDriver, Role, UserRole],
      autoLoadModels: true,
      logging: false,
      sync: { force: true },
    }),
    TelegrafModule.forRootAsync({
      botName: BOT_NAME,
      useFactory:()=>({
        token: process.env.BOT_TOKEN!,
        middlewares:[],
        include:[BotModule]
      })
    }),
    UsersModule,
    DistrictModule,
    AuthModule,
    MailModule,
    BotModule,
  ],
  controllers: [AppController],
  providers: [AppService],
})
export class AppModule {}
