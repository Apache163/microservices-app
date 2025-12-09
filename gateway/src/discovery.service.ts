import { Injectable } from '@nestjs/common';
import axios from 'axios';

@Injectable()
export class DiscoveryService {
  private services: any[] = [];
  private discoveryUrl = process.env.DISCOVERY_URL || 'http://localhost:4000/services';

  async onModuleInit() {
    this.services = (await axios.get(this.discoveryUrl)).data;
  }

  getServiceUrl(name: string) {
    const svc = this.services.find(s => s.name === name);
    return svc?.url;
  }
}
