import { Injectable } from '@nestjs/common';
import { CreateBotDto } from './dto/create-bot.dto';
import { UpdateBotDto } from './dto/update-bot.dto';
import { InjectModel } from '@nestjs/sequelize';
import { Bot } from './entities/bot.entity';
import { BOT_NAME } from '../app.constants';
import { Context, Markup, Telegraf } from 'telegraf';
import { InjectBot, Phone } from 'nestjs-telegraf';

@Injectable()
export class BotService {
  constructor(
    @InjectModel(Bot) private readonly botModel: typeof Bot,
    @InjectBot(BOT_NAME) private readonly bot: Telegraf<Context>
  ) { }

  async start(ctx: Context) {
    try {
      const user_id = ctx.from!.id;
      const user = await this.botModel.findByPk(user_id)
      if (!user) {
        await this.botModel.create({
          user_id,
          username: ctx.from!.username,
          first_name: ctx.from!.first_name,
          last_name: ctx.from!.last_name,
          language_code: ctx.from!.language_code,
        });
        await ctx.replyWithHTML(`<b>📞send contact</b>`, {
          ...Markup.keyboard([[Markup.button.contactRequest("📞send contact")]
          ])
            .oneTime()
            .resize()
        })
      } else if (!user.is_active) {
        await ctx.replyWithHTML(`<b>📞send contact</b>`, {
          ...Markup.keyboard([[Markup.button.contactRequest("📞send contact")]
          ])
            .oneTime()
            .resize()
        })
      } else {
        await ctx.replyWithHTML(`this bot for owners of product`, {
          ...Markup.removeKeyboard(), // owner buttons
        })
      }
    }



    catch (err) {
      console.log(err);

    }
  }


  async onContact(ctx: Context) {
    try {
      const user_id = ctx.from!.id;

      const user = await this.botModel.findByPk(user_id)
      if (!user) {
        await ctx.replyWithHTML("/start", {
          ...Markup.keyboard([[Markup.button.contactRequest("📞send contact")]
          ])
            .oneTime()
            .resize()
        })
      } else if (!('contact' in ctx.message!) || ctx.message.contact.user_id != user_id) {
        await ctx.replyWithHTML(`<b>📞send contact</b>`, {
          ...Markup.keyboard([[Markup.button.contactRequest("📞send contact")]
          ])
            .oneTime()
            .resize()
        })
      } else {
        user.phone_number = ctx.message.contact.phone_number
        const phone = ctx.message.contact.phone_number
        user.is_active = true;
        user.phone_number = phone[0] == "+" ? phone : "+" + phone;
        await user.save()
        await ctx.replyWithHTML(
          "youre entered ", {
          ...Markup.removeKeyboard(),
        }
        )
      }

    } catch (err) {
      console.log(err);
      
    }
  }
  async onStop(ctx: Context) {
    try {
      const user_id = ctx.from!.id
      const user = await this.botModel.findOne(user_id)
      if (user) {
        user.is_active = false
        await user.save()
        await ctx.replyWithHTML(
          "sizdan botda faoliyat toxtadingiz. Qayta ishga tushirish uchun va h.k",
          {
            ...Markup.keyboard([[`/start`]])
              .oneTime()
              .resize()
          }
        )
      }
    } catch (err) {
      console.log("Error on stop")
    }
  }

  async sendOtp(phone_number: string, OTP: string){
    try{
      const user = await this.botModel.findOne({where: {phone_number}})
      if(!user || !user.is_active){
        return false 
      }

      await this.bot.telegram.sendMessage(user.user_id, "verify cide "+OTP)
      return true
    }catch(err){
      console.log(err);
      
    }
  }

}