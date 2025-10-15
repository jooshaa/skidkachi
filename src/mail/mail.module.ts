import { Module } from '@nestjs/common';
import { MailService } from './mail.service';
import { MailerModule } from '@nestjs-modules/mailer';
import { ConfigService } from '@nestjs/config';
import { join } from 'path';
import Handlebars from 'handlebars';
import { HandlebarsAdapter } from "@nestjs-modules/mailer/dist/adapters/handlebars.adapter";
import { strict } from 'assert';

@Module({
  imports:[
    MailerModule.forRootAsync({
      useFactory: async(config: ConfigService)=> ({
        transport:{
          host:config.get<string>('MAILER_HOST'),
          secure:false,
          auth:{
            user: config.get<string>('MAIL_USER'),
            pass: config.get<string>('MAILDEV_PASS'),
          }
        },
        defaults:{
          from: `skidkachi<${config.get<string>('MAIL_USER') }>`
        },
        template:{
          dir: join(__dirname, 'templates'),
          adapter: new HandlebarsAdapter(),
          template: 'confirmation',
          options:{
            strict:true,
          }
        }
      }),
      inject:[ConfigService],
    })
  ],
  providers: [MailService],
  exports: [MailService]
})
export class MailModule {}
