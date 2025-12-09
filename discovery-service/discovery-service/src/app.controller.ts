import { Body, Controller, Get, Param, Post } from '@nestjs/common';
import { AppService } from './app.service';
import { RegisterServiceDto } from './register.dto';
import type { RegisteredService } from './registered-service.interface';

@Controller()
export class AppController {
  constructor(private readonly appService: AppService) {}

  @Post('register')
  register(@Body() dto: RegisterServiceDto): RegisteredService {
    return this.appService.registerService(dto.name, dto.url);
  }

  @Get('services/:name')
  getService(@Param('name') name: string): RegisteredService | null {
    return this.appService.getService(name);
  }

  @Get('services')
  getAll(): RegisteredService[] {
    return this.appService.getAll();
  }
}
