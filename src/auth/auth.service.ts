import { BadRequestException, Injectable } from '@nestjs/common';
import { UsersService } from '../users/users.service';
import { JwtService } from '@nestjs/jwt';
import { RegisterDto } from './dto/register.dto';
import { LoginDto } from './dto/login.dto';
import { InjectModel } from '@nestjs/mongoose';
import { Model } from 'mongoose';
import * as bcrypt from 'bcrypt';
import { Verify } from './schemas/verify.schema';
import { VerifyCodeDto } from './dto/verify-code.dto';
import { ForgotPasswordDto } from './dto/forgot-password.dto';

@Injectable()
export class AuthService {
  constructor(
    private usersService: UsersService,
    private jwt: JwtService,
    @InjectModel(Verify.name) private verifyModel: Model<Verify>
  ) {}

  async register(dto: RegisterDto) {
    const old = await this.usersService.findByEmail(dto.email);
    if (old) throw new BadRequestException('User already exists');

    const user = await this.usersService.create(dto);

    const code = String(Math.floor(100000 + Math.random() * 900000));
    
    await this.verifyModel.create({
      email: dto.email,
      code,
    });

    return {
      message: 'User registered, verify code sent',
      code,
    };
  }

  async login(dto: LoginDto) {
    const user = await this.usersService.findByEmail(dto.email);
    if (!user) throw new BadRequestException('User not found');

    const isMatch = await bcrypt.compare(dto.password, user.password);
    if (!isMatch) throw new BadRequestException('Password incorrect');

    const token = this.jwt.sign({ id: user._id });

    return { token, user };
  }

  async verifyCode(dto: VerifyCodeDto) {
    const verify = await this.verifyModel.findOne({
      email: dto.email,
      code: dto.code,
    });

    if (!verify) throw new BadRequestException('Invalid code');

    await verify.deleteOne();

    return { message: 'Verified successfully' };
  }

  async forgotPassword(dto: ForgotPasswordDto) {
    const user = await this.usersService.findByEmail(dto.email);
    if (!user) throw new BadRequestException('User not found');

    const code = String(Math.floor(100000 + Math.random() * 900000));

    await this.verifyModel.create({
      email: dto.email,
      code,
    });

    return {
      message: 'Reset code sent',
      code,
    };
  }
}
