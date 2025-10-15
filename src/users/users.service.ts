import { BadRequestException, Injectable, ServiceUnavailableException } from '@nestjs/common';
import { CreateUserDto } from './dto/create-user.dto';
import { UpdateUserDto } from './dto/update-user.dto';
import { InjectModel } from '@nestjs/sequelize';
import { User } from './model/user.model';
import bcrypt from 'bcrypt'
import otpGenerator from 'otp-generator'
import { MailService } from '../mail/mail.service';
import { BotService } from '../bot/bot.service';
import { PhoneUserDto } from './dto/phone-user.dto';

@Injectable()
export class UsersService {
  constructor(@InjectModel(User) private readonly userModel: typeof User,
    private readonly botService: BotService,
    private readonly mailService: MailService) { }

  async activateUser(link: string) {
    if (!link) {
      throw new BadRequestException("activation link not found")
    }
    const updateUser = await this.userModel.update(
      { is_active: true },
      {
        where: {
          activation_link: link,
          is_active: false,
        },
        returning: true,
      }
    )
    if (!updateUser[1][0]) {
      throw new BadRequestException("USer already activated")
    }
    return {
      message: "User activated successfully",
      is_active: updateUser[1][0].is_active
    }
  }

  async create(createUserDto: CreateUserDto) {
    const { password, confirm_password } = createUserDto;
    if (password !== confirm_password) {
      throw new BadRequestException({ message: "Parol mos emas" })
    }

    const hashed = await bcrypt.hash(password, 7)
    createUserDto.password = hashed
    const newUser = await this.userModel.create({ ...createUserDto })

    try {
      await this.mailService.sendMail(newUser)

    } catch (err) {
      console.log(err)
      throw new ServiceUnavailableException("error with email sending", err)
    }



    return newUser
  }

  findAll() {
    return this.userModel.findAll()
  }

  findOne(id: number) {
    return this.userModel.findByPk(id)
  }
  async findUserByEmail(email: string) {
    const user = await this.userModel.findOne({
      where: { email },
    })
    return user;
  }

  update(id: number, updateUserDto: UpdateUserDto) {
    return `This action updates a #${id} user`;
  }

  remove(id: number) {
    return `This action removes a #${id} user`;
  }

  async newOtp(phoneUserDto: PhoneUserDto) {
    const phone_number = phoneUserDto.phone_number

    const otp = otpGenerator.generate(4, {
      upperCaseAlpha:false,
      lowerCaseAlpha: false,
      specialChars: false,
    })
    const isSend = await this.botService.sendOtp(phone_number, otp)
    if(!isSend){
      throw new BadRequestException("avval royhatdan otgan")
    }
  }


}
