import { BadRequestException, ConflictException, ForbiddenException, Injectable, Res, UnauthorizedException } from '@nestjs/common';
import { UsersService } from '../users/users.service';
import { JwtService } from '@nestjs/jwt';
import { User } from '../users/model/user.model';
import { CreateDistrictDto } from '../district/dto/create-district.dto';
import { CreateUserDto } from '../users/dto/create-user.dto';
import { loginUserDto } from '../users/dto/login-dto';
import bcrypt from 'bcrypt'
import type { Response } from 'express';

@Injectable()
export class AuthService {
  constructor(
    private readonly usersService: UsersService,
    private readonly jwtService: JwtService) { }

  private async generateTokens(user: User) {
    const payload = {
      id: user.id,
      email: user.email,
      is_active: user.is_active,
      is_owner: user.is_owner,
    }
    const [accessToken, refreshToken] = await Promise.all([
      this.jwtService.sign(payload, {
        secret: process.env.ACCESS_TOKEN_KEY,
        expiresIn: process.env.ACCESS_TOKEN_TIME
      }),
      this.jwtService.sign(payload, {
        secret: process.env.REFRESH_TOKEN_KEY,
        expiresIn: process.env.REFRESH_TOKEN_TIME
      })
    ])
    return {accessToken, refreshToken}
  }

  async registration(createUserDto: CreateUserDto){
    const candidate = await this.usersService.findUserByEmail(
      createUserDto.email
    );
    if(candidate){
      throw new ConflictException("bunday foydallunvchi mavjud");
    }

    const newUser = this.usersService.create(createUserDto)
    return newUser
  }

  async login(loginDto: loginUserDto, res:Response){
    const user = await this.usersService.findUserByEmail(loginDto.email)
    if(!user){
      throw new UnauthorizedException("email yoki parol notugri")
    }

    const verifyPassword = await bcrypt.compare(loginDto.password, user.password)
    if(!verifyPassword){
      throw new UnauthorizedException("email yoki parol notugri")
    }

    const {accessToken, refreshToken}= await this.generateTokens(user)
    const hashedRefreshToken = await bcrypt.hash(refreshToken, 7);
    user.ref_token= hashedRefreshToken
    await user.save();
    
    res.cookie(
      "refreshToken",
       refreshToken,
      {
      maxAge:Number( process.env.COOKIE_TIME),
      httpOnly: true
    })

    return{
      message: "user logged in",
      id: user.id,
      accessToken,
    }
  }
  async logout(refreshToken: string, res: Response){
    // res.clearCookie("refreshTokne", {
    //   maxAge: Number(process.env.COOKIE_TIME),
    //   httpOnly: true
    // })

    const userData = await this.jwtService.verify(refreshToken, {
      secret: process.env.REFRESH_TOKEN_KEY,
    })
    if(!userData){
      throw new ForbiddenException("user not verified ")
    }
    const user = await this.usersService.findOne(userData.id)
    if(!user){
      throw new BadRequestException ("wrong token")
    }
    user.ref_token = "";
    await user.save()

    res.clearCookie("refreshToken");

    return{
      message: "user logged out "
    }
  }
}