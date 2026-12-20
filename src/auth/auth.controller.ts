import { Body, Controller, Post, UnauthorizedException } from '@nestjs/common';
import { JwtService } from '@nestjs/jwt';
import { LoginDto } from './dto/login.dto.js';

@Controller('auth')
export class AuthController {
  constructor(private readonly jwtService: JwtService) {}

  @Post('login')
  async login(@Body() dto: LoginDto) {
    if (dto.username !== 'admin' || dto.password !== '123456') {
      throw new UnauthorizedException('Username atau password salah');
    }

    const payload = { sub: 1, username: dto.username };
    return {
      access_token: await this.jwtService.signAsync(payload),
    };
  }
}
