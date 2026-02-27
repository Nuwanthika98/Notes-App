import { Injectable, UnauthorizedException } from '@nestjs/common';
import { JwtService } from '@nestjs/jwt';
import { UsersService } from '../users/users.service';
import * as bcrypt from 'bcrypt';
import { ConfigService } from "@nestjs/config";
import { log } from 'console';

@Injectable()
export class AuthService {

  constructor(
    private usersService: UsersService,
    private jwtService: JwtService,
    private configService: ConfigService,
  ){}

  async validateUser(email: string, password: string): Promise<any> {
    const user = await this.usersService.findOneByEmail(email);

    if (!user){
      throw new UnauthorizedException('Invalid email!');
    }

    const isPasswordValid = await bcrypt.compare(password, user.password);

    if (!isPasswordValid){
      throw new UnauthorizedException('Password is incorrect!');
    }

    return user;
  };

  async login(user: any) {

    const payload = {
      sub: user._id,
      email: user.email,
    }
    const access_token = await this.jwtService.sign(
      payload, 
      { secret: this.configService.get('JWT_SECRET'),}
    );
    return { access_token };
  };

}
