import { Module } from '@nestjs/common';
import { AuthService } from './auth.service';
import { AuthController } from './auth.controller';
import { JwtModule } from '@nestjs/jwt';
import { UsersModule } from '../users/users.module';
import { UserAuthGuard } from '../common/guards/user-auth.guard';


@Module({
  imports:[JwtModule.register({
  }), UsersModule ],
  controllers: [AuthController],
  providers: [AuthService, UserAuthGuard],
  exports: [JwtModule, UserAuthGuard]
})
export class AuthModule {}
