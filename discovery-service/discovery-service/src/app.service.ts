import { Injectable } from '@nestjs/common';
import { RegisteredService } from './registered-service.interface';

@Injectable()
export class AppService {
  private services: Map<string, RegisteredService> = new Map();

  registerService(name: string, url: string): RegisteredService {
    const service = { name, url };
    this.services.set(name, service);
    return service;
  }

  getService(name: string): RegisteredService | null {
    return this.services.get(name) || null;
  }

  getAll(): RegisteredService[] {
    return [...this.services.values()];
  }
}
