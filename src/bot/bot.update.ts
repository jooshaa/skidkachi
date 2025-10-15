
import { Action, Command, Ctx, Hears, On, Start, Update } from 'nestjs-telegraf';
import { BotService } from './bot.service';
import { Context, Markup } from 'telegraf';



@Update()
export class BotUpdate {
  constructor(private readonly botService: BotService) { }

  @Start()
  async start(@Ctx() ctx: Context) {
    await this.botService.start(ctx)
  }


  @On("contact")
  async onContact(@Ctx() ctx: Context) {
      await this.botService.onContact(ctx)
  }

  // @Command("stop")
  // async 
  // @On("photo")
  // async onPhoto(@Ctx() ctx: Context) {
  //   if ("photo" in ctx.message!) {
  //     console.log(ctx.message.photo);
  //     await ctx.replyWithPhoto(
  //       String(ctx.message.photo[ctx.message.photo.length - 1].file_id)
  //     )
  //   }
  // }

  // @On("video")
  // async onVideo(@Ctx() ctx: Context) {
  //   if ("video" in ctx.message!) {
  //     console.log(ctx.message.video);
  //     await ctx.reply(ctx.message.video.file_name!)
  //     await ctx.reply(ctx.message.video.duration + "")
  //   }
  // }


  // @On("sticker")
  // async onSticker(@Ctx() ctx: Context) {
  //   if ("sticker" in ctx.message!) {
  //     console.log(ctx.message.sticker);
  //     await ctx.reply("😇")
  //   }
  // }

  // @On("animation")
  // async onAnimation(@Ctx() ctx: Context) {
  //   if ("animation" in ctx.message!) {
  //     console.log(ctx.message.animation);
  //     await ctx.reply(ctx.message.animation.mime_type!)
  //   }
  // }

  // @On("contact")
  // async onContact(@Ctx() ctx: Context) {
  //   if ("contact" in ctx.message!) {
  //     console.log(ctx.message.contact)
  //     await ctx.reply(ctx.message.contact.first_name)
  //   }
  // }

  // @On("location")
  // async onLocation(@Ctx() ctx: Context) {
  //   if ("location" in ctx.message!) {
  //     console.log(ctx.message.location);
  //     await ctx.reply(`Latitude: ${ctx.message.location.latitude}`);
  //     await ctx.reply(`Longitude: ${ctx.message.location.longitude}`);
  //   }
  // }

  // @Hears('hi')
  // async hearsHi(@Ctx() ctx: Context) {
  //   await ctx.replyWithHTML("<b>Hi there</b>")
  // }

  // @Command("help") async helpCommand(@Ctx() ctx: Context) {
  //   await ctx.replyWithHTML("<b>what kinda problem</b>")
  // }






  
  
  
  
  
  
  
  
  
  
  // @On("text")
  // async onText(@Ctx() ctx: Context) {
  //   console.log(ctx);
    
  //   if ('text' in ctx.message!) {
  //     if (ctx.message.text == "hello") {
  //       await ctx.replyWithHTML("<b>bold</b>")
  //     } else {
  //       await ctx.replyWithHTML("ctx.message.text")
  //     }
  //   }
  // }
  
  // @Action(/^product_\d+/)
  // async prod1(@Ctx() ctx: Context) {
  //   if ("data" in ctx.callbackQuery!) {
  //     const data = ctx.callbackQuery?.data;
  //     const productId = data.split("_")[1];
  //     await ctx.replyWithHTML(`<b>${productId} bosildi</b>`)
  //   }
  // }



  // @Command("main") async mainKeyboard(@Ctx() ctx: Context) {
  //   await ctx.reply("<b>main buttoni tanlang</b>", {
  //     parse_mode: "HTML",
  //     ...Markup.keyboard([
  //       ["bir", "ikki", "ush"],
  //       ["tort", "besh"],
  //       ["olti"],
  //       [
  //         Markup.button.contactRequest('📞telephone tglinktglink')
  //       ],
  //       [
  //         Markup.button.locationRequest('🍭send location ')
  //       ]
  //     ]).resize().oneTime()
  //   })
  // }

  // @Command("inline")
  // async inlineKeyboard(@Ctx() ctx: Context) {
  //   const keyboards = [
  //     [
  //       {
  //         text: "Product 1",
  //         callback_data: "product_1",
  //       },
  //       {
  //         text: "Product 2",
  //         callback_data: "product_2",
  //       },
  //       {
  //         text: "Product 3",
  //         callback_data: "product_3",
  //       },
  //     ],
  //     [
  //       {
  //         text: "Product 4",
  //         callback_data: "product_4",
  //       },
  //       {
  //         text: "Product 5",
  //         callback_data: "product_5",
  //       },
  //     ],
  //     [
  //       {
  //         text: "Product 6",
  //         callback_data: "product_6",
  //       },
  //     ],
  //   ];
  //   await ctx.reply("<b>Productni tanlang</b>", {
  //     parse_mode: "HTML",
  //     reply_markup: {
  //       inline_keyboard: keyboards,
  //     },
  //   });
  }






  // @On("message")
  // async onMessage(@Ctx() ctx: Context) {
  //   console.log(ctx.botInfo);
  //   console.log(ctx.chat);
  //   console.log(ctx.chat?.type);
  //   console.log(ctx.from);
  //   console.log(ctx.from?.username);

  // }


// }
