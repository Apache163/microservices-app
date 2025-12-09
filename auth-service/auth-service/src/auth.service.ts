 import { Injectable, UnauthorizedException } from '@nestjs/common';
import { PrismaService } from './prisma.service';
import { JwtService } from '@nestjs/jwt';
import * as bcrypt from 'bcrypt';
import axios from 'axios';

@Injectable()
export class AuthService {
  constructor(
    private prisma: PrismaService,
    private jwt: JwtService,
  ) {}

  async register(email: string, password: string) {
    const hash = await bcrypt.hash(password, 10);
    
    const user = await this.prisma.user.create({
      data: { email, passwordHash: hash },
    });

    return { message: 'User created', userId: user.id };
  }

  async login(email: string, password: string) {
    const user = await this.prisma.user.findUnique({
      where: { email },
    });

    if (!user) throw new UnauthorizedException('Invalid credentials');

    const isValid = await bcrypt.compare(password, user.passwordHash);
    if (!isValid) throw new UnauthorizedException('Invalid credentials');

    const token = this.jwt.sign({
      sub: user.id,
      email: user.email,
    });

    return { token };
  }

  async autoRegisterInDiscovery() {
    try {
      await axios.post(process.env.DISCOVERY_URL!, {
        name: process.env.SERVICE_NAME,
        url: process.env.SERVICE_URL,
      });
      console.log('Auth Service registered in discovery!');
    } catch (err) {
      console.error('Failed to register auth service:', err.message);
    }
  }
}
