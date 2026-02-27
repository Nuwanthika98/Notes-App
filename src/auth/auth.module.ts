import { Module } from '@nestjs/common';
import { AuthService } from './auth.service';
import { AuthController } from './auth.controller';
import { UsersModule } from '../users/users.module';
import { JwtModule } from '@nestjs/jwt';
import { ConfigModule } from '@nestjs/config';
import { JwtStrategy } from './jwt.strategy';

@Module({
  // imports: [
  //   UsersModule, 
  //   JwtModule.registerAsync({
  //     inject: [ConfigService],
  //     useFactory: (config: ConfigService) => ({
  //       secret: config.get<string>('JWT_SECRET'),
  //       signOptions: { expiresIn: '1d'},
  //     }),
  //   })
  // ],
  imports: [ConfigModule.forRoot(), JwtModule.register({}), UsersModule],
  controllers: [AuthController],
  providers: [AuthService, JwtStrategy],
  exports: [AuthService],
})
export class AuthModule {}
