import {
  Controller,
  Get,
  Post,
  Body,
  Req,
  UseGuards,
  Options,
  Res,
} from '@nestjs/common';
import { HttpService } from '@nestjs/axios';
import { firstValueFrom } from 'rxjs';
import type { Request, Response } from 'express';
import { JwtAuthGuard } from './jwt-auth.guard';

@Controller()
export class AppController {
  constructor(private readonly http: HttpService) {}

  // -----------------------
  // DISCOVERY SERVICES
  // -----------------------
  @Get('services')
  async services() {
    const result: any = await firstValueFrom(
      this.http.get(process.env.DISCOVERY_URL!)
    );
    return result.data;
  }

  // -----------------------
  // AUTH
  // -----------------------
  @Post('auth/register')
  async register(@Body() body: any) {
    const result: any = await firstValueFrom(
      this.http.post('http://auth-service:5005/auth/register', body)
    );
    return result.data;
  }

  @Post('auth/login')
  async login(@Body() body: any) {
    const result: any = await firstValueFrom(
      this.http.post('http://auth-service:5005/auth/login', body)
    );
    return result.data;
  }

  // -----------------------
  // PROFILE (JWT PROTECTED)
  // -----------------------
  @UseGuards(JwtAuthGuard)
  @Get('profile')
  async profile(@Req() req: Request & { user?: any }) {
    return req.user;
  }

  // -----------------------
  // ORDER CREATION (JWT)
  // -----------------------
  @UseGuards(JwtAuthGuard)
  @Post('orders')
  async createOrder(@Body() body: any) {
    const result: any = await firstValueFrom(
      this.http.post('http://order-service:6000/orders', body)
    );
    return result.data;
  }

  // -----------------------
  // OPTIONS — CORS PREFLIGHT
  // -----------------------
  @Options('*')
  handleOptions(@Res() res: Response) {
    res.setHeader('Access-Control-Allow-Origin', 'http://localhost:4200');
    res.setHeader(
      'Access-Control-Allow-Methods',
      'GET,POST,PUT,PATCH,DELETE,OPTIONS'
    );
    res.setHeader(
      'Access-Control-Allow-Headers',
      'Content-Type, Authorization'
    );
    res.status(204).send();
  }
}
